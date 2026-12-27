"use client";

import { useState } from "react";
import type { Upload } from "@/data/admin";
import { fileCount, fileSize } from "./format";
import { PickupKey } from "./PickupKey";

/** 2026-12-27-0554-… (UTC) in the reader's own time. */
const when = (batch: string) =>
  new Date(
    `${batch.slice(0, 10)}T${batch.slice(11, 13)}:${batch.slice(13, 15)}Z`,
  ).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });

/** What's waiting to be sorted, and the ways to hand it to Claude. */
export function UploadList({
  uploads,
  link,
  pickupKey,
  onChange,
}: {
  uploads: Upload[];
  link: string;
  pickupKey: string;
  onChange: () => Promise<void>;
}) {
  const [copied, setCopied] = useState<"yes" | "no" | "">("");
  const message = `I uploaded job photos. Please sort them and add them to Projects: ${link}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  }

  return (
    <section aria-labelledby="waiting-title">
      <h2 id="waiting-title" className="t-h3">
        Waiting to be sorted
      </h2>
      <p className="mt-3 text-[14px] text-muted">
        Files disappear from this list once they&apos;re live on Projects.
        Anything that needs your answer stays here.
      </p>
      {uploads.length === 0 ? (
        <p className="mt-5 text-muted">Nothing here yet.</p>
      ) : (
        <>
          <button
            type="button"
            className="ap-btn ap-btn--secondary mt-5 w-full"
            onClick={copy}
          >
            {copied === "yes" ? "Copied" : "Copy message for Claude"}
          </button>
          <p className="mt-3 text-[13px] text-muted" aria-live="polite">
            {copied === "yes"
              ? "Now paste it into your Claude project chat."
              : "Only needed if automatic pickup isn't set up. Its link opens these files for 7 days."}
          </p>
          {copied === "no" && (
            <textarea
              className="ap-input mt-3"
              readOnly
              value={message}
              aria-label="Message for Claude"
              onFocus={(e) => e.target.select()}
            />
          )}
          <ul className="mt-6 border-ink border-t-2">
            {uploads.map((u) => (
              <Row key={u.batch} upload={u} onChange={onChange} />
            ))}
          </ul>
        </>
      )}
      <PickupKey value={pickupKey} />
    </section>
  );
}

function Row({
  upload,
  onChange,
}: {
  upload: Upload;
  onChange: () => Promise<void>;
}) {
  const [step, setStep] = useState<"" | "ask" | "busy" | "failed">("");
  const { batch, details, files } = upload;
  const size = files.reduce((n, f) => n + f.size, 0);

  async function remove() {
    setStep("busy");
    const res = await fetch(`/api/uploads?batch=${batch}`, {
      method: "DELETE",
    }).catch(() => null);
    if (res?.ok) await onChange();
    else setStep("failed");
  }

  return (
    <li className="border-concrete border-b py-4">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-semibold">
            {fileCount(files.length)}, {fileSize(size)}
          </p>
          <p className="text-[13px] text-muted">
            {[when(batch), details?.city].filter(Boolean).join(" · ")}
          </p>
          {details?.job && (
            <p className="mt-1 break-words text-[14px]">{details.job}</p>
          )}
        </div>
        {step !== "ask" && (
          <button
            type="button"
            className="ap-chip"
            onClick={() => setStep("ask")}
            disabled={step === "busy"}
          >
            {step === "busy" ? "Deleting…" : "Delete"}
          </button>
        )}
      </div>
      {step === "ask" && (
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <span className="text-[14px]">
            Delete {fileCount(files.length)} for good?
          </span>
          <button type="button" className="ap-chip" onClick={remove}>
            Yes, delete
          </button>
          <button type="button" className="ap-chip" onClick={() => setStep("")}>
            Keep
          </button>
        </div>
      )}
      {step === "failed" && (
        <p className="ap-field__error mt-2" role="alert">
          That didn't work. Try again.
        </p>
      )}
    </li>
  );
}
