import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

function GoldFloralCorner({ className = '' }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      className={`pointer-events-none absolute w-24 sm:w-32 h-24 sm:h-32 ${className}`}
    >
      <path d="M12 108 C36 86, 52 54, 96 22" stroke="#d4af37" strokeWidth="1.4" />
      <path d="M24 142 C46 110, 74 96, 128 52" stroke="#d4af37" strokeWidth="1.1" opacity="0.8" />
      <path d="M52 24 C66 4, 92 6, 86 28 C72 34, 58 32, 52 24 Z" fill="#d4af37" opacity="0.35" stroke="#e5c158" strokeWidth="1" />
      <path d="M18 68 C4 54, 16 32, 36 44 C38 58, 30 68, 18 68 Z" fill="#d4af37" opacity="0.3" stroke="#e5c158" strokeWidth="1" />
      <path d="M98 14 C118 2, 138 14, 122 30 C110 30, 102 22, 98 14 Z" fill="#d4af37" opacity="0.32" stroke="#e5c158" strokeWidth="1" />
      <g transform="translate(46, 46)">
        <ellipse cx="0" cy="-22" rx="13" ry="20" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.3" />
        <ellipse cx="21" cy="-7" rx="13" ry="20" transform="rotate(72 21 -7)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.3" />
        <ellipse cx="13" cy="18" rx="13" ry="20" transform="rotate(144 13 18)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.3" />
        <ellipse cx="-13" cy="18" rx="13" ry="20" transform="rotate(216 -13 18)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.3" />
        <ellipse cx="-21" cy="-7" rx="13" ry="20" transform="rotate(288 -21 -7)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.3" />
        <circle cx="0" cy="0" r="7" fill="#d4af37" />
        <circle cx="0" cy="0" r="3" fill="#fff7d6" />
      </g>
      <g transform="translate(88, 18) scale(0.55)">
        <ellipse cx="0" cy="-20" rx="12" ry="18" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.4" />
        <ellipse cx="19" cy="-6" rx="12" ry="18" transform="rotate(72 19 -6)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.4" />
        <ellipse cx="12" cy="16" rx="12" ry="18" transform="rotate(144 12 16)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.4" />
        <ellipse cx="-12" cy="16" rx="12" ry="18" transform="rotate(216 -12 16)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.4" />
        <ellipse cx="-19" cy="-6" rx="12" ry="18" transform="rotate(288 -19 -6)" fill="#f7eedc" stroke="#c89d2e" strokeWidth="1.4" />
        <circle cx="0" cy="0" r="6" fill="#d4af37" />
      </g>
      <circle cx="118" cy="48" r="2.2" fill="#e5c158" />
      <circle cx="138" cy="30" r="1.5" fill="#e5c158" opacity="0.85" />
      <circle cx="102" cy="68" r="1.8" fill="#e5c158" opacity="0.7" />
      <circle cx="52" cy="112" r="2" fill="#e5c158" opacity="0.75" />
      <circle cx="30" cy="126" r="1.4" fill="#e5c158" opacity="0.6" />
    </svg>
  );
}

function GoldSideRule({ side = 'right' }) {
  const pos = side === 'right' ? 'right-3 sm:right-4' : 'left-3 sm:left-4';
  const dotPos = side === 'right' ? 'right-5 sm:right-6' : 'left-5 sm:left-6';
  return (
    <>
      <div className={`pointer-events-none absolute top-4 bottom-4 ${pos} w-[1px] bg-gradient-to-b from-transparent via-[#d4af37]/80 to-transparent`} />
      <div
        className={`pointer-events-none absolute top-6 bottom-6 ${dotPos} w-[2px] opacity-70`}
        style={{
          backgroundImage: 'radial-gradient(#e5c158 1.2px, transparent 1.2px)',
          backgroundSize: '2px 10px',
        }}
      />
    </>
  );
}

