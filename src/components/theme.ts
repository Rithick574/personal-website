/** Inline script for <head>: applies the saved/system theme before paint (no flash). */
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d)}catch(e){}})()`;

export function toggleTheme() {
  const dark = !document.documentElement.classList.contains("dark");
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {}
  playSwitchClick(dark);
}

/* ------------------------------------------------------------ switch click */

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

/**
 * A plastic wall-switch "click", synthesised with Web Audio (no audio file):
 * a sharp band-passed noise tick (the plastic snap) + a short low thock (the switch body) + a faint spring echo.
 * Day = switch flicked on (a touch brighter), night = flicked off (a touch duller). Only ever plays on a click.
 */
export function renderSwitchClick(c: BaseAudioContext, dark: boolean, at = 0) {
  if (!noise || noise.sampleRate !== c.sampleRate) {
    noise = c.createBuffer(1, Math.round(c.sampleRate * 0.05), c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t0 = c.currentTime + at;
  const tone = dark ? 0.82 : 1; // "off" sits slightly lower than "on"

  const snap = (start: number, level: number, freq: number, decay: number) => {
    const src = c.createBufferSource();
    src.buffer = noise;
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = freq * tone;
    bp.Q.value = 1.4;
    const hp = c.createBiquadFilter(); // keep the snap crisp, no rumble
    hp.type = "highpass";
    hp.frequency.value = 900;
    const g = c.createGain();
    g.gain.setValueAtTime(level, start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + decay);
    src.connect(bp).connect(hp).connect(g).connect(c.destination);
    src.start(start);
    src.stop(start + decay + 0.01);
  };

  // plastic snap + the faint spring/rocker settling a few ms later
  snap(t0, 0.55, 3200, 0.018);
  snap(t0 + 0.011, 0.12, 2400, 0.012);

  // body "thock": a quick low pitch drop
  const osc = c.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(260 * tone, t0);
  osc.frequency.exponentialRampToValueAtTime(90 * tone, t0 + 0.03);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.002);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
  osc.connect(g).connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + 0.06);
}

function playSwitchClick(dark: boolean) {
  try {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    if (ctx.state === "suspended") void ctx.resume();
    renderSwitchClick(ctx, dark);
  } catch {
    // Audio is a nice-to-have; never let it break the toggle.
  }
}
