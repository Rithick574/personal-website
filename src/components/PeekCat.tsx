"use client";

import { useEffect, useRef } from "react";

/** A cat peeking over the footer line. Its eyes follow the pointer. */
export function PeekCat() {
  const svg = useRef<SVGSVGElement>(null);
  const pupils = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = svg.current?.getBoundingClientRect();
        if (!box || !pupils.current) return;
        const dx = e.clientX - (box.left + box.width / 2);
        const dy = e.clientY - (box.top + box.height * 0.6);
        const d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 200) * 3.2;
        pupils.current.style.transform = `translate(${((dx / d) * k).toFixed(2)}px, ${((dy / d) * k).toFixed(2)}px)`;
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svg}
      aria-hidden="true"
      viewBox="0 0 80 58"
      className="peek-cat pointer-events-none absolute right-6 bottom-full h-[52px] w-auto translate-y-px text-zinc-200 sm:h-16 dark:text-zinc-200"
    >
      <path
        d="M4 58V9c0-4 3-6 6-3l15 13h30l15-13c3-3 6-1 6 3v49Z"
        fill="currentColor"
        className="stroke-zinc-300 dark:stroke-transparent"
        strokeWidth="1"
      />
      <g>
        <circle cx="28" cy="40" r="8.5" fill="#8ea98a" />
        <circle cx="52" cy="40" r="8.5" fill="#8ea98a" />
        <g ref={pupils} className="transition-transform duration-75">
          <circle cx="28" cy="40" r="6.2" fill="#1c1c1c" />
          <circle cx="52" cy="40" r="6.2" fill="#1c1c1c" />
          <circle cx="30" cy="37.6" r="1.4" fill="#fff" opacity=".8" />
          <circle cx="54" cy="37.6" r="1.4" fill="#fff" opacity=".8" />
        </g>
        <g className="peek-cat-lids" fill="currentColor">
          <rect x="18" y="30" width="20" height="20" />
          <rect x="42" y="30" width="20" height="20" />
        </g>
      </g>
      <path d="M37.5 54.5h5L40 57.5Z" fill="#1c1c1c" />
    </svg>
  );
}
