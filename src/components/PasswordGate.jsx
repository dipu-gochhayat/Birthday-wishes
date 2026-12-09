import React, { useEffect, useRef, useState } from 'react';
import { Delete, Eye, EyeOff, Heart, Lock } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

export default function PasswordGate({ onUnlock }) {
  const [digits, setDigits] = useState(['', '', '', '', '', '']);
  const [showDigits, setShowDigits] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const inputRefs = useRef([]);
  const canvasRef = useRef(null);

  // Falling Rose Petals & Green Leaves Canvas Physics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setupSize = () => {
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    setupSize();

    const w = () => canvas.offsetWidth;
    const h = () => canvas.offsetHeight;

    const petalImg = new Image();
    petalImg.src = '/images/rose-petal.png';
    const leafImg = new Image();
    leafImg.src = '/images/rose-leaf.png';

    // Spawn 34 falling items (mix of red rose petals & green rose leaves)
    const items = Array.from({ length: 34 }, (_, i) => {
      const isLeaf = i % 3 === 0;
      return {
        isLeaf,
        x: Math.random() * w(),
        y: Math.random() * h() * -1.1 - 30,
        size: isLeaf ? Math.random() * 22 + 26 : Math.random() * 20 + 22,
        vy: Math.random() * 1.15 + 0.85,
        vx: (Math.random() - 0.5) * 0.7,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: Math.random() * 0.03 + 0.015,
        alpha: Math.random() * 0.28 + 0.72,
      };
    });

    // Pre-seed a few already visible on screen at initial open
    for (let i = 0; i < 14; i++) {
      items[i].y = Math.random() * h() * 0.85;
    }

    let rafId;
    let t = 0;

    const tick = () => {
      t += 0.016;
      ctx.clearRect(0, 0, w(), h());

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.y += it.vy;
        it.x += it.vx + Math.sin(t * 1.4 + it.flutterPhase) * 0.55;
        it.rot += it.vRot;
        it.flutterPhase += it.flutterSpeed;

        if (it.y > h() + 50) {
          it.y = -45;
          it.x = Math.random() * w();
        }
        if (it.x < -50) it.x = w() + 40;
        if (it.x > w() + 50) it.x = -40;

        const img = it.isLeaf ? leafImg : petalImg;
        if (!img.complete || img.naturalWidth === 0) continue;

        const aspect = img.naturalHeight / img.naturalWidth;
        const drawW = it.size;
        const drawH = it.size * aspect;
        const scaleY = 0.55 + Math.abs(Math.cos(it.flutterPhase)) * 0.45;

        ctx.save();
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rot);
        ctx.scale(1, scaleY);
        ctx.globalAlpha = it.alpha;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', setupSize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setupSize);
    };
  }, []);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const verifyCode = (arr) => {
    const entered = arr.join('');
    if (entered.length < 6) return;

    if (entered === birthdayConfig.firstMeetPasscode) {
      setErrorMsg('');
      setIsUnlocking(true);
      setTimeout(() => {
        onUnlock();
      }, 450);
    } else {
      setIsShaking(true);
      setErrorMsg('That date does not match our special day ❤️');
      setTimeout(() => {
        setIsShaking(false);
        setDigits(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }, 600);
    }
  };

  const handleDigitChange = (idx, value) => {
    const clean = value.replace(/\D/g, '');
    if (!clean) {
      const next = [...digits];
      next[idx] = '';
      setDigits(next);
      return;
    }

    // Handle paste of full 6 digits
    if (clean.length > 1) {
      const sliced = clean.slice(0, 6).split('');
      const next = ['', '', '', '', '', ''];
      sliced.forEach((d, i) => (next[i] = d));
      setDigits(next);
      setErrorMsg('');
      if (sliced.length === 6) verifyCode(next);
      else inputRefs.current[sliced.length]?.focus();
      return;
    }

    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    setErrorMsg('');

    if (idx < 5) {
      inputRefs.current[idx + 1]?.focus();
    } else {
      verifyCode(next);
    }
  };

  const handleKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleKeypadPress = (num) => {
    const emptyIdx = digits.findIndex((d) => d === '');
    if (emptyIdx === -1) return;
    const next = [...digits];
    next[emptyIdx] = String(num);
    setDigits(next);
    setErrorMsg('');
    if (emptyIdx === 5) {
      verifyCode(next);
    } else {
      inputRefs.current[emptyIdx + 1]?.focus();
    }
  };

  const handleKeypadBackspace = () => {
    let lastFilled = -1;
    for (let i = 5; i >= 0; i--) {
      if (digits[i] !== '') {
        lastFilled = i;
        break;
      }
    }
    if (lastFilled === -1) return;
    const next = [...digits];
    next[lastFilled] = '';
    setDigits(next);
    inputRefs.current[lastFilled]?.focus();
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0a0407] px-4 transition-all duration-500 ${
        isUnlocking ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 42%, rgba(159, 18, 57, 0.25), rgba(15, 5, 10, 0.96) 70%)',
      }}
    >
      {/* Falling Rose Petals & Green Leaves */}
      <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 w-full h-full z-0" />

      {/* Centered Glassmorphic Lock Card */}
      <div
        className={`relative z-10 w-full max-w-md rounded-3xl bg-zinc-950/75 backdrop-blur-xl border border-rose-300/20 p-6 sm:p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.8)] transition-transform ${
          isShaking ? 'animate-[shake_0.45s_ease-in-out]' : ''
        }`}
      >
        <div className="mx-auto w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500/25 to-amber-400/20 border border-rose-400/30 flex items-center justify-center mb-4 shadow-inner">
          <Lock className="w-5 h-5 text-rose-300" />
        </div>

        <p className="font-calligraphy text-3xl sm:text-4xl text-rose-200 leading-none">
          For {birthdayConfig.recipientName}
        </p>
        <h1 className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-white">
          Enter First Meet Date
        </h1>
        <p className="mt-1.5 text-xs sm:text-sm text-zinc-400">
          6-digit password: our first meet date <span className="text-rose-300/90">(DDMMYY)</span>
        </p>

        {/* 6 Digit PIN Inputs */}
        <div className="mt-6 flex items-center justify-center gap-2 sm:gap-2.5">
          {digits.map((d, idx) => (
            <input
              key={idx}
              ref={(el) => (inputRefs.current[idx] = el)}
              type={showDigits ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={6}
              value={d}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              aria-label={`Passcode digit ${idx + 1}`}
              className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl bg-white/8 border text-center text-lg sm:text-xl font-bold text-white focus:outline-none transition-all ${
                d
                  ? 'border-rose-400 bg-rose-500/15 shadow-[0_0_16px_rgba(244,63,94,0.25)]'
                  : 'border-white/15 focus:border-rose-300'
              }`}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center justify-center">
          <button
            type="button"
            onClick={() => setShowDigits((s) => !s)}
            className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-zinc-200 cursor-pointer"
          >
            {showDigits ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showDigits ? 'Hide digits' : 'Show digits'}
          </button>
        </div>

        {errorMsg && (
          <p className="mt-2.5 text-xs text-rose-400 font-medium">{errorMsg}</p>
        )}

        {/* Touch-friendly Numeric Keypad */}
        <div className="mt-5 grid grid-cols-3 gap-2 max-w-[240px] mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => handleKeypadPress(num)}
              className="h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 text-sm font-semibold text-white transition-all cursor-pointer"
            >
              {num}
            </button>
          ))}
          <div className="h-10 flex items-center justify-center text-rose-400/70">
            <Heart className="w-4 h-4 fill-current" />
          </div>
          <button
            type="button"
            onClick={() => handleKeypadPress(0)}
            className="h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 text-sm font-semibold text-white transition-all cursor-pointer"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleKeypadBackspace}
            aria-label="Backspace"
            className="h-10 rounded-xl bg-white/8 hover:bg-white/15 active:scale-95 border border-white/10 flex items-center justify-center text-zinc-300 transition-all cursor-pointer"
          >
            <Delete className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
