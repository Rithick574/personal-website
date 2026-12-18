import { ImageResponse } from "next/og";
import { site } from "@/content/site";
import { OgFrame, ogColors, ogContentType, ogFonts, ogSize, publicImage } from "@/lib/og";

export const alt = `${site.name}, ${site.title}`;
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  const avatar = site.avatar ? await publicImage(site.avatar.src) : null;
  const host = site.url ? new URL(site.url).host : null;

  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: "Geist Mono", fontSize: 24, color: ogColors.muted }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: ogColors.green }} />
          {site.status} · {site.location}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 56, marginTop: "auto", marginBottom: "auto" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 84, fontWeight: 600, letterSpacing: -3, lineHeight: 1 }}>{site.name}</div>
            <div style={{ display: "flex", fontSize: 38, color: ogColors.muted, marginTop: 20 }}>{site.title}</div>
            <div style={{ display: "flex", fontSize: 28, color: ogColors.muted, marginTop: 28, lineHeight: 1.4, maxWidth: 720 }}>
              HIPAA-grade NestJS systems for healthcare and SaaS, shipped with AI-augmented workflows.
            </div>
          </div>
          {avatar && (
            <img
              src={avatar}
              width={240}
              height={240}
              alt=""
              style={{ borderRadius: 999, border: `2px solid ${ogColors.border}` }}
            />
          )}
        </div>

        {host && (
          <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 26, color: ogColors.fg }}>{host}</div>
        )}
      </OgFrame>
    ),
    { ...size, fonts: ogFonts },
  );
}
