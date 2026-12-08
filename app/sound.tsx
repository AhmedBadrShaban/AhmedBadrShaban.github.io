"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

type Sound = {
  playing: boolean;
  muted: boolean;
  volume: number;
  start: () => void;
  toggleMute: () => void;
  setVolume: (v: number) => void;
};

const Ctx = createContext<Sound | null>(null);
const KEY = "ab-sound";
const SRC = "/audio/background.mp3";

export const MUSIC_CREDIT: { text: string; licence: string; licenceUrl?: string; url?: string } = {
  text: '"Magroda El Donia El Ghadara" from Fares El Badia (Al-Olya Production)',
  licence: "",
};

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVol] = useState(0.35);
  const want = useRef(false);

  // restore the saved level and mute state; playback itself waits for a click
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || "{}");
      if (typeof s.volume === "number") setVol(Math.min(1, Math.max(0, s.volume)));
      if (typeof s.muted === "boolean") setMuted(s.muted);
      want.current = !!s.want;
    } catch {}
    const a = new Audio(SRC);
    a.loop = true;
    a.preload = "none";
    el.current = a;
    (window as unknown as { __abAudio?: HTMLAudioElement }).__abAudio = a;
    a.addEventListener("play", () => setPlaying(true));
    a.addEventListener("pause", () => setPlaying(false));
    // if the visitor had music on before, resume on their first interaction
    const resume = () => {
      if (want.current && a.paused) a.play().catch(() => {});
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
    };
    window.addEventListener("pointerdown", resume);
    window.addEventListener("keydown", resume);
    return () => {
      window.removeEventListener("pointerdown", resume);
      window.removeEventListener("keydown", resume);
      a.pause();
    };
  }, []);

  useEffect(() => {
    const a = el.current;
    if (a) {
      a.volume = volume;
      a.muted = muted;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify({ volume, muted, want: want.current }));
    } catch {}
  }, [volume, muted, playing]);

  const start = useCallback(() => {
    const a = el.current;
    if (!a) return;
    want.current = true;
    setMuted(false);
    a.muted = false;
    a.volume = volume;
    a.play().catch(() => {});
  }, [volume]);

  const toggleMute = useCallback(() => {
    const a = el.current;
    if (!a) return;
    if (a.paused) {
      start();
      return;
    }
    setMuted((m) => !m);
  }, [start]);

  const setVolume = useCallback(
    (v: number) => {
      setVol(v);
      const a = el.current;
      if (a && a.paused && v > 0) {
        want.current = true;
        setMuted(false);
        a.muted = false;
        a.volume = v;
        a.play().catch(() => {});
      }
      if (v === 0) setMuted(true);
      else if (muted) setMuted(false);
    },
    [muted],
  );

  return <Ctx.Provider value={{ playing, muted, volume, start, toggleMute, setVolume }}>{children}</Ctx.Provider>;
}

export const useSound = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useSound outside AudioProvider");
  return c;
};

/* Header control: a speaker that mutes, and a compact slider that raises or lowers. */
export function SoundControl() {
  const { playing, muted, volume, toggleMute, setVolume } = useSound();
  const off = !playing || muted || volume === 0;
  const label = !playing ? "Play music" : muted ? "Unmute music" : "Mute music";
  return (
    <div className={`sound${off ? " is-off" : ""}`} data-playing={playing ? "1" : "0"}>
      <button type="button" className="sound-btn" onClick={toggleMute} aria-label={label} title={`${label}. Music: ${MUSIC_CREDIT.text}${MUSIC_CREDIT.licence ? ", " + MUSIC_CREDIT.licence : ""}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M4 9.5v5h3.6L12 18.5v-13L7.6 9.5H4Z" fill="currentColor" />
          {off ? (
            <path d="m15.5 9.5 5 5m0-5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          ) : (
            <>
              <path d="M15.2 9.3a3.8 3.8 0 0 1 0 5.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              {volume > 0.55 && <path d="M17.6 6.9a7.2 7.2 0 0 1 0 10.2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />}
            </>
          )}
        </svg>
        {playing && !muted && <span className="sound-bars" aria-hidden="true"><i /><i /><i /></span>}
      </button>
      <input
        className="sound-range"
        type="range"
        min={0}
        max={100}
        value={Math.round((muted ? 0 : volume) * 100)}
        onChange={(e) => setVolume(Number(e.target.value) / 100)}
        aria-label="Music volume"
      />
    </div>
  );
}
