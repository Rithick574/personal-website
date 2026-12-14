"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

/* Deterministic "random" so server and client render the same stars. */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
const r = rng(574);
const STARS = Array.from({ length: 70 }, () => ({
  x: +(r() * 672).toFixed(1),
  y: +(r() * 112).toFixed(1),
  s: +(0.35 + r() * 0.95).toFixed(2),
  d: +(r() * 4).toFixed(2),
}));
const FIREFLIES = Array.from({ length: 9 }, () => ({
  x: +(20 + r() * 150).toFixed(1),
  y: +(95 + r() * 40).toFixed(1),
  d: +(r() * 5).toFixed(2),
}));

/** A coconut palm silhouette: tapered, curved trunk plus drooping fronds. */
function Palm({ x, y, h, lean }: { x: number; y: number; h: number; lean: number }) {
  const cx = x + lean;
  const cy = y - h;
  const mx = x + lean * 0.25;
  const my = y - h * 0.5;
  const trunk = `M${x - 3.2} ${y} Q${mx - 2.4} ${my} ${cx - 1.3} ${cy} L${cx + 1.3} ${cy} Q${mx + 2.4} ${my} ${x + 3.2} ${y}Z`;
  const L = h * 0.48;
  const fronds = [-172, -150, -122, -95, -62, -32, -8, 165, 18].map((deg) => {
    const a = (deg * Math.PI) / 180;
    const tx = cx + L * Math.cos(a);
    const ty = cy + L * Math.sin(a) + L * 0.42;
    const kx = cx + L * 0.55 * Math.cos(a);
    const ky = cy + L * 0.55 * Math.sin(a) - L * 0.18;
    const len = Math.hypot(tx - cx, ty - cy) || 1;
    const px = (-(ty - cy) / len) * L * 0.11;
    const py = ((tx - cx) / len) * L * 0.11;
    return `M${cx} ${cy}Q${(kx + px).toFixed(1)} ${(ky + py).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}Q${(kx - px).toFixed(1)} ${(ky - py).toFixed(1)} ${cx} ${cy}Z`;
  });
  return (
    <g fill="#02040b">
      <path d={trunk} />
      {fronds.map((d, i) => (
        <path key={i} d={d} />
      ))}
      <circle cx={cx - 2} cy={cy + 3} r="2" />
      <circle cx={cx + 2.2} cy={cy + 3.4} r="2" />
    </g>
  );
}

