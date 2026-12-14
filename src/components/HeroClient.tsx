"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MapPin, Pause, Play, SkipForward } from "lucide-react";
import { site } from "@/content/site";

/* ---------------------------------------------------------- live clock */
function offsetMinutes(timeZone: string, at: Date) {
  const local = new Date(at.toLocaleString("en-US", { timeZone }));
  const utc = new Date(at.toLocaleString("en-US", { timeZone: "UTC" }));
  return Math.round((local.getTime() - utc.getTime()) / 60000);
}

function relative(diff: number) {
  if (diff === 0) return "same time";
  const abs = Math.abs(diff);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  const span = `${h ? `${h}h` : ""}${h && m ? " " : ""}${m ? `${m}m` : ""}`;
  return `${span} ${diff > 0 ? "ahead" : "behind"}`;
}

function readClock() {
  const now = new Date();
  const time = now.toLocaleTimeString("en-US", { timeZone: site.timeZone, hour: "numeric", minute: "2-digit", second: "2-digit" });
  const diff = offsetMinutes(site.timeZone, now) - -now.getTimezoneOffset();
  return `${time}|${relative(diff)}`;
}

/* The snapshot is cached and only changes on the 1s tick, so getSnapshot returns
   the same value between ticks (React requires that; reading the time directly
   could differ across a second boundary and trigger the infinite-loop warning). */
let clockSnapshot: string | null = null;
const listeners = new Set<() => void>();
let clockTimer: ReturnType<typeof setInterval> | null = null;

function subscribeClock(cb: () => void) {
  listeners.add(cb);
  if (!clockTimer) {
    clockSnapshot = readClock();
    clockTimer = setInterval(() => {
      clockSnapshot = readClock();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(cb);
    if (!listeners.size && clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
  };
}
const getClockSnapshot = () => (clockSnapshot ??= readClock());
const getServerClockSnapshot = () => null;

export function LocalClock({ className = "justify-end" }: { className?: string }) {
  const snapshot = useSyncExternalStore(subscribeClock, getClockSnapshot, getServerClockSnapshot);
  const [time, rel] = snapshot ? snapshot.split("|") : ["--:--:--", ""];
  return (
    <p className={`flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground ${className}`} title={`My local time in ${site.location}`}>
      <MapPin size={15} />
      <span className="whitespace-nowrap font-semibold text-foreground tabular-nums">{time}</span>
      {rel && <span className="whitespace-nowrap">· {rel}</span>}
    </p>
  );
}

/* ---------------------------------------------------- avatar + click me */
/** Placeholder shown until the visitor clicks: a hooded figure peeking at the "click me!" note. */
function DummyAvatar() {
  return (
    <svg viewBox="0 0 100 100" className="size-full text-muted-foreground" aria-hidden="true">
      <rect width="100" height="100" fill="var(--muted)" />
      <path d="M27 60C23 30 37 17 50 17s27 13 23 43Z" fill="currentColor" opacity=".45" />
      <path d="M8 106c2-27 19-40 42-40s40 13 42 40Z" fill="currentColor" opacity=".45" />
      <circle cx="50" cy="45" r="15.5" fill="var(--background)" />
      <circle cx="55" cy="44" r="2" fill="currentColor" />
      <circle cx="63" cy="44" r="2" fill="currentColor" />
      <path d="M55 52q4 2.5 7.5 0" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M44 70v12M56 70v12" stroke="var(--background)" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

const WIGGLE: Keyframe[] = [
  { transform: "rotate(0)" }, { transform: "rotate(-8deg)" }, { transform: "rotate(7deg)" },
  { transform: "rotate(-4deg)" }, { transform: "rotate(0)" },
];

export function Avatar() {
  const [found, setFound] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const photo = site.avatar;

  const onClick = () => {
    if (photo) setFound(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.animate(WIGGLE, { duration: 600, easing: "ease-in-out" });
    }
  };

  const face = "absolute inset-0 transition-[transform,opacity] duration-300 ease-out";
  return (
    <div className="relative -mt-12 flex items-end gap-3 sm:-mt-14">
      <button
        type="button"
        onClick={onClick}
        aria-label={found ? "Say hi" : "Reveal photo"}
        className="relative size-24 shrink-0 cursor-pointer overflow-hidden rounded-full border-4 border-background bg-muted [perspective:500px] sm:size-[104px]"
      >
        <span ref={ref} className="relative block size-full">
          <span className={`${face} ${found ? "[transform:rotateY(90deg)] opacity-0" : ""}`}>
            <DummyAvatar />
          </span>
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.src}
              alt={found ? photo.alt : ""}
              className={`${face} size-full object-cover ${found ? "opacity-100 delay-200" : "[transform:rotateY(-90deg)] opacity-0"}`}
            />
          )}
        </span>
      </button>
      <span aria-live="polite" className="mb-3 flex items-center gap-1 text-muted-foreground">
        <svg aria-hidden="true" width="40" height="22" viewBox="0 0 40 22" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d="M38 17C30 6 18 3 6 9" />
          <path d="M10 4 5.5 9.5 12 12" />
        </svg>
        <span className="font-hand -rotate-6 whitespace-nowrap text-lg">{found ? "you found me :)" : "click me!"}</span>
      </span>
    </div>
  );
}

/* ------------------------------------------------------ rotating role */
/** Cycles through the roles under the name. With reduced motion it shows them all, still. */
export function RoleRotator({ roles, every = 2000 }: { roles: readonly string[]; every?: number }) {
  const [i, setI] = useState(0);
  const [still, setStill] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    mq.addEventListener("change", sync);
    queueMicrotask(sync);
    const id = setInterval(() => !mq.matches && setI((n) => (n + 1) % roles.length), every);
    return () => {
      clearInterval(id);
      mq.removeEventListener("change", sync);
    };
  }, [roles.length, every]);

  const cls = "text-lg font-medium tracking-wide text-muted-foreground";
  if (still) return <p className={cls}>{roles.join(" · ")}</p>;
  return (
    <p className={`${cls} h-7 overflow-hidden`}>
      <span className="sr-only">{roles.join(" and ")}</span>
      <span key={i} aria-hidden="true" className="animate-role-in inline-block">
        {roles[i]}
      </span>
    </p>
  );
}

