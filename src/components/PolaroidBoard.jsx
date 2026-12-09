import React, { useRef, useState } from 'react';
import { Heart, X, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

function ButterflySprite() {
  return (
    <img
      src="/images/butterfly.png"
      alt=""
      className="w-11 h-10 sm:w-14 sm:h-12 object-contain butterfly-img-flutter drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)] pointer-events-none select-none"
      draggable={false}
    />
  );
}

export default function PolaroidBoard() {
  const boardRef = useRef(null);
  const [cards, setCards] = useState(() =>
    birthdayConfig.polaroids.map((p, idx) => ({ ...p, z: idx + 1 }))
  );
  const [topZ, setTopZ] = useState(birthdayConfig.polaroids.length + 2);
  const [draggingId, setDraggingId] = useState(null);
  const dragOffset = useRef({ dx: 0, dy: 0 });
  const [activeButterfly, setActiveButterfly] = useState(null);

  const handlePointerDown = (e, card) => {
    e.preventDefault();
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();

    const cardLeftPx = (card.x / 100) * rect.width;
    const cardTopPx = (card.y / 100) * rect.height;

    dragOffset.current = {
      dx: e.clientX - rect.left - cardLeftPx,
      dy: e.clientY - rect.top - cardTopPx,
    };

    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setDraggingId(card.id);
    setCards((prev) => prev.map((c) => (c.id === card.id ? { ...c, z: nextZ } : c)));
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (draggingId === null) return;
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();

    const rawX = e.clientX - rect.left - dragOffset.current.dx;
    const rawY = e.clientY - rect.top - dragOffset.current.dy;

    const xPct = Math.max(2, Math.min(84, (rawX / rect.width) * 100));
    const yPct = Math.max(2, Math.min(76, (rawY / rect.height) * 100));

    setCards((prev) =>
      prev.map((c) => (c.id === draggingId ? { ...c, x: xPct, y: yPct } : c))
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  return (
    <section
      id="polaroid-board"
      className="relative min-h-screen w-full bg-[#f2ebe1] text-zinc-900 py-14 px-4 sm:px-8 overflow-hidden select-none"
    >
      {/* Subtle Pinboard Header Hint */}
      <div className="max-w-6xl mx-auto mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700/80">
            Memory Board
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-800">
            Drag the Polaroids &amp; Catch the Butterflies 🦋
          </h2>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-full bg-white/80 border border-stone-300/80 text-stone-600 shadow-sm">
          Tip: Click any butterfly for a secret note
        </span>
      </div>

      {/* Interactive Pinboard Canvas */}
      <div
        ref={boardRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative max-w-6xl mx-auto h-[680px] sm:h-[740px] rounded-3xl border border-stone-300/70 bg-[#f6f0e8] shadow-[inset_0_2px_20px_rgba(120,90,60,0.08)] overflow-hidden touch-none"
      >
        {/* Draggable Polaroid Cards */}
        {cards.map((card) => {
          const photos = birthdayConfig.photos;
          const photo = photos.length > 0 ? photos[card.photoIndex % photos.length] : null;
          const isDragging = draggingId === card.id;
          return (
            <div
              key={card.id}
              onPointerDown={(e) => handlePointerDown(e, card)}
              className={`absolute w-36 sm:w-48 bg-white p-2.5 pb-6 rounded-[3px] cursor-grab active:cursor-grabbing transition-shadow duration-200 ${
                isDragging
                  ? 'shadow-[0_26px_50px_rgba(0,0,0,0.28)] scale-[1.05]'
                  : 'shadow-[0_10px_25px_rgba(0,0,0,0.14)] hover:shadow-[0_16px_32px_rgba(0,0,0,0.18)]'
              }`}
              style={{
                left: `${card.x}%`,
                top: `${card.y}%`,
                zIndex: card.z,
                transform: `rotate(${isDragging ? 0 : card.rotate}deg)`,
              }}
            >
              {/* Glossy 3D Red Heart Pushpin with cast shadow */}
              <div
                className="pointer-events-none absolute -top-3 -right-2.5 z-10"
                aria-hidden="true"
              >
                <svg width="28" height="28" viewBox="0 0 32 32" className="drop-shadow-[2px_4px_4px_rgba(0,0,0,0.35)]">
                  <defs>
                    <radialGradient id={`pin-${card.id}`} cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#fca5a5" />
                      <stop offset="35%" stopColor="#ef4444" />
                      <stop offset="100%" stopColor="#991b1b" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M16 27s-9.5-5.8-12-11.5C2 10.8 5 5.5 9.8 5.5c2.7 0 4.9 1.6 6.2 3.5 1.3-1.9 3.5-3.5 6.2-3.5 4.8 0 7.8 5.3 5.8 10-2.5 5.7-12 11.5-12 11.5z"
                    fill={`url(#pin-${card.id})`}
                  />
                  <ellipse cx="11" cy="10.5" rx="2.2" ry="1.3" transform="rotate(-25 11 10.5)" fill="rgba(255,255,255,0.65)" />
                </svg>
              </div>

              <div className="relative w-full aspect-[4/4.4] bg-zinc-100 overflow-hidden shadow-inner">
                {photo ? (
                  <img
                    src={photo.src}
                    alt={card.caption}
                    className="w-full h-full object-cover pointer-events-none"
                    draggable={false}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-rose-100 via-amber-50 to-pink-100 flex flex-col items-center justify-center gap-2 text-rose-400">
                    <Heart className="w-7 h-7 fill-rose-300/60" />
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/25" />
              </div>

              <p className="mt-2.5 text-center font-handwriting text-lg sm:text-xl font-bold text-zinc-700 leading-none">
                {card.caption}
              </p>
            </div>
          );
        })}

        {/* Interactive Fluttering Butterflies (00:19 - 00:24) */}
        {birthdayConfig.butterflies.map((b, idx) => (
          <button
            key={b.id}
            type="button"
            onClick={() => setActiveButterfly(b)}
            className="absolute z-40 butterfly-float cursor-pointer p-2 rounded-full hover:scale-125 transition-transform focus:outline-none"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              animationDelay: `${idx * 0.7}s`,
            }}
            aria-label="Catch butterfly to read secret message"
          >
            <ButterflySprite />
          </button>
        ))}

        {/* Dark Modal Message Card when a Butterfly is clicked (00:22 - 00:24) */}
        {activeButterfly && (
          <div
            className="absolute inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex items-center justify-center p-4"
            onClick={() => setActiveButterfly(null)}
          >
            <div
              className="relative max-w-sm w-full rounded-2xl bg-zinc-900/95 border border-white/15 p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.65)] animate-[fadeInScale_0.25s_ease-out]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setActiveButterfly(null)}
                className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Close
              </button>

              <div className="flex items-center gap-2 text-pink-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-4 h-4" />
                Butterfly Note
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-zinc-100 font-medium">
                {activeButterfly.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
