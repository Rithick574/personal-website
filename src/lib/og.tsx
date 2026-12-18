/**
 * Shared bits for the generated link-preview images (app/opengraph-image.tsx and
 * app/projects/[slug]/opengraph-image.tsx). Rendered at build time by next/og (Satori):
 * only flexbox and inline styles, and every element with several children needs display:flex.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/fonts");
const [semiBold, mono] = await Promise.all([
  readFile(join(fontDir, "Geist-SemiBold.ttf")),
  readFile(join(fontDir, "GeistMono-Regular.ttf")),
]);

/** Fonts for ImageResponse. Regular Geist is bundled with next/og; these add the heading and mono weights. */
export const ogFonts = [
  { name: "Geist", data: semiBold, weight: 600 as const, style: "normal" as const },
  { name: "Geist Mono", data: mono, weight: 400 as const, style: "normal" as const },
];

/** A file in public/ as a data URL, for <img src> inside an ImageResponse. */
export async function publicImage(path: string) {
  const data = await readFile(join(process.cwd(), "public", path));
  const type = path.endsWith(".png") ? "image/png" : "image/jpeg";
  return `data:${type};base64,${data.toString("base64")}`;
}

export const ogColors = {
  bg: "#0a0a0a",
  fg: "#fafafa",
  muted: "#a1a1aa",
  border: "rgba(255,255,255,0.12)",
  green: "#22c55e",
};

/** The site's dark background: near-black with the faint 40px grid. */
export function OgFrame({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: "64px 72px",
        background: ogColors.bg,
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        color: ogColors.fg,
        fontFamily: "Geist",
      }}
    >
      {children}
    </div>
  );
}

/** Bottom line: who and where. */
export function OgByline({ avatar }: { avatar: string }) {
  const host = site.url ? new URL(site.url).host : null;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: "auto" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={avatar} width={48} height={48} alt="" style={{ borderRadius: 999, border: `1px solid ${ogColors.border}` }} />
      <div style={{ display: "flex", fontSize: 24, fontWeight: 600 }}>{site.name}</div>
      {host && (
        <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: ogColors.muted, marginLeft: "auto" }}>
          {host}
        </div>
      )}
    </div>
  );
}
