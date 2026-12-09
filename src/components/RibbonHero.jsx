import React, { useEffect, useMemo, useRef, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';

// Control points defining the sweeping cursive loop-de-loop ribbon (viewBox 1200 x 640)
const LOOP_CONTROL_POINTS = [
  { x: -120, y: 540 },
  { x: -40, y: 515 },
  { x: 180, y: 485 },
  { x: 430, y: 445 },
  { x: 645, y: 375 },
  { x: 750, y: 245 },
  { x: 690, y: 120 },
  { x: 545, y: 125 },
  { x: 485, y: 270 },
  { x: 565, y: 425 },
  { x: 820, y: 455 },
  { x: 1090, y: 405 },
  { x: 1280, y: 365 },
  { x: 1380, y: 345 },
];

function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return {
    x:
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * t +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
    y:
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * t +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3),
  };
}

function buildArcLengthSamples(points, samplesPerSegment = 32) {
  const dense = [];
  for (let i = 1; i < points.length - 2; i++) {
    for (let s = 0; s < samplesPerSegment; s++) {
      const t = s / samplesPerSegment;
      dense.push(catmullRom(points[i - 1], points[i], points[i + 1], points[i + 2], t));
    }
  }
  dense.push(points[points.length - 2]);

  const cumulative = [0];
  for (let i = 1; i < dense.length; i++) {
    const dx = dense[i].x - dense[i - 1].x;
    const dy = dense[i].y - dense[i - 1].y;
    cumulative.push(cumulative[i - 1] + Math.hypot(dx, dy));
  }
  return { dense, cumulative, totalLength: cumulative[cumulative.length - 1] };
}

function sampleAtDistance(table, dist) {
  const { dense, cumulative, totalLength } = table;
  const clamped = ((dist % totalLength) + totalLength) % totalLength;

  let lo = 0;
  let hi = cumulative.length - 1;
  while (lo < hi - 1) {
    const mid = (lo + hi) >> 1;
    if (cumulative[mid] <= clamped) lo = mid;
    else hi = mid;
  }

  const segLen = cumulative[hi] - cumulative[lo] || 1;
  const alpha = (clamped - cumulative[lo]) / segLen;
  const pA = dense[lo];
  const pB = dense[hi];
  const x = pA.x + (pB.x - pA.x) * alpha;
  const y = pA.y + (pB.y - pA.y) * alpha;
  const angle = (Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180) / Math.PI;
  return { x, y, angle };
}

const TILE_COUNT = 28;

