"use client";

import { SquareTerminal } from "lucide-react";
import { openPalette } from "./CommandPalette";

export function PaletteButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openPalette} aria-label="Open command menu" className={className}>
      <SquareTerminal size={19} strokeWidth={1.7} />
    </button>
  );
}
