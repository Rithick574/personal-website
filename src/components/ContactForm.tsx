"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";

const field =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/20";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [mailto, setMailto] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Portfolio message from ${name}`;

    setState("sending");
    try {
      if (site.web3formsKey) {
        // Web3Forms, if an access key is configured.
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: site.web3formsKey, name, email, message, subject }),
        });
        if (!res.ok) throw new Error(String(res.status));
      } else if (site.email) {
        // Otherwise FormSubmit (no account): it emails the message straight to site.email.
        const res = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message, _subject: subject, _replyto: email, _template: "table", _captcha: "false" }),
        });
        const json = (await res.json().catch(() => ({}))) as { success?: string | boolean };
        if (!res.ok || String(json.success) !== "true") throw new Error("not delivered");
      } else {
        throw new Error("no destination");
      }
      form.reset();
      setState("sent");
    } catch {
      setState("error");
      // Last resort: let the visitor send it from their own mail app.
      if (site.email) setMailto(`mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`);
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3 rounded-2xl border bg-background p-5">
      <div className="mb-1">
        <h3 className="text-lg font-semibold">Send a Message</h3>
        <p className="mt-2 text-sm text-muted-foreground">Share a little about what you have in mind.</p>
        {site.email && (
          <p className="mt-1 text-xs text-muted-foreground">
            Sends to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-foreground underline-offset-4 hover:underline">
              {site.email}
            </a>
          </p>
        )}
      </div>
      <label className="sr-only" htmlFor="cf-name">Full name</label>
      <input id="cf-name" name="name" required placeholder="Full Name" autoComplete="name" className={field} />
      <label className="sr-only" htmlFor="cf-email">Email address</label>
      <input id="cf-email" name="email" type="email" required placeholder="Email Address" autoComplete="email" className={field} />
      <label className="sr-only" htmlFor="cf-message">Message</label>
      <textarea id="cf-message" name="message" required rows={5} placeholder="Your Message" className={`${field} resize-y`} />
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-1 inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-lg border bg-background text-sm font-medium hover:bg-muted disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send Message"}
        <ArrowRight size={15} />
      </button>
      <p aria-live="polite" className="text-center text-xs text-muted-foreground">
        {state === "sent" && "Thanks — your message is on its way."}
        {state === "error" && (
          <>
            Couldn&apos;t send that.{" "}
            {mailto ? (
              <a href={mailto} className="font-medium text-foreground underline underline-offset-4">
                Open it in your mail app instead
              </a>
            ) : (
              "Please reach me on LinkedIn."
            )}
          </>
        )}
      </p>
    </form>
  );
}
