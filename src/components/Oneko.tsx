"use client";

import { useEffect } from "react";

const KEY = "oneko-off";
const EVENT = "oneko:toggle";

function start() {
  if (document.getElementById("oneko")) return;
  const s = document.createElement("script");
  s.src = "/oneko/oneko.js";
  s.dataset.cat = "/oneko/oneko.gif";
  s.dataset.persistPosition = "false";
  s.dataset.oneko = "";
  // On phones the top-left corner is the logo, so start bottom-right instead.
  if (window.innerWidth < 640) {
    s.dataset.startX = String(window.innerWidth - 32);
    s.dataset.startY = String(window.innerHeight - 32);
  }
  document.body.appendChild(s);
}

function stop() {
  document.getElementById("oneko")?.remove();
  document.querySelectorAll("script[data-oneko]").forEach((s) => s.remove());
}

export const toggleOneko = () => window.dispatchEvent(new Event(EVENT));

/** The little cat that chases your cursor (oneko.js, MIT). Toggle it from the nav. */
export function Oneko() {
  useEffect(() => {
    if (localStorage.getItem(KEY) !== "1") start();
    const onToggle = () => {
      const on = !!document.getElementById("oneko");
      if (on) {
        stop();
        localStorage.setItem(KEY, "1");
      } else {
        localStorage.removeItem(KEY);
        start();
      }
    };
    window.addEventListener(EVENT, onToggle);
    return () => window.removeEventListener(EVENT, onToggle);
  }, []);
  return null;
}
