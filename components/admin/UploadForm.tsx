"use client";

import { uploadPresigned } from "@vercel/blob/client";
import { type ChangeEvent, useEffect, useRef, useState } from "react";
import { INBOX, MAX_FILE_BYTES } from "@/data/admin";
import { serviceAreas } from "@/lib/site";
import { fileCount, fileSize } from "./format";

const AT_ONCE = 3;
/** Bigger files go up in parts, so a dropped connection only repeats one part. */
const IN_PARTS_FROM = 20 * 1024 ** 2;

/** Some browsers leave the type empty for these. */
const TYPES: Record<string, string> = {
  heic: "image/heic",
  heif: "image/heif",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  dng: "image/x-adobe-dng",
  mov: "video/quicktime",
  mp4: "video/mp4",
  m4v: "video/x-m4v",
};
const typeOf = (file: File) =>
  file.type || TYPES[file.name.split(".").pop()?.toLowerCase() ?? ""] || "";
const usable = (file: File) =>
  /^(image|video)\//.test(typeOf(file)) && file.size <= MAX_FILE_BYTES;

function newBatch() {
  const stamp = new Date().toISOString().slice(0, 16).replace(/[T:]/g, "-");
  const random = Array.from(
    crypto.getRandomValues(new Uint8Array(6)),
    (n) => "abcdefghijklmnopqrstuvwxyz234567"[n % 32],
  ).join("");
  // 2026-12-27-05-54 → 2026-12-27-0554
  return `${stamp.slice(0, 13)}${stamp.slice(14)}-${random}`;
}

/** Keeps the end of long names, where the extension is. */
const cleanName = (name: string) =>
  name.replace(/[^A-Za-z0-9._-]+/g, "_").slice(-80) || "file";

type Item = { file: File; path: string; sent: number; done: boolean };

type State =
  | { kind: "choosing" }
  | { kind: "sending" }
  | { kind: "done"; count: number; started: boolean }
  | { kind: "failed"; message: string };

