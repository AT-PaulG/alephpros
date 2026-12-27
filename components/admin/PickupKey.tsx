"use client";

import { useState } from "react";
import { PICKUP_HEADER } from "@/data/admin";

/** One-time setup that lets Claude collect new uploads by itself. */
export function PickupKey({ value }: { value: string }) {
  const [copied, setCopied] = useState<"yes" | "no" | "">("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <details className="mt-10 border-concrete border-t pt-5">
      <summary className="cursor-pointer font-semibold">
        Automatic pickup (set up once)
      </summary>
      <p className="mt-3 text-[14px] text-muted">
        Save this key as a network secret in your Claude project&apos;s cloud
        environment. Claude can then collect new uploads, and delete each file
        once it&apos;s on Projects.
      </p>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[14px]">
        <dt className="text-muted">Host</dt>
        <dd>www.alephpros.com</dd>
        <dt className="text-muted">Header</dt>
        <dd>{PICKUP_HEADER}</dd>
      </dl>
      <button
        type="button"
        className="ap-btn ap-btn--secondary mt-4"
        onClick={copy}
      >
        {copied === "yes" ? "Key copied" : "Copy key"}
      </button>
      <p className="mt-3 text-[13px] text-muted" aria-live="polite">
        {copied === "yes"
          ? "Paste it as the secret's value. Don't paste it into a chat."
          : "It works for a year. Changing the /admin password stops it."}
      </p>
      {copied === "no" && (
        <textarea
          className="ap-input mt-3"
          readOnly
          value={value}
          aria-label="Pickup key"
          onFocus={(e) => e.target.select()}
        />
      )}
    </details>
  );
}
