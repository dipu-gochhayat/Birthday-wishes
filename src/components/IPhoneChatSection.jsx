import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ChevronLeft, Phone, RotateCcw, Video, Wifi, Battery } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

export default function IPhoneChatSection() {
  const sectionRef = useRef(null);
  const chatScrollRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [sentMessages, setSentMessages] = useState([]);
  const [typingText, setTypingText] = useState('');
  const [customInput, setCustomInput] = useState('');
  const [isSequenceDone, setIsSequenceDone] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // Trigger animation automatically when scrolled into viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automated character-by-character typing & sending sequence (matching 00:38 - 00:45)
  useEffect(() => {
    if (!hasStarted) return;

    let cancelled = false;
    setSentMessages([]);
    setTypingText('');
    setIsSequenceDone(false);

    const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

    const runSequence = async () => {
      await sleep(550);
      const msgs = birthdayConfig.chat.messages;

      for (let m = 0; m < msgs.length; m++) {
        const fullText = msgs[m];
        for (let c = 1; c <= fullText.length; c++) {
          if (cancelled) return;
          setTypingText(fullText.slice(0, c));
          await sleep(fullText[c - 1] === ' ' ? 28 : 34);
        }
        await sleep(320);
        if (cancelled) return;
        setTypingText('');
        setSentMessages((prev) => [...prev, { id: `auto-${m}-${replayKey}`, text: fullText }]);
        await sleep(520);
      }

      if (!cancelled) {
        setIsSequenceDone(true);
      }
    };

    runSequence();
    return () => {
      cancelled = true;
    };
  }, [hasStarted, replayKey]);

  // Keep chat scrolled to newest message without scrolling the outer page
  useEffect(() => {
    const box = chatScrollRef.current;
    if (box) {
      box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
    }
  }, [sentMessages, typingText]);

  const handleManualSend = (e) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    setSentMessages((prev) => [...prev, { id: `user-${Date.now()}`, text: trimmed }]);
    setCustomInput('');
  };

  const handleReplay = () => {
    setHasStarted(true);
    setReplayKey((k) => k + 1);
  };

  const activeInputDisplay = isSequenceDone ? customInput : typingText;

  return (
    <section
      ref={sectionRef}
      id="iphone-finale"
      className="relative min-h-screen w-full py-16 px-4 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'linear-gradient(120deg, #e11d48 0%, #db2777 32%, #7c3aed 68%, #2563eb 100%)',
      }}
    >
      {/* Soft ambient glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.16),transparent_65%)]" />

      {/* Realistic iPhone Mockup (00:38 - 00:45) */}
      <div className="relative z-10 w-[330px] sm:w-[370px] h-[660px] sm:h-[710px] rounded-[50px] bg-zinc-950 p-3 shadow-[0_40px_90px_rgba(0,0,0,0.55)] border-[3px] border-zinc-700/80 ring-1 ring-white/20">
        {/* Inner OLED Screen */}
        <div className="relative w-full h-full rounded-[40px] bg-[#0b0b10] flex flex-col overflow-hidden">
          {/* Status Bar & Dynamic Island */}
          <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-white">
            <span>8:04</span>
            {/* Dynamic Island */}
            <div className="w-24 h-6 rounded-full bg-black border border-zinc-800/80 flex items-center justify-end pr-2">
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-900 border border-zinc-700/70" />
            </div>
            <div className="flex items-center gap-1.5 text-white">
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>

          {/* Chat Contact Header */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-zinc-950/75 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <ChevronLeft className="w-5 h-5 text-amber-400" />
              {birthdayConfig.chat.avatar ? (
                <img
                  src={birthdayConfig.chat.avatar}
                  alt={birthdayConfig.chat.contactName}
                  className="w-9 h-9 rounded-full object-cover border border-white/20"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-amber-400 border border-white/20 flex items-center justify-center text-xs font-bold text-white">
                  {birthdayConfig.recipientName?.charAt(0) || '♥'}
                </div>
              )}
              <div>
                <div className="text-sm font-semibold text-white leading-tight">
                  {birthdayConfig.chat.contactName}
                </div>
                <div className="text-[11px] text-emerald-400 leading-tight">
                  {birthdayConfig.chat.statusText}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-amber-400">
              <Video className="w-4 h-4 opacity-85" />
              <Phone className="w-4 h-4 opacity-85" />
            </div>
          </div>

          {/* Messages Scroll Thread */}
          <div ref={chatScrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            <div className="text-center text-[10px] font-medium tracking-wider text-zinc-500">
              {birthdayConfig.chat.timestamp}
            </div>

            {/* Incoming subtle bubble (00:39) */}
            <div className="flex justify-start">
              <div className="max-w-[78%] rounded-2xl rounded-bl-sm bg-zinc-800/90 text-zinc-100 px-3.5 py-2 text-xs sm:text-[13px] shadow">
                {birthdayConfig.chat.incomingNote}
              </div>
            </div>

            {/* Outgoing Golden-Amber Birthday Messages (00:40 - 00:45) */}
            {sentMessages.map((msg) => (
              <div key={msg.id} className="flex justify-end animate-[fadeInScale_0.22s_ease-out]">
                <div className="max-w-[82%] rounded-2xl rounded-br-sm bg-gradient-to-br from-amber-300 via-amber-400 to-orange-400 text-zinc-950 font-medium px-3.5 py-2.5 text-xs sm:text-[13.5px] leading-snug shadow-[0_6px_18px_rgba(245,158,11,0.3)]">
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom iMessage Typing Input Bar */}
          <form
            onSubmit={handleManualSend}
            className="px-3 py-3 bg-zinc-950/90 border-t border-white/10 flex items-center gap-2"
          >
            <div className="flex-1 min-h-[38px] max-h-24 rounded-full bg-zinc-900 border border-white/15 px-4 py-2 flex items-center">
              {isSequenceDone ? (
                <input
                  type="text"
                  value={customInput}
                  onChange={(e) => setCustomInput(e.target.value)}
                  placeholder="Write a sweet reply..."
                  className="w-full bg-transparent text-xs sm:text-[13px] text-white placeholder-zinc-500 focus:outline-none"
                />
              ) : (
                <span className="text-xs sm:text-[13px] text-white break-words leading-snug">
                  {typingText ? (
                    <>
                      {typingText}
                      <span className="inline-block w-[1.5px] h-3.5 bg-amber-400 align-middle ml-0.5 animate-pulse" />
                    </>
                  ) : (
                    <span className="text-zinc-500">iMessage</span>
                  )}
                </span>
              )}
            </div>

            <button
              type="submit"
              aria-label="Send message"
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                activeInputDisplay
                  ? 'bg-amber-400 text-zinc-950 scale-105 shadow-[0_0_12px_rgba(251,191,36,0.6)]'
                  : 'bg-zinc-800 text-zinc-500'
              }`}
            >
              <ArrowUp className="w-4 h-4 stroke-[2.5]" />
            </button>
          </form>

          {/* Home Indicator Bar */}
          <div className="pb-2 pt-1 flex justify-center bg-zinc-950/90">
            <div className="w-28 h-1 rounded-full bg-white/30" />
          </div>
        </div>
      </div>

      {/* Replay Button below iPhone */}
      <button
        type="button"
        onClick={handleReplay}
        className="relative z-10 mt-7 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/35 hover:bg-black/55 backdrop-blur-md border border-white/20 text-xs font-medium text-white transition-all cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        Replay Birthday Messages
      </button>
    </section>
  );
}