/* --------------------------------------------------------- santa hat */
const subscribeNever = () => () => {};
export function SantaHat() {
  const december = useSyncExternalStore(subscribeNever, () => new Date().getMonth() === 11, () => false);
  if (!december) return null;
  return (
    <svg aria-hidden="true" width="38" height="31" viewBox="0 0 34 28" className="pointer-events-none absolute -top-5 -right-3.5 rotate-12">
      <path d="M4 22C6 10 14 3 24 5c3 .6 5 3 4 7l-3 8z" fill="#dc2626" />
      <rect x="1" y="19" width="26" height="7" rx="3.5" fill="#f8fafc" stroke="#d4d4d8" strokeWidth="0.8" />
      <circle cx="28" cy="13" r="3.6" fill="#f8fafc" stroke="#d4d4d8" strokeWidth="0.8" />
    </svg>
  );
}

/* ------------------------------------------------------- music player */
export function MusicPlayer() {
  const tracks = site.playlist;
  const audioRef = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const track = tracks[index];

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false); // e.g. the browser blocked playback or the file failed to load
      }
    } else {
      a.pause();
      setPlaying(false);
    }
  };
  const next = () => {
    if (tracks.length < 2) return;
    setIndex((i) => (i + 1) % tracks.length);
    setPlaying(false);
  };

  return (
    <div className="relative flex items-center gap-5 overflow-hidden rounded-2xl border bg-background/70 p-4 pr-5 backdrop-blur-sm">
      <div className="relative size-20 shrink-0">
        <div className={`vinyl size-20 rounded-full ${playing ? "animate-spin-slow" : ""}`} />
        <span className="absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full bg-black" />
        {/* tonearm */}
        <span
          aria-hidden="true"
          className={`absolute -top-1 left-14 h-1 w-10 origin-left rounded-full bg-neutral-500 transition-transform duration-500 ${
            playing ? "rotate-[28deg]" : "rotate-[8deg]"
          }`}
        >
          <span className="absolute -top-1 -left-1 size-3 rounded-full bg-emerald-500" />
          <span className="absolute -top-1.5 -right-2 size-4 rounded-full bg-neutral-400" />
        </span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className={`size-1.5 rounded-full ${playing ? "bg-emerald-500" : "bg-muted-foreground/60"}`} />
          {playing ? "Now playing" : "Favorite"}
        </p>
        <p className="truncate font-semibold">{track ? track.title : "Song title"}</p>
        <p className="truncate text-sm text-muted-foreground">{track ? track.artist : "Artist"}</p>
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={toggle}
          disabled={!track}
          aria-label={playing ? "Pause" : "Play"}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white shadow-md shadow-emerald-500/30 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" className="ml-0.5" />}
        </button>
        <button
          type="button"
          onClick={next}
          disabled={tracks.length < 2}
          aria-label="Next track"
          className="flex size-11 cursor-pointer items-center justify-center rounded-full border bg-background hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          <SkipForward size={16} fill="currentColor" />
        </button>
      </div>
      {track && (
        <audio
          ref={audioRef}
          key={track.src}
          src={track.src}
          preload="none"
          onEnded={() => (tracks.length > 1 ? next() : setPlaying(false))}
          autoPlay={false}
        />
      )}
    </div>
  );
}
