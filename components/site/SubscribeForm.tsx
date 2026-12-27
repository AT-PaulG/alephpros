"use client";

import { type FormEvent, useState } from "react";
import { Honeypot } from "@/components/ui/Honeypot";
import { cta, phoneCopy, subscribe } from "@/data/shared";
import { site } from "@/lib/site";

/** Newsletter sign-up in the footer. Posts to /api/subscribe. */
export function SubscribeForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setError("");
    if (!/^\S+@\S+\.\S+$/.test(String(data.email))) {
      setError(subscribe.invalid);
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setState("sent");
    } catch {
      setError(subscribe.failed);
      setState("idle");
    }
  }

  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2 lg:items-center lg:gap-8">
      <div>
        <h2 className="t-h3">{subscribe.title}</h2>
        <p className="t-small mt-1 text-muted">{subscribe.lead}</p>
      </div>
      {state === "sent" ? (
        <output className="block font-semibold">{subscribe.done}</output>
      ) : (
        <form onSubmit={onSubmit} noValidate>
          <div className="flex gap-3">
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              aria-label={subscribe.label}
              aria-invalid={!!error}
              aria-describedby={error ? "subscribe-err" : undefined}
              className="ap-input min-w-0 flex-1"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className="h-12 rounded-xs bg-yellow px-6 font-bold text-[15px] text-on-yellow hover:brightness-95"
            >
              {state === "sending" ? "Sending…" : cta.subscribe}
            </button>
          </div>
          <Honeypot />
          {error && (
            <p
              id="subscribe-err"
              role="alert"
              className="mt-2 font-semibold text-[13px] text-yellow"
            >
              {error}{" "}
              {error === subscribe.failed && (
                <a href={site.phone.sms} className="underline">
                  {phoneCopy.textUs}
                </a>
              )}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