/** Original cover art: a Kerala backwaters night — palms, a houseboat, the moon on the water, and someone coding on the bank. */
export function CoverArt() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="cover-scene relative size-full" data-paused={paused}>
      <svg viewBox="0 0 672 176" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label="Illustration: a quiet night on the Kerala backwaters">
        <defs>
          <linearGradient id="cv-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#060a1d" />
            <stop offset=".6" stopColor="#151b45" />
            <stop offset="1" stopColor="#2e2b5f" />
          </linearGradient>
          <linearGradient id="cv-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1a1f4d" />
            <stop offset="1" stopColor="#060918" />
          </linearGradient>
          <radialGradient id="cv-moonglow">
            <stop offset="0" stopColor="#f6efcf" stopOpacity=".35" />
            <stop offset="1" stopColor="#f6efcf" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cv-screen">
            <stop offset="0" stopColor="#8cc8ff" stopOpacity=".55" />
            <stop offset="1" stopColor="#8cc8ff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cv-lamp">
            <stop offset="0" stopColor="#ffb45e" stopOpacity=".5" />
            <stop offset="1" stopColor="#ffb45e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cv-trail" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity=".95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="cv-crescent">
            <circle cx="470" cy="38" r="15" fill="#fff" />
            <circle cx="477" cy="33" r="13" fill="#000" />
          </mask>
        </defs>

        {/* sky */}
        <rect width="672" height="176" fill="url(#cv-sky)" />
        {STARS.map((s, i) => (
          <circle key={i} className="tw" cx={s.x} cy={s.y} r={s.s} fill="#fff" style={{ animationDelay: `${s.d}s` }} />
        ))}
        <g className="shoot">
          <line x1="250" y1="22" x2="290" y2="8" stroke="url(#cv-trail)" strokeWidth="1.2" strokeLinecap="round" />
        </g>

        {/* moon */}
        <circle cx="470" cy="38" r="48" fill="url(#cv-moonglow)" />
        <rect x="444" y="12" width="52" height="52" fill="#f6efcf" mask="url(#cv-crescent)" />

        {/* hills */}
        <path d="M0 122C50 108 92 114 140 118S236 104 290 112 392 120 450 108 560 110 610 116 660 112 672 112V130H0Z" fill="#131842" />
        <path d="M0 127C70 120 130 126 200 124S330 118 400 123 540 120 672 125V130H0Z" fill="#0c1031" />

        {/* water */}
        <rect y="129" width="672" height="47" fill="url(#cv-water)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            className="shim"
            x={470 - (22 - i * 2.6)}
            y={134 + i * 5.6}
            width={(22 - i * 2.6) * 2}
            height="1.4"
            rx=".7"
            fill="#f6efcf"
            style={{ animationDelay: `${i * 0.35}s` }}
          />
        ))}
        <g stroke="#2b3274" strokeWidth=".8" opacity=".55" strokeLinecap="round">
          <path d="M190 140h40M530 146h30M230 162h50M400 168h36M560 158h24" />
        </g>

        {/* houseboat */}
        <g className="bob">
          <circle cx="312" cy="134" r="36" fill="url(#cv-lamp)" className="glow" />
          <path d="M272 140C272 121 288 115 312 115S352 121 352 140Z" fill="#05071a" />
          <path d="M276 124c10-5 22-7 36-7s26 2 36 7" stroke="#1d2150" strokeWidth=".8" fill="none" />
          {[284, 298, 312, 326].map((x) => (
            <rect key={x} className="flk" x={x} y="128" width="8" height="7" rx="1" fill="#ffb45e" style={{ animationDelay: `${(x % 7) * 0.4}s` }} />
          ))}
          <path d="M246 134C251 147 268 150 284 150H340C356 150 368 146 376 132 365 139 352 140 340 140H284C270 140 257 139 246 134Z" fill="#03050f" />
          <path d="M376 132l7-9" stroke="#03050f" strokeWidth="2" strokeLinecap="round" />
          <g fill="#ffb45e" opacity=".22">
            <rect x="284" y="153" width="8" height="1.5" rx=".7" />
            <rect x="300" y="156" width="7" height="1.3" rx=".6" />
            <rect x="318" y="153" width="9" height="1.5" rx=".7" />
          </g>
        </g>

        {/* banks */}
        <path d="M0 133C40 129 90 137 120 141 142 143 160 147 182 156V176H0Z" fill="#02040b" />
        <path d="M498 176C536 155 588 143 672 140V176Z" fill="#02040b" />

        {/* palms */}
        <Palm x={26} y={134} h={92} lean={14} />
        <Palm x={70} y={137} h={72} lean={-10} />
        <Palm x={636} y={142} h={96} lean={-18} />
        <Palm x={600} y={147} h={62} lean={8} />

        {/* someone coding on the bank */}
        <circle cx="140" cy="138" r="18" fill="url(#cv-screen)" className="glow" />
        <g fill="#02040b">
          <circle cx="129" cy="129.5" r="3.4" />
          <path d="M124.5 142c-.5-6 1-9.5 4.5-9.5s5 3 5.2 9.5Z" />
          <path d="M126 140.5l13 .6.4 2.4-13.6-.4Z" />
        </g>
        <path d="M135.5 140.6l2.6-5.6h6.6l-2.6 5.6Z" fill="#9fd2ff" />

        {/* fireflies */}
        {FIREFLIES.map((f, i) => (
          <circle key={i} className="fly" cx={f.x} cy={f.y} r="1.1" fill="#ffd77a" style={{ animationDelay: `${f.d}s` }} />
        ))}
      </svg>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play cover animation" : "Pause cover animation"}
        className="absolute right-3 bottom-3 flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm hover:bg-black/80"
      >
        {paused ? <Play size={15} className="fill-current" /> : <Pause size={15} className="fill-current" />}
      </button>
    </div>
  );
}