function GoldSpiralRings({ count = 12 }) {
  return (
    <div className="pointer-events-none absolute left-0 top-0 bottom-0 -translate-x-1/2 w-9 z-40 flex flex-col justify-between py-5">
      {Array.from({ length: count }).map((_, idx) => (
        <div key={idx} className="relative flex items-center justify-center h-4">
          <div className="absolute left-0.5 w-2.5 h-2.5 rounded-full bg-zinc-950/90 shadow-inner" />
          <div className="absolute right-0.5 w-2.5 h-2.5 rounded-full bg-zinc-950/90 shadow-inner" />
          <div className="relative z-10 w-8 h-2 rounded-full bg-gradient-to-b from-[#fef3c7] via-[#d4af37] to-[#785912] shadow-[0_2px_5px_rgba(0,0,0,0.7)] border-t border-amber-100/80" />
        </div>
      ))}
    </div>
  );
}

function MemoryPage({
  side,
  pageNumber,
  heading,
  quote,
  photoA,
  photoB,
  onClick,
}) {
  const isLeft = side === 'left';
  const rounded = isLeft ? 'rounded-l-2xl border-r' : 'rounded-r-2xl border-l';
  const innerShadow = isLeft
    ? 'shadow-[inset_-14px_0_28px_rgba(0,0,0,0.45)]'
    : 'shadow-[inset_14px_0_28px_rgba(0,0,0,0.45)]';

  return (
    <div
      onClick={onClick}
      className={`relative w-full h-full ${rounded} bg-[#1b2232] text-[#f5ecd9] p-4 sm:p-6 overflow-hidden cursor-pointer border-[#d4af37]/25 ${innerShadow} flex flex-col justify-between`}
    >
      <GoldFloralCorner className="-top-3 -left-3 opacity-85" />
      <GoldFloralCorner className="-bottom-3 -right-3 rotate-180 opacity-85" />
      <GoldSideRule side={side} />

      <div className={`relative z-10 flex items-center ${isLeft ? 'justify-end' : 'justify-between'}`}>
        <span className="text-[10px] tracking-[0.24em] uppercase text-[#d4af37]">
          Page {pageNumber}
        </span>
        {!isLeft && (
          <span className="font-calligraphy text-lg text-[#e8c667]">
            {birthdayConfig.recipientName}
          </span>
        )}
      </div>

      {/* Gold-framed photo(s) or keepsake frame when no photos */}
      <div className="relative z-10 flex items-center justify-center gap-2 sm:gap-3 my-auto">
        {photoA && photoB ? (
          <>
            <div className="w-[46%] p-1 bg-[#121722] border border-[#d4af37]/75 shadow-[0_10px_24px_rgba(0,0,0,0.55)] -rotate-3">
              <img src={photoA} alt="" className="w-full h-32 sm:h-40 object-cover" />
            </div>
            <div className="w-[46%] p-1 bg-[#121722] border border-[#d4af37]/75 shadow-[0_10px_24px_rgba(0,0,0,0.55)] rotate-3 mt-5">
              <img src={photoB} alt="" className="w-full h-32 sm:h-40 object-cover" />
            </div>
          </>
        ) : photoA ? (
          <div className="w-36 sm:w-44 p-1.5 bg-[#121722] border border-[#d4af37]/75 shadow-[0_12px_28px_rgba(0,0,0,0.55)] rotate-1">
            <img src={photoA} alt="" className="w-full h-40 sm:h-48 object-cover" />
          </div>
        ) : (
          <div className="w-36 sm:w-44 h-40 sm:h-48 p-1.5 bg-[#121722] border border-[#d4af37]/75 shadow-[0_12px_28px_rgba(0,0,0,0.55)] flex items-center justify-center">
            <div className="w-full h-full border border-[#d4af37]/35 bg-gradient-to-br from-[#1b2232] via-[#232c42] to-[#141a28] flex flex-col items-center justify-center gap-2 text-[#e8c667]">
              <span className="font-calligraphy text-3xl">{birthdayConfig.recipientName}</span>
              <span className="text-[10px] tracking-[0.22em] uppercase text-[#d4af37]/80">
                ♥ Keepsake ♥
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Sweet text lines */}
      <div className="relative z-10 text-center px-2">
        <p className="font-calligraphy text-2xl sm:text-3xl text-[#e8c667] leading-tight">
          {heading}
        </p>
        <p className="mt-1 font-serif-display italic text-[11px] sm:text-sm text-[#e6dcc8]/90 leading-snug">
          {quote}
        </p>
      </div>
    </div>
  );
}

export default function ScrapbookSection() {
  // 6 sheets: 0 = cover, 1..5 = 5 spreads (10 pages covering ALL 17 photos), 6 = back cover
  const [flippedCount, setFlippedCount] = useState(0);
  const [activeFlipIdx, setActiveFlipIdx] = useState(null);
  const photos = birthdayConfig.photos;
  const p = (idx) => (photos.length > 0 ? photos[idx % photos.length].src : null);

  const flipForward = () => {
    if (flippedCount >= 6) return;
    setActiveFlipIdx(flippedCount);
    setFlippedCount((c) => c + 1);
  };

  const flipBackward = () => {
    if (flippedCount <= 0) return;
    setActiveFlipIdx(flippedCount - 1);
    setFlippedCount((c) => c - 1);
  };

  const resetBook = () => {
    setActiveFlipIdx(0);
    setFlippedCount(0);
  };

  const bookTranslateClass =
    flippedCount === 0
      ? '-translate-x-[25%]'
      : flippedCount === 6
      ? 'translate-x-[25%]'
      : 'translate-x-0';

  const sheets = [
    // SHEET 0: Navy & Gold Cover (front) & Page 01 (back: photos 1 & 2)
    {
      front: (
        <div
          onClick={flipForward}
          className="relative w-full h-full rounded-r-2xl bg-[#1c2333] p-5 sm:p-7 overflow-hidden cursor-pointer border border-[#d4af37]/30 shadow-[inset_12px_0_28px_rgba(0,0,0,0.6)] flex flex-col items-center justify-between"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'radial-gradient(#e5c158 1px, transparent 1px), radial-gradient(#fef3c7 0.8px, transparent 0.8px)',
              backgroundSize: '48px 48px, 72px 72px',
              backgroundPosition: '0 0, 22px 18px',
            }}
          />
          <div className="relative z-10 text-[10px] tracking-[0.28em] uppercase text-[#e5c158]/80 mt-1">
            Chapter {birthdayConfig.newAge} Keepsake
          </div>

          <div className="relative my-auto w-56 h-56 sm:w-68 sm:h-68 flex items-center justify-center">
            <GoldFloralCorner className="-top-6 -left-6 rotate-0" />
            <GoldFloralCorner className="-bottom-6 -right-6 rotate-180" />
            <div className="absolute inset-4 border-[1.5px] border-[#d4af37] rotate-45 shadow-[0_0_25px_rgba(212,175,55,0.2)] bg-[#192030]/85" />
            <div className="absolute inset-5 border border-[#e5c158]/55 rotate-[49deg]" />
            <div className="relative z-10 text-center px-4">
              <p className="font-calligraphy text-4xl sm:text-5xl text-[#e8c667] drop-shadow-[0_2px_10px_rgba(212,175,55,0.35)] leading-none">
                Happy {birthdayConfig.newAge}th
              </p>
              <p className="mt-1 font-calligraphy text-3xl sm:text-4xl text-[#f7eedc] leading-none">
                {birthdayConfig.recipientName}
              </p>
              <div className="mt-2.5 flex items-center justify-center gap-2">
                <span className="h-[1px] w-6 bg-[#d4af37]/70" />
                <span className="text-[9px] tracking-[0.25em] uppercase text-[#d4af37]">
                  Memories
                </span>
                <span className="h-[1px] w-6 bg-[#d4af37]/70" />
              </div>
            </div>
          </div>

          <div className="relative z-10 text-center mb-1">
            <p className="font-serif-display italic text-sm sm:text-base text-[#f3e7cf]/90">
              Click cover to open book →
            </p>
          </div>
        </div>
      ),
      back: (
        <MemoryPage
          side="left"
          pageNumber="01"
          photoA={p(0)}
          photoB={p(1)}
          heading="Golden Moments"
          quote="Every moment with you feels like my favorite dream come true ✨"
          onClick={flipBackward}
        />
      ),
    },

    // SHEET 1: Page 02 (photos 3 & 4) & Page 03 (photos 5 & 6)
    {
      front: (
        <MemoryPage
          side="right"
          pageNumber="02"
          photoA={p(2)}
          photoB={p(3)}
          heading="My Favorite Smile"
          quote="Your smile lights up my whole world brighter than the sun ❤️"
          onClick={flipForward}
        />
      ),
      back: (
        <MemoryPage
          side="left"
          pageNumber="03"
          photoA={p(4)}
          photoB={p(5)}
          heading="Pure Magic"
          quote="With you beside me, even the simplest days feel extraordinary 🌸"
          onClick={flipBackward}
        />
      ),
    },

    // SHEET 2: Page 04 (photos 7 & 8) & Page 05 (photos 9 & 10)
    {
      front: (
        <MemoryPage
          side="right"
          pageNumber="04"
          photoA={p(6)}
          photoB={p(7)}
          heading="My Happy Place"
          quote="You are the peace in my heart and my favorite person everywhere 💕"
          onClick={flipForward}
        />
      ),
      back: (
        <MemoryPage
          side="left"
          pageNumber="05"
          photoA={p(8)}
          photoB={p(9)}
          heading="Always & Forever"
          quote="So lucky to love you more with every passing day 💖"
          onClick={flipBackward}
        />
      ),
    },

    // SHEET 3: Page 06 (photos 11 & 12) & Page 07 (photos 13 & 14)
    {
      front: (
        <MemoryPage
          side="right"
          pageNumber="06"
          photoA={p(10)}
          photoB={p(11)}
          heading="Sweetest Memories"
          quote="Every laugh and silly moment with you stays in my heart forever 🌷"
          onClick={flipForward}
        />
      ),
      back: (
        <MemoryPage
          side="left"
          pageNumber="07"
          photoA={p(12)}
          photoB={p(13)}
          heading="Endless Warmth"
          quote="Thank you for bringing so much love and softness into my life ☀️"
          onClick={flipBackward}
        />
      ),
    },

    // SHEET 4: Page 08 (photos 15 & 16) & Page 09 (photo 17)
    {
      front: (
        <MemoryPage
          side="right"
          pageNumber="08"
          photoA={p(14)}
          photoB={p(15)}
          heading="Starlight Glow"
          quote="You shine brighter than every constellation in the night sky 🌙✨"
          onClick={flipForward}
        />
      ),
      back: (
        <MemoryPage
          side="left"
          pageNumber="09"
          photoA={p(16)}
          heading="My Everything"
          quote="Happy 20th Birthday Sweety — my forever heart & soul 🎂❤️"
          onClick={flipBackward}
        />
      ),
    },

    // SHEET 5: Page 10 (First Meet Keepsake + photo 1) & Luxury Back Cover
    {
      front: (
        <MemoryPage
          side="right"
          pageNumber="10"
          photoA={p(0)}
          heading="23 • 06 • 24"
          quote="The day we first met, my whole life quietly became beautiful 💘"
          onClick={flipForward}
        />
      ),
      back: (
        <div
          onClick={resetBook}
          className="relative w-full h-full rounded-l-2xl bg-[#1c2333] text-[#f5ecd9] p-6 flex flex-col items-center justify-between text-center overflow-hidden cursor-pointer border border-[#d4af37]/30 shadow-[inset_-14px_0_28px_rgba(0,0,0,0.6)]"
        >
          <GoldFloralCorner className="-top-3 -left-3" />
          <GoldFloralCorner className="-bottom-3 -right-3 rotate-180" />

          <span className="relative z-10 text-[10px] uppercase tracking-[0.26em] text-[#d4af37]">
            New Adventures Ahead
          </span>

          <div className="relative z-10 my-auto">
            <p className="font-calligraphy text-4xl sm:text-5xl text-[#e8c667]">
              Forever Yours
            </p>
            <p className="mt-2 font-serif-display italic text-sm text-[#f7eedc]/85">
              Made with all my love for {birthdayConfig.recipientName} ❤️
            </p>
          </div>

          <span className="relative z-10 text-[11px] text-[#e5c158]/75">
            Click to return to front cover
          </span>
        </div>
      ),
    },
  ];

  return (
    <section
      id="scrapbook"
      className="relative min-h-screen w-full bg-[#08080c] text-white py-16 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden select-none"
    >
      {/* Dimmed ambient floating photos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        {photos.slice(0, 8).map((item, idx) => (
          <img
            key={idx}
            src={item.src}
            alt=""
            className="absolute w-32 sm:w-44 h-40 sm:h-52 object-cover rounded-lg blur-[1px] shadow-2xl"
            style={{
              left: idx % 2 === 0 ? `${4 + (idx % 4) * 5}%` : `${74 + (idx % 3) * 6}%`,
              top: `${8 + ((idx * 17) % 74)}%`,
              transform: `rotate(${idx % 2 === 0 ? -12 : 11}deg)`,
            }}
          />
        ))}
      </div>

      {/* Heading */}
      <div className="relative z-10 text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#e5c158]">
          Interactive Keepsake
        </span>
        <h2 className="mt-1 text-2xl sm:text-4xl font-bold tracking-tight">
          Memory Book 📖
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-zinc-400">
          Every photo and wish for {birthdayConfig.recipientName} — click pages to flip
        </p>
      </div>

      {/* True 3D Page-Flipping Book Stage */}
      <div className="relative z-10 perspective-1600 w-full flex items-center justify-center overflow-visible">
        <div
          className={`relative w-[320px] sm:w-[760px] h-[440px] sm:h-[520px] transition-transform duration-700 ease-out preserve-3d ${bookTranslateClass}`}
        >
          {flippedCount < 6 && (
            <div
              className="pointer-events-none absolute top-1.5 bottom-1.5 right-0 w-1/2 rounded-r-2xl bg-[#273147]"
              style={{
                boxShadow:
                  '4px 0 0 #b8962e, 7px 0 0 #242d40, 10px 4px 28px rgba(0,0,0,0.8)',
              }}
            />
          )}
          {flippedCount > 0 && (
            <div
              className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 w-1/2 rounded-l-2xl bg-[#273147]"
              style={{
                boxShadow:
                  '-4px 0 0 #b8962e, -7px 0 0 #242d40, -10px 4px 28px rgba(0,0,0,0.8)',
              }}
            />
          )}

          {sheets.map((sheet, idx) => {
            const isFlipped = idx < flippedCount;
            const zIndex =
              activeFlipIdx === idx
                ? 30
                : isFlipped
                ? idx + 1
                : sheets.length - idx + 2;

            return (
              <div
                key={idx}
                className="absolute top-0 left-1/2 w-1/2 h-full preserve-3d origin-left transition-transform duration-[900ms] ease-[cubic-bezier(0.645,0.045,0.355,1)]"
                style={{
                  transform: isFlipped ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                  zIndex,
                }}
              >
                <div className="absolute inset-0 backface-hidden">{sheet.front}</div>
                <div
                  className="absolute inset-0 backface-hidden"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  {sheet.back}
                </div>
              </div>
            );
          })}

          <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-40">
            <GoldSpiralRings count={12} />
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="relative z-10 mt-10 flex items-center gap-3">
        <button
          type="button"
          onClick={flipBackward}
          disabled={flippedCount === 0}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:cursor-not-allowed text-xs font-medium transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          Prev
        </button>
        <span className="text-xs text-zinc-400 min-w-[115px] text-center">
          {flippedCount === 0
            ? 'Front Cover'
            : flippedCount === 6
            ? 'Back Cover'
            : `Spread ${flippedCount} of 5`}
        </span>
        <button
          type="button"
          onClick={flippedCount === 6 ? resetBook : flipForward}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#d4af37] hover:bg-[#e5c158] text-zinc-950 text-xs font-semibold transition-colors cursor-pointer"
        >
          {flippedCount === 6 ? (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              Restart
            </>
          ) : (
            <>
              Next
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