/** Pick many photos and videos at once and send them, with optional notes about the job. */
export function UploadForm({ onChange }: { onChange: () => Promise<void> }) {
  const [batch, setBatch] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [job, setJob] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState<State>({ kind: "choosing" });
  const picker = useRef<HTMLInputElement>(null);
  const sending = state.kind === "sending";

  // Leaving the page stops the upload, so ask first; and keep the phone's screen on.
  useEffect(() => {
    if (!sending) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    let lock: WakeLockSentinel | undefined;
    let over = false;
    const keepAwake = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const got = await navigator.wakeLock?.request("screen");
        if (over) got?.release();
        else lock = got;
      } catch {
        // Not allowed (low battery, for example). The upload still works.
      }
    };
    keepAwake();
    window.addEventListener("beforeunload", warn);
    document.addEventListener("visibilitychange", keepAwake);
    return () => {
      over = true;
      lock?.release();
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("visibilitychange", keepAwake);
    };
  }, [sending]);

  function onPick(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (!files.length) return;
    const id = newBatch();
    setBatch(id);
    setItems(
      files.filter(usable).map((file, i) => ({
        file,
        path: `${INBOX}${id}/${String(i + 1).padStart(3, "0")}-${cleanName(file.name)}`,
        sent: 0,
        done: false,
      })),
    );
    setSkipped(files.filter((f) => !usable(f)).map((f) => f.name));
    setState({ kind: "choosing" });
  }

  const update = (path: string, change: Partial<Item>) =>
    setItems((all) =>
      all.map((it) => (it.path === path ? { ...it, ...change } : it)),
    );

  async function send() {
    setState({ kind: "sending" });
    const queue = items.filter((it) => !it.done);
    let failures = 0;
    try {
      const res = await fetch("/api/uploads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batch, job, city }),
      });
      if (!res.ok) throw new Error((await res.json()).error);
    } catch (err) {
      setState({
        kind: "failed",
        message:
          err instanceof Error ? err.message : "The upload couldn't start.",
      });
      return;
    }

    const worker = async (list: Item[]) => {
      for (let it = list.shift(); it; it = list.shift()) {
        const { file, path } = it;
        try {
          await uploadPresigned(path, file, {
            access: "private",
            handleUploadUrl: "/api/uploads/token",
            contentType: typeOf(file),
            multipart: file.size > IN_PARTS_FROM,
            onUploadProgress: ({ loaded }) => update(path, { sent: loaded }),
          });
          update(path, { sent: file.size, done: true });
        } catch (err) {
          console.error(path, err);
          failures++;
          update(path, { sent: 0 });
        }
      }
    };
    // Big videos one at a time: several together can run a phone's browser out of memory.
    const big = queue.filter((it) => it.file.size > IN_PARTS_FROM);
    const small = queue.filter((it) => it.file.size <= IN_PARTS_FROM);
    await Promise.all(Array.from({ length: AT_ONCE }, () => worker(small)));
    await worker(big);

    // Also after a partial upload: what arrived can be sorted while the rest is tried again.
    const answer =
      failures < queue.length &&
      (await fetch("/api/uploads/start", { method: "POST" }).catch(() => null));
    if (failures) {
      setState({
        kind: "failed",
        message: `${fileCount(failures)} didn't go through. The rest are uploaded.`,
      });
    } else {
      setState({
        kind: "done",
        count: items.length,
        started: !!answer && answer.ok,
      });
      setItems([]);
      setSkipped([]);
      setJob("");
      setCity("");
    }
    await onChange();
  }

  const total = items.reduce((n, it) => n + it.file.size, 0);
  const sent = items.reduce((n, it) => n + Math.min(it.sent, it.file.size), 0);
  const done = items.filter((it) => it.done).length;
  const percent = total ? Math.floor((sent / total) * 100) : 0;

  return (
    <section aria-labelledby="upload-title">
      <h2 id="upload-title" className="t-h3">
        Add photos and videos
      </h2>

      <input
        ref={picker}
        type="file"
        multiple
        accept="image/*,video/*"
        aria-label="Photos and videos"
        className="sr-only"
        tabIndex={-1}
        onChange={onPick}
      />
      <button
        type="button"
        className={`ap-btn mt-5 w-full ${items.length ? "ap-btn--secondary" : "ap-btn--primary"}`}
        onClick={() => picker.current?.click()}
        disabled={sending}
      >
        {items.length ? "Choose different files" : "Choose photos and videos"}
      </button>
      <p className="mt-3 text-[13px] text-muted">
        Pick as many as you like, up to 2 GB each. A phone can take a minute to
        get a large selection ready.
      </p>

      {state.kind === "done" && (
        <output className="notice notice--ok mt-6 block font-semibold">
          {fileCount(state.count)} uploaded.{" "}
          {state.started
            ? "Claude is sorting them now, and will post in your project when they're live."
            : "Sorting didn't start by itself. Press “Sort these now”."}
        </output>
      )}
      {skipped.length > 0 && (
        <p className="notice mt-6">
          Left out, because they aren't photos or videos or are over 2 GB:{" "}
          {skipped.join(", ")}
        </p>
      )}

      {items.length > 0 && (
        <div className="mt-6 grid gap-5">
          <p className="font-semibold">
            {fileCount(items.length)} chosen, {fileSize(total)}
          </p>
          <div className="ap-field">
            <label className="ap-field__label" htmlFor="up-job">
              What are these? (optional)
            </label>
            <textarea
              id="up-job"
              className="ap-input"
              style={{ minHeight: 88 }}
              value={job}
              maxLength={1000}
              disabled={sending}
              onChange={(e) => setJob(e.target.value)}
              placeholder="Kitchen remodel, cabinets and tile by our crew"
            />
          </div>
          <div className="ap-field">
            <label className="ap-field__label" htmlFor="up-city">
              City (optional)
            </label>
            <select
              id="up-city"
              className="ap-input"
              value={city}
              disabled={sending}
              onChange={(e) => setCity(e.target.value)}
            >
              <option value="">Not sure, or several cities</option>
              {serviceAreas.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          {sending ? (
            <div>
              <progress
                className="ap-progress"
                max={100}
                value={percent}
                aria-label="Upload progress"
              />
              <p className="mt-2 text-[14px]">
                {done} of {items.length} uploaded, {percent}%. Keep this page
                open until it finishes.
              </p>
            </div>
          ) : (
            <>
              {state.kind === "failed" && (
                <p className="ap-field__error" role="alert">
                  {state.message}
                </p>
              )}
              <button
                type="button"
                className="ap-btn ap-btn--primary"
                onClick={send}
              >
                {state.kind === "failed"
                  ? "Try again"
                  : `Upload ${fileCount(items.length)}`}
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}
