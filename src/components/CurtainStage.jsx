import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

const BALLOONS = [
  { color: '#ef4444', highlight: '#fecaca', left: '7%', size: 70, dur: '6.8s', delay: '0s', sway: '22px' },
  { color: '#f59e0b', highlight: '#fef3c7', left: '19%', size: 80, dur: '7.5s', delay: '0.4s', sway: '-18px' },
  { color: '#38bdf8', highlight: '#e0f2fe', left: '34%', size: 66, dur: '6.3s', delay: '0.2s', sway: '26px' },
  { color: '#ec4899', highlight: '#fce7f3', left: '54%', size: 76, dur: '7.1s', delay: '0.7s', sway: '-24px' },
  { color: '#10b981', highlight: '#d1fae5', left: '70%', size: 68, dur: '6.6s', delay: '0.3s', sway: '20px' },
  { color: '#f97316', highlight: '#ffedd5', left: '84%', size: 78, dur: '7.6s', delay: '0.6s', sway: '-22px' },
  { color: '#a855f7', highlight: '#f3e8ff', left: '92%', size: 62, dur: '6.9s', delay: '0.9s', sway: '15px' },
];

function drawHeart(ctx, x, y, size, color, alpha, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.1, -s * 0.45, -s * 1.15, -s * 0.25, -s * 1.15, s * 0.4);
  ctx.bezierCurveTo(-s * 1.15, s * 0.95, -s * 0.4, s * 1.35, 0, s * 1.65);
  ctx.bezierCurveTo(s * 0.4, s * 1.35, s * 1.15, s * 0.95, s * 1.15, s * 0.4);
  ctx.bezierCurveTo(s * 1.15, -s * 0.25, s * 0.1, -s * 0.45, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function CurtainStage({ onScrollNext }) {
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [phase, setPhase] = useState('before'); // 'before' | 'burning' | 'celebrating'
  const canvasRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setCurtainsOpen(true), 550);
    return () => clearTimeout(timer);
  }, []);

  // Unified Canvas:
  // - In 'before' (when curtains open): subtle background firecracker bursts!
  // - In 'burning': realistic pixel-sampled fire & ash dissolve of 19!
  // - In 'celebrating': grand firecracker bursts + pink/red hearts floating downward!
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupSize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setupSize();

    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    const digitParticles = [];
    const flames = [];
    const smoke = [];
    const sparks = [];

    // Firecrackers & Floating Hearts
    const fireworks = [];
    const fireworkSparks = [];
    const hearts = [];
    const heartColors = ['#fb7185', '#f43f5e', '#ec4899', '#ef4444', '#fda4af'];
    const fwColors = ['#fbbf24', '#fb7185', '#f59e0b', '#fef08a', '#f43f5e', '#fde68a'];

    const spawnFireworkBurst = (bx, by) => {
      const count = 44;
      const baseColor = fwColors[Math.floor(Math.random() * fwColors.length)];
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
        const speed = Math.random() * 4.2 + 1.8;
        fireworkSparks.push({
          x: bx,
          y: by,
          px: bx,
          py: by,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          color: Math.random() < 0.7 ? baseColor : '#ffffff',
          life: 1.0,
          decay: Math.random() * 0.016 + 0.014,
        });
      }
    };

    const launchRocket = () => {
      const x = w() * (0.14 + Math.random() * 0.72);
      fireworks.push({
        x,
        y: h() + 10,
        targetY: h() * (0.14 + Math.random() * 0.34),
        vx: (Math.random() - 0.5) * 1.4,
        vy: -(Math.random() * 4.5 + 8.5),
        color: fwColors[Math.floor(Math.random() * fwColors.length)],
      });
    };

    // Initial gentle firecracker rockets when curtains open on 'before'
    let rocketTimer = 0;
    if (phase === 'before') {
      setTimeout(() => launchRocket(), 700);
      setTimeout(() => launchRocket(), 1250);
    }

    if (phase === 'celebrating') {
      // Immediate celebratory firecracker volley when 20 appears
      launchRocket();
      setTimeout(() => launchRocket(), 320);
      setTimeout(() => launchRocket(), 680);
      setTimeout(() => launchRocket(), 1100);
      setTimeout(() => launchRocket(), 1650);

      // Seed pink & red hearts floating downward
      for (let i = 0; i < 34; i++) {
        hearts.push({
          x: Math.random() * w(),
          y: Math.random() * h() * -1.1,
          vy: Math.random() * 1.35 + 0.85,
          vx: (Math.random() - 0.5) * 0.55,
          size: Math.random() * 13 + 10,
          rot: (Math.random() - 0.5) * 0.45,
          swaySeed: Math.random() * 10,
          color: heartColors[Math.floor(Math.random() * heartColors.length)],
          alpha: Math.random() * 0.38 + 0.55,
        });
      }
    }

    if (phase === 'burning') {
      const off = document.createElement('canvas');
      off.width = w();
      off.height = h();
      const octx = off.getContext('2d');

      const fontSize = Math.max(120, Math.min(256, w() * 0.24));
      octx.fillStyle = '#ffffff';
      octx.font = `800 ${fontSize}px Inter, -apple-system, sans-serif`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(String(birthdayConfig.previousAge), w() / 2, h() / 2);

      const imgData = octx.getImageData(0, 0, off.width, off.height).data;
      const step = Math.max(3, Math.round(fontSize / 56));

      let minY = off.height;
      let maxY = 0;
      const rawPoints = [];

      for (let y = 0; y < off.height; y += step) {
        for (let x = 0; x < off.width; x += step) {
          const alpha = imgData[(y * off.width + x) * 4 + 3];
          if (alpha > 110) {
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
            rawPoints.push({ x, y });
          }
        }
      }

      const spanY = Math.max(1, maxY - minY);
      for (let i = 0; i < rawPoints.length; i++) {
        const pt = rawPoints[i];
        const normFromBottom = 1 - (pt.y - minY) / spanY;
        const edgeRipple =
          Math.sin(pt.x * 0.045) * 0.12 +
          Math.cos(pt.y * 0.05) * 0.07 +
          (Math.random() - 0.5) * 0.14;

        digitParticles.push({
          x: pt.x,
          y: pt.y,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -Math.random() * 0.8 - 0.4,
          size: step * 0.95,
          burnAt: Math.max(0.02, Math.min(0.98, normFromBottom * 0.86 + 0.05 + edgeRipple)),
          ignited: false,
          emberLife: 1.0,
          seed: Math.random() * 100,
        });
      }
    }

    const startTime = performance.now();

    const loop = (now) => {
      const elapsed = (now - startTime) / 1000;
      ctx.clearRect(0, 0, w(), h());

      // Periodic subtle firecrackers while on 'before' or 'celebrating'
      if (phase === 'before' || phase === 'celebrating') {
        rocketTimer++;
        const interval = phase === 'celebrating' ? 115 : 190;
        if (rocketTimer % interval === 0) {
          launchRocket();
        }
      }

      // Render Firecracker Rockets & Bursts
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.x += fw.vx;
        fw.y += fw.vy;
        fw.vy += 0.09;

        ctx.fillStyle = fw.color;
        ctx.beginPath();
        ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (fw.y <= fw.targetY || fw.vy >= -1.2) {
          spawnFireworkBurst(fw.x, fw.y);
          fireworks.splice(i, 1);
        }
      }

      for (let i = fireworkSparks.length - 1; i >= 0; i--) {
        const sp = fireworkSparks[i];
        sp.px = sp.x;
        sp.py = sp.y;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.975;
        sp.vy = sp.vy * 0.975 + 0.045;
        sp.life -= sp.decay;

        if (sp.life <= 0) {
          fireworkSparks.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = sp.color;
        ctx.globalAlpha = sp.life;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(sp.px, sp.py);
        ctx.lineTo(sp.x, sp.y);
        ctx.stroke();
      }
      ctx.restore();

      // Render Realistic 19 Fire & Ash Dissolve
      if (phase === 'burning') {
        const burnProgress = Math.min(1.35, elapsed / 1.65);

        for (let i = 0; i < digitParticles.length; i++) {
          const p = digitParticles[i];

          if (!p.ignited) {
            if (burnProgress >= p.burnAt) {
              p.ignited = true;
              if (Math.random() < 0.22) {
                flames.push({
                  x: p.x + (Math.random() - 0.5) * 10,
                  y: p.y + (Math.random() - 0.5) * 6,
                  vx: (Math.random() - 0.5) * 1.1,
                  vy: -Math.random() * 3.8 - 1.8,
                  radius: Math.random() * 18 + 10,
                  life: 1.0,
                  decay: Math.random() * 0.028 + 0.022,
                  seed: Math.random() * 10,
                });
              }
              if (Math.random() < 0.06) {
                smoke.push({
                  x: p.x,
                  y: p.y - 6,
                  vx: (Math.random() - 0.5) * 0.9,
                  vy: -Math.random() * 1.7 - 0.8,
                  radius: Math.random() * 20 + 14,
                  alpha: 0.24,
                  decay: 0.0055,
                });
              }
              if (Math.random() < 0.08) {
                sparks.push({
                  x: p.x,
                  y: p.y,
                  vx: (Math.random() - 0.5) * 2.8,
                  vy: -Math.random() * 5.2 - 2.2,
                  life: 1.0,
                  decay: Math.random() * 0.02 + 0.015,
                });
              }
            } else {
              const distToFlame = p.burnAt - burnProgress;
              ctx.fillStyle = distToFlame < 0.07 ? '#ffedd5' : '#ffffff';
              ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size + 0.4, p.size + 0.4);
              continue;
            }
          }

          if (p.emberLife > 0) {
            const turbulence = Math.sin(elapsed * 5.5 + p.seed) * 0.22;
            p.vx += turbulence * 0.25;
            p.vy -= 0.055;
            p.x += p.vx;
            p.y += p.vy;
            p.emberLife -= 0.016 + Math.random() * 0.008;

            if (p.emberLife > 0) {
              if (p.emberLife > 0.68) {
                ctx.fillStyle = `rgba(255, 224, 110, ${p.emberLife})`;
              } else if (p.emberLife > 0.35) {
                ctx.fillStyle = `rgba(255, 92, 18, ${p.emberLife * 0.95})`;
              } else {
                ctx.fillStyle = `rgba(120, 100, 95, ${p.emberLife * 1.1})`;
              }
              const s = p.size * (0.45 + p.emberLife * 0.65);
              ctx.fillRect(p.x, p.y, s, s);
            }
          }
        }

        for (let i = smoke.length - 1; i >= 0; i--) {
          const s = smoke[i];
          s.x += s.vx + Math.sin(elapsed * 2 + i) * 0.3;
          s.y += s.vy;
          s.radius += 0.35;
          s.alpha -= s.decay;
          if (s.alpha <= 0) {
            smoke.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.radius);
          grad.addColorStop(0, `rgba(90, 75, 70, ${s.alpha})`);
          grad.addColorStop(1, 'rgba(30, 25, 25, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = flames.length - 1; i >= 0; i--) {
          const f = flames[i];
          f.x += f.vx + Math.sin(elapsed * 9 + f.seed) * 0.65;
          f.y += f.vy;
          f.vy -= 0.05;
          f.life -= f.decay;
          f.radius *= 0.975;

          if (f.life <= 0 || f.radius < 1) {
            flames.splice(i, 1);
            continue;
          }

          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
          grad.addColorStop(0, `rgba(255, 250, 210, ${f.life * 0.95})`);
          grad.addColorStop(0.32, `rgba(255, 165, 20, ${f.life * 0.78})`);
          grad.addColorStop(0.68, `rgba(225, 45, 5, ${f.life * 0.45})`);
          grad.addColorStop(1, 'rgba(120, 0, 0, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.ellipse(f.x, f.y, f.radius * 0.75, f.radius * 1.28, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = sparks.length - 1; i >= 0; i--) {
          const sp = sparks[i];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.04;
          sp.life -= sp.decay;
          if (sp.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = `rgba(255, 220, 120, ${sp.life})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Render Pink & Red Hearts Floating Downward once 20 appears (no colorful confetti!)
      if (phase === 'celebrating') {
        for (let i = 0; i < hearts.length; i++) {
          const ht = hearts[i];
          ht.y += ht.vy;
          ht.x += ht.vx + Math.sin(elapsed * 1.5 + ht.swaySeed) * 0.35;
          if (ht.y > h() + 30) {
            ht.y = -25;
            ht.x = Math.random() * w();
          }
          drawHeart(ctx, ht.x, ht.y, ht.size, ht.color, ht.alpha, ht.rot);
        }
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    window.addEventListener('resize', setupSize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', setupSize);
    };
  }, [phase]);

  const handleIgniteAge = () => {
    if (phase !== 'before') return;
    setPhase('burning');
    setTimeout(() => {
      setPhase('celebrating');
    }, 2450);
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#050508] flex flex-col items-center justify-center select-none">
      {/* Stage Spotlight & Fire Ambience */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-1000"
        style={{
          background:
            phase === 'burning'
              ? 'radial-gradient(circle at 50% 48%, rgba(255, 115, 29, 0.28), rgba(220, 38, 38, 0.14) 36%, transparent 72%)'
              : 'radial-gradient(ellipse at 50% 35%, rgba(255, 255, 255, 0.08), transparent 65%)',
        }}
      />

      {/* Firecrackers, Fire Dissolve & Floating Downward Hearts Canvas */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full z-20" />

      {/* Glossy 3D Balloons: rise upward ONCE after 20 appears */}
      {phase === 'celebrating' && (
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {BALLOONS.map((b, idx) => (
            <div
              key={idx}
              className="absolute animate-balloon"
              style={{
                left: b.left,
                '--dur': b.dur,
                '--delay': b.delay,
                '--sway': b.sway,
              }}
            >
              <svg width={b.size} height={b.size * 1.48} viewBox="0 0 80 122" fill="none">
                <defs>
                  <radialGradient id={`bal-${idx}`} cx="32%" cy="28%" r="70%">
                    <stop offset="0%" stopColor={b.highlight} stopOpacity="0.95" />
                    <stop offset="32%" stopColor={b.color} stopOpacity="1" />
                    <stop offset="88%" stopColor={b.color} stopOpacity="0.88" />
                    <stop offset="100%" stopColor="#09090b" stopOpacity="0.45" />
                  </radialGradient>
                </defs>
                <ellipse cx="40" cy="42" rx="31" ry="38" fill={`url(#bal-${idx})`} />
                <ellipse
                  cx="28"
                  cy="26"
                  rx="6"
                  ry="12"
                  transform="rotate(-22 28 26)"
                  fill="rgba(255,255,255,0.45)"
                />
                <polygon points="36,79 44,79 40,86" fill={b.color} />
                <path
                  d="M40 86 Q 34 98 42 108 T 38 122"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="1.4"
                  fill="none"
                />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Center Interactive Number Stage */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4">
        {phase === 'before' && (
          <button
            type="button"
            onClick={handleIgniteAge}
            className="group relative cursor-pointer focus:outline-none"
            title={`Click to ignite ${birthdayConfig.previousAge} and reveal ${birthdayConfig.newAge}!`}
          >
            <span
              className="block font-extrabold tracking-tight text-white transition-transform duration-300 group-hover:scale-105"
              style={{
                fontSize: 'clamp(7.5rem, 24vw, 16rem)',
                lineHeight: 0.95,
                textShadow: '0 0 42px rgba(255,255,255,0.55), 0 0 95px rgba(255,255,255,0.18)',
              }}
            >
              {birthdayConfig.previousAge}
            </span>
            <span className="mt-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm tracking-widest uppercase text-zinc-300 group-hover:text-amber-300 group-hover:border-amber-300/40 transition-colors">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Click the {birthdayConfig.previousAge} to light the fire
            </span>
          </button>
        )}

        {phase === 'burning' && (
          <div className="h-[240px] flex items-end justify-center pointer-events-none">
            <span className="text-xs tracking-[0.28em] uppercase text-amber-300/75 animate-pulse">
              Making a wish...
            </span>
          </div>
        )}

        {phase === 'celebrating' && (
          <div className="relative flex flex-col items-center animate-[fadeInScale_0.85s_ease-out]">
            {/* Glowing 20 */}
            <span
              className="block font-extrabold tracking-tight text-white"
              style={{
                fontSize: 'clamp(7.5rem, 23vw, 15rem)',
                lineHeight: 0.9,
                textShadow:
                  '0 0 48px rgba(255,255,255,0.7), 0 0 110px rgba(244,114,182,0.35)',
              }}
            >
              {birthdayConfig.newAge}
            </span>

            {/* Elegant Calligraphy "Happy Birthday" cleanly UNDER 20 */}
            <div className="mt-3 sm:mt-4 flex flex-col items-center">
              <span
                className="font-calligraphy bg-gradient-to-r from-amber-200 via-pink-200 to-amber-300 bg-clip-text text-transparent drop-shadow-[0_4px_20px_rgba(244,114,182,0.45)]"
                style={{ fontSize: 'clamp(3.2rem, 8.5vw, 6.2rem)', lineHeight: 1.05 }}
              >
                Happy Birthday
              </span>
              <div className="mt-1 flex items-center gap-3 text-amber-200/80">
                <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-r from-transparent to-amber-300/80" />
                <span className="font-serif-display italic text-sm sm:text-lg tracking-wider text-rose-200">
                  {birthdayConfig.recipientName}
                </span>
                <span className="h-[1px] w-10 sm:w-16 bg-gradient-to-l from-transparent to-amber-300/80" />
              </div>
            </div>

            <button
              type="button"
              onClick={onScrollNext}
              className="mt-10 inline-flex flex-col items-center gap-1.5 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <span className="text-xs tracking-[0.22em] uppercase">Scroll to explore</span>
              <ChevronDown className="w-5 h-5 animate-bounce text-amber-300" />
            </button>
          </div>
        )}
      </div>

      {/* Left & Right Realistic Theater Red Velvet Curtains */}
      <div
        onClick={() => setCurtainsOpen(true)}
        className={`curtain-pleats absolute top-0 left-0 h-full w-1/2 z-30 transition-transform duration-[1500ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          curtainsOpen ? '-translate-x-[103%]' : 'translate-x-0 cursor-pointer'
        }`}
      />
      <div
        onClick={() => setCurtainsOpen(true)}
        className={`curtain-pleats absolute top-0 right-0 h-full w-1/2 z-30 transition-transform duration-[1500ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
          curtainsOpen ? 'translate-x-[103%]' : 'translate-x-0 cursor-pointer'
        }`}
      />
    </section>
  );
}
