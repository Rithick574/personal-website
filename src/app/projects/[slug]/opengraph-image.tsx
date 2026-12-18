import { ImageResponse } from "next/og";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { OgByline, OgFrame, ogColors, ogContentType, ogFonts, ogSize, publicImage } from "@/lib/og";

export const alt = `A project by ${site.name}`;
export const size = ogSize;
export const contentType = ogContentType;

export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, s.lastIndexOf(" ", n))}…` : s);

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project: ${slug}`);

  const [shot, avatar] = await Promise.all([
    p.image ? publicImage(p.image) : null,
    site.avatar ? publicImage(site.avatar.src) : null,
  ]);

  return new ImageResponse(
    (
      <OgFrame>
        <div style={{ display: "flex", flex: 1, gap: 48, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontFamily: "Geist Mono", fontSize: 22, color: ogColors.muted }}>
              {p.kind} · {p.status.label}
            </div>
            <div style={{ display: "flex", fontSize: 64, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05, marginTop: 16 }}>
              {p.name}
            </div>
            <div style={{ display: "flex", fontSize: 26, color: ogColors.muted, lineHeight: 1.4, marginTop: 24 }}>
              {clip(p.summary, 150)}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 28 }}>
              {p.stack.slice(0, 4).map((t) => (
                <div
                  key={t}
                  style={{
                    display: "flex",
                    fontSize: 20,
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: `1px solid ${ogColors.border}`,
                    color: ogColors.fg,
                  }}
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          {shot && (
            <img
              src={shot}
              width={480}
              height={300}
              alt=""
              style={{ objectFit: "cover", borderRadius: 16, border: `1px solid ${ogColors.border}` }}
            />
          )}
        </div>
        {avatar && <OgByline avatar={avatar} />}
      </OgFrame>
    ),
    { ...size, fonts: ogFonts },
  );
}
