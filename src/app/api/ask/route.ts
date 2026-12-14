import { systemPrompt } from "@/lib/ask-context";
import { site } from "@/content/site";

export const maxDuration = 30;

/** Free models on OpenRouter, tried in order. Override with OPENROUTER_MODELS="a,b,c". */
const MODELS = (process.env.OPENROUTER_MODELS ?? "google/gemma-4-31b-it:free,nvidia/nemotron-3.5-lightning:free,openrouter/free")
  .split(",")
  .map((m) => m.trim())
  .filter(Boolean);

const BASE_URL = process.env.OPENROUTER_BASE_URL ?? "https://openrouter.ai/api/v1";

const MAX_QUESTION = 500; // characters per visitor message
const MAX_TURNS = 10; // messages of history sent to the model

type Msg = { role: "user" | "assistant"; content: string };

/* Best-effort rate limit: 8 questions a minute per IP, per server instance. */
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > 8;
}

function clean(input: unknown): Msg[] | null {
  if (!Array.isArray(input)) return null;
  const msgs = input
    .filter((m): m is Msg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, m.role === "user" ? MAX_QUESTION : 2_000) }))
    .filter((m) => m.content)
    .slice(-MAX_TURNS);
  return msgs.length && msgs[msgs.length - 1].role === "user" ? msgs : null;
}

export async function POST(req: Request) {
  const key = process.env.OPENROUTER_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  // Only answer requests coming from this site's own pages.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return Response.json({ error: "forbidden" }, { status: 403 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "anon";
  if (rateLimited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  const body = (await req.json().catch(() => null)) as { messages?: unknown } | null;
  const messages = clean(body?.messages);
  if (!messages) return Response.json({ error: "bad_request" }, { status: 400 });

  const upstream = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "HTTP-Referer": site.url ?? origin ?? "http://localhost:3000",
      "X-Title": `${site.name} portfolio`, // headers must be ASCII
    },
    body: JSON.stringify({
      models: MODELS,
      messages: [{ role: "system", content: systemPrompt() }, ...messages],
      stream: true,
      temperature: 0.4,
      max_tokens: 700,
    }),
    signal: req.signal,
  }).catch((err) => {
    console.error("[ask] request failed", err);
    return null;
  });

  if (!upstream?.ok || !upstream.body) {
    console.error("[ask] OpenRouter error", upstream?.status, await upstream?.text().catch(() => ""));
    return Response.json({ error: upstream?.status === 429 ? "busy" : "upstream" }, { status: 502 });
  }

  // OpenRouter streams Server-Sent Events; forward only the text deltas.
  const reader = upstream.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          let nl: number;
          while ((nl = buffer.indexOf("\n")) >= 0) {
            const line = buffer.slice(0, nl).trim();
            buffer = buffer.slice(nl + 1);
            if (!line.startsWith("data:")) continue; // comments / keep-alives
            const data = line.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }
            try {
              const json = JSON.parse(data);
              if (json.error) {
                controller.enqueue(encoder.encode("\n\n_(The model stopped early. Try asking again.)_"));
                continue;
              }
              const text = json.choices?.[0]?.delta?.content;
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              /* partial or non-JSON line */
            }
          }
        }
      } catch {
        /* client disconnected or upstream dropped */
      }
      controller.close();
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  });
}
