"use client";

import { type FormEvent, useCallback, useEffect, useState } from "react";
import type { Upload } from "@/data/admin";
import { UploadForm } from "./UploadForm";
import { UploadList } from "./UploadList";

type View =
  | { kind: "loading" }
  | { kind: "setup" | "error"; message: string }
  | { kind: "signed-out" }
  | { kind: "ready"; uploads: Upload[]; link: string; pickupKey: string };

async function load(): Promise<View> {
  try {
    const res = await fetch("/api/uploads", { cache: "no-store" });
    const body = await res.json();
    if (res.ok) return { kind: "ready", ...body };
    if (res.status === 401) return { kind: "signed-out" };
    return {
      kind: res.status === 503 ? "setup" : "error",
      message: body.error,
    };
  } catch {
    return { kind: "error", message: "The page couldn't reach the site." };
  }
}

/** Everything on /admin: sign in, then upload and see what's waiting. */
export function UploadDesk() {
  const [view, setView] = useState<View>({ kind: "loading" });
  const refresh = useCallback(async () => setView(await load()), []);
  useEffect(() => {
    refresh();
  }, [refresh]);

  if (view.kind === "loading")
    return <output className="text-muted">Loading…</output>;
  if (view.kind === "signed-out") return <SignIn onDone={refresh} />;
  if (view.kind === "ready")
    return (
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <UploadForm onChange={refresh} />
        <UploadList
          uploads={view.uploads}
          link={view.link}
          pickupKey={view.pickupKey}
          onChange={refresh}
        />
      </div>
    );
  return (
    <div className="notice max-w-[60ch]" role="alert">
      <p className="font-semibold">
        {view.kind === "setup" ? "This page isn't set up yet" : "Can't load"}
      </p>
      <p className="mt-1">{view.message}</p>
      <button
        type="button"
        className="ap-btn ap-btn--secondary mt-4"
        onClick={refresh}
      >
        Try again
      </button>
    </div>
  );
}

function SignIn({ onDone }: { onDone: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const password = new FormData(e.currentTarget).get("password");
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/uploads/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) return await onDone();
      setError((await res.json()).error);
    } catch {
      setError("The page couldn't reach the site. Try again.");
    }
    setBusy(false);
  }

  return (
    <form className="grid max-w-[420px] gap-5" onSubmit={onSubmit}>
      {/* Gives password managers an account name to save the password under. */}
      <input
        type="text"
        name="username"
        autoComplete="username"
        value="admin"
        readOnly
        hidden
      />
      <div className="ap-field">
        <label className="ap-field__label" htmlFor="admin-password">
          Password
        </label>
        <input
          id="admin-password"
          name="password"
          type="password"
          className="ap-input"
          autoComplete="current-password"
          required
          aria-invalid={!!error}
          aria-describedby={error ? "admin-password-err" : undefined}
        />
        {error && (
          <span
            className="ap-field__error"
            id="admin-password-err"
            role="alert"
          >
            {error}
          </span>
        )}
      </div>
      <button className="ap-btn ap-btn--primary" type="submit" disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
