import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';

// Gentle music-box fallback notes if audio fails to load
const MELODY_NOTES = [
  [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [349.23, 1.0], [329.63, 2.0],
  [261.63, 0.75], [261.63, 0.25], [293.66, 1.0], [261.63, 1.0], [392.0, 1.0], [349.23, 2.0],
];

export default function MusicPlayer({ autoStartTrigger = 0 }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);
  const audioRef = useRef(null);
  const synthTimerRef = useRef(null);
  const audioCtxRef = useRef(null);
  const noteIdxRef = useRef(0);

  useEffect(() => {
    const audio = new Audio(birthdayConfig.music.audioUrl);
    audio.loop = true;
    audio.volume = 0.65;
    audio.addEventListener('error', () => {
      setUseFallbackSynth(true);
    });
    audioRef.current = audio;

    return () => {
      audio.pause();
      if (synthTimerRef.current) clearTimeout(synthTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Automatically start looping music right when user unlocks the password gate
  useEffect(() => {
    if (!autoStartTrigger) return;
    const startAudio = async () => {
      if (audioRef.current && !useFallbackSynth) {
        try {
          audioRef.current.loop = true;
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          // User can tap the pill if browser blocks playback
        }
      }
    };
    startAudio();
  }, [autoStartTrigger, useFallbackSynth]);

  const playMusicBoxNote = (freq, durationSec) => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 1.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec * 1.2);
  };

  const scheduleNextNote = () => {
    const [freq, beats] = MELODY_NOTES[noteIdxRef.current % MELODY_NOTES.length];
    const sec = beats * 0.48;
    playMusicBoxNote(freq, sec);
    noteIdxRef.current = (noteIdxRef.current + 1) % MELODY_NOTES.length;
    synthTimerRef.current = setTimeout(scheduleNextNote, sec * 1000);
  };

  const togglePlay = async () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (audioRef.current) audioRef.current.pause();
      if (synthTimerRef.current) {
        clearTimeout(synthTimerRef.current);
        synthTimerRef.current = null;
      }
      return;
    }

    setIsPlaying(true);
    if (!useFallbackSynth && audioRef.current) {
      try {
        audioRef.current.loop = true;
        await audioRef.current.play();
        return;
      } catch {
        setUseFallbackSynth(true);
      }
    }

    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      await audioCtxRef.current.resume();
    }
    scheduleNextNote();
  };

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <button
        onClick={togglePlay}
        type="button"
        className="group flex items-center gap-3 px-3.5 py-2 rounded-full bg-zinc-900/85 hover:bg-zinc-900/95 backdrop-blur-xl border border-white/15 shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
        aria-label={isPlaying ? 'Pause birthday music' : 'Play birthday music'}
      >
        <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 shrink-0">
          {birthdayConfig.music.coverPhoto ? (
            <img
              src={birthdayConfig.music.coverPhoto}
              alt={birthdayConfig.music.title}
              className={`w-full h-full object-cover ${isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''}`}
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-br from-rose-500 via-amber-400 to-pink-600 ${
                isPlaying ? 'animate-[spin_10s_linear_infinite]' : ''
              }`}
            />
          )}
          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white/90" />
          </div>
        </div>

        <div className="text-left pr-1">
          <div className="text-xs font-semibold text-white leading-tight flex items-center gap-1.5">
            <span>{birthdayConfig.music.title}</span>
            {isPlaying && (
              <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
                <span className="w-[2px] bg-amber-400 rounded-full animate-[eqBar_0.7s_ease-in-out_infinite]" />
                <span className="w-[2px] bg-pink-400 rounded-full animate-[eqBar_0.5s_ease-in-out_0.2s_infinite]" />
                <span className="w-[2px] bg-amber-300 rounded-full animate-[eqBar_0.8s_ease-in-out_0.1s_infinite]" />
              </span>
            )}
          </div>
          <div className="text-[11px] text-zinc-400 leading-tight">{birthdayConfig.music.artist}</div>
        </div>

        <div className="w-8 h-8 rounded-full bg-white/15 group-hover:bg-amber-400 group-hover:text-black text-white flex items-center justify-center transition-colors">
          {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
        </div>

        <Volume2 className="w-3.5 h-3.5 text-zinc-400 hidden sm:block mr-0.5" />
      </button>
    </div>
  );
}