export default function RibbonHero() {
  const table = useMemo(() => buildArcLengthSamples(LOOP_CONTROL_POINTS, 32), []);
  const containerRef = useRef(null);
  const tileElsRef = useRef([]);
  const imgElsRef = useRef([]);
  const hoveredIdxRef = useRef(null);
  const [hoveredCaption, setHoveredCaption] = useState(null);

  useEffect(() => {
    let offset = 0;
    let currentSpeed = 34;
    const hoverStrength = new Float32Array(TILE_COUNT);
    const step = table.totalLength / TILE_COUNT;
    let last = performance.now();
    let rafId;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const activeIdx = hoveredIdxRef.current;
      // Smoothly decelerate ribbon motion to a gentle stop when inspecting a photo
      const targetSpeed = activeIdx !== null ? 0 : 34;
      currentSpeed += (targetSpeed - currentSpeed) * 0.08;
      offset = (offset + dt * currentSpeed) % table.totalLength;

      const container = containerRef.current;
      const cw = container ? container.clientWidth : 1200;
      const ch = container ? container.clientHeight : 640;

      for (let i = 0; i < TILE_COUNT; i++) {
        const el = tileElsRef.current[i];
        const img = imgElsRef.current[i];
        if (!el || !img) continue;

        const dist = (i * step + offset) % table.totalLength;
        const { x, y, angle } = sampleAtDistance(table, dist);

        // Compute radial neighbor falloff for smooth color bloom across adjacent prints
        let targetHover = 0;
        if (activeIdx !== null) {
          const ringDist = Math.min(
            Math.abs(i - activeIdx),
            TILE_COUNT - Math.abs(i - activeIdx)
          );
          if (ringDist === 0) targetHover = 1;
          else if (ringDist === 1) targetHover = 0.55;
          else if (ringDist === 2) targetHover = 0.25;
        }

        hoverStrength[i] += (targetHover - hoverStrength[i]) * 0.14;
        const h = hoverStrength[i];

        const px = (x / 1200) * cw;
        const py = (y / 640) * ch;

        // Smoothly straighten angle and elevate hovered print
        const isPrimary = activeIdx === i;
        const liftScale = isPrimary ? 1 + h * 0.52 : 1 + h * 0.12;
        const finalAngle = isPrimary ? angle * (1 - h) : angle;

        // Fade cleanly near far offscreen wrap edges so recycling is invisible
        const edgeFade = x < -40 || x > 1240 ? 0 : 1;

        el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) rotate(${finalAngle}deg) scale(${liftScale})`;
        el.style.zIndex = isPrimary ? '40' : h > 0.2 ? '25' : '10';
        el.style.opacity = String(edgeFade);

        // Smooth GPU grayscale -> full vivid color transition
        const grayPct = Math.round((1 - h) * 100);
        const sat = 1 + h * 0.18;
        const contrast = 1.06 - h * 0.04;
        img.style.filter = `grayscale(${grayPct}%) saturate(${sat}) contrast(${contrast})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [table]);

  return (
    <section
      id="ribbon-hero"
      className="relative min-h-screen w-full overflow-hidden bg-[#faf8f5] text-zinc-900 flex flex-col justify-between py-14 sm:py-20"
    >
      {/* Top-left Editorial Heading */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-6 sm:px-12 pt-4">
        <div className="max-w-md">
          <h1 className="font-extrabold tracking-tight leading-[0.98] text-5xl sm:text-7xl text-zinc-900">
            <span className="block">Happy</span>
            <span className="block">Birthday</span>
            <span className="block text-amber-500">{birthdayConfig.recipientName}</span>
          </h1>
          <p className="mt-5 text-sm sm:text-base text-zinc-500 leading-relaxed">
            {birthdayConfig.heroDescription}
          </p>
        </div>
      </div>

      {/* Curved Photo Loop-de-Loop Trail */}
      <div
        ref={containerRef}
        className="relative w-full h-[54vh] min-h-[380px] sm:min-h-[480px] mt-4 md:-mt-6 select-none"
        onMouseLeave={() => {
          hoveredIdxRef.current = null;
          setHoveredCaption(null);
        }}
      >
        {/* Guide Ribbon Thread */}
        <svg
          viewBox="0 0 1200 640"
          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
          preserveAspectRatio="none"
        >
          <path
            d={`M ${table.dense.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' L ')}`}
            fill="none"
            stroke="#c8bfb2"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
        </svg>

        {Array.from({ length: TILE_COUNT }, (_, i) => {
          const photos = birthdayConfig.photos;
          const photo = photos.length > 0 ? photos[i % photos.length] : null;
          const label = photo ? photo.caption : `Memory ✨`;
          return (
            <div
              key={i}
              ref={(el) => (tileElsRef.current[i] = el)}
              onMouseEnter={() => {
                hoveredIdxRef.current = i;
                setHoveredCaption(label);
              }}
              onMouseLeave={() => {
                if (hoveredIdxRef.current === i) {
                  hoveredIdxRef.current = null;
                  setHoveredCaption(null);
                }
              }}
              className="absolute top-0 left-0 cursor-pointer will-change-transform"
            >
              <div className="group relative w-14 h-16 sm:w-20 sm:h-24 p-1 sm:p-1.5 bg-white rounded-[3px] shadow-[0_8px_22px_rgba(0,0,0,0.16)] border border-stone-200/90 transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(0,0,0,0.3)]">
                {/* Glossy print reflection overlay */}
                <div className="pointer-events-none absolute inset-0 rounded-[3px] bg-gradient-to-tr from-transparent via-white/10 to-white/30 opacity-60 z-10" />
                {photo ? (
                  <img
                    ref={(el) => (imgElsRef.current[i] = el)}
                    src={photo.src}
                    alt={photo.caption}
                    className="w-full h-full object-cover rounded-[1px]"
                    draggable={false}
                  />
                ) : (
                  <div
                    ref={(el) => (imgElsRef.current[i] = el)}
                    className="w-full h-full rounded-[1px] bg-gradient-to-br from-rose-300 via-pink-200 to-amber-200 flex items-center justify-center text-rose-600/80 text-sm sm:text-base select-none"
                  >
                    ♥
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Subtle interaction hint / active photo caption */}
      <div className="relative z-20 text-center text-xs text-zinc-500 tracking-wide h-5">
        {hoveredCaption ? (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100/80 text-amber-800 font-medium">
            {hoveredCaption}
          </span>
        ) : (
          'Hover over any photo along the ribbon to bring it into color ✨'
        )}
      </div>
    </section>
  );
}
