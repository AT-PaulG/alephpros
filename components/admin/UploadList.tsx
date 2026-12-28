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

/** What's waiting to be sorted, and a way to start the sorting by hand. */
export function UploadList({
  uploads,
  pickupKey,
  onChange,
}: {
  uploads: Upload[];
  pickupKey: string;
  onChange: () => Promise<void>;
}) {
  const [start, setStart] = useState<"" | "busy" | "started">("");
  const [error, setError] = useState("");

  async function sortNow() {
    setStart("busy");
    setError("");
    const res = await fetch("/api/uploads/start", { method: "POST" }).catch(
      () => null,
    );
    if (res?.ok) return setStart("started");
    const body = await res?.json().catch(() => null);
    setError(body?.error ?? "The page couldn't reach the site.");
    setStart("");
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
            onClick={sortNow}
            disabled={start !== ""}
          >
            {start === "busy" ? "Starting…" : "Sort these now"}
          </button>
          <p className="mt-3 text-[13px] text-muted" aria-live="polite">
            {start === "started"
              ? "Started. Claude will post in your project when they're live."
              : "Only needed if an upload was interrupted or sorting didn't start."}
          </p>
          {error && (
            <p className="ap-field__error mt-2" role="alert">
              {error} Try again, or ask Claude in your project to check uploads.
            </p>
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
