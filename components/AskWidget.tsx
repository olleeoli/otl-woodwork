"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { site } from "@/site.config";

type Status = "idle" | "sending" | "sent";

/** Floating "Ask a question" button and its pop-up form. Wording: site.config.ts. */
export default function AskWidget() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [badFields, setBadFields] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const buttonRef = useRef<HTMLButtonElement>(null);
  const firstFieldRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  function close() {
    setOpen(false);
    if (status === "sent") setStatus("idle");
    buttonRef.current?.focus();
  }

  useEffect(() => {
    if (open) firstFieldRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    setBadFields([]);

    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message,
          website: data.get("website"),
          path: window.location.pathname,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        setBadFields(body?.fields ?? []);
        throw new Error(body?.error || "");
      }
      setMessage("");
      setStatus("sent");
    } catch (err) {
      // fetch throws a TypeError when offline; its text isn't meant for people
      const text = err instanceof Error && !(err instanceof TypeError) ? err.message : "";
      setError(text || `Your question didn't go through. Please email me at ${site.email} instead.`);
      setStatus("idle");
    }
  }

  return (
    <div className="ask">
      {open && (
        <div
          id="ask-panel"
          className="ask-panel"
          role="dialog"
          aria-labelledby="ask-title"
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
        >
          <button type="button" className="ask-close" onClick={close} aria-label="Close">
            &times;
          </button>

          {status === "sent" ? (
            <div className="ask-done">
              <h2 id="ask-title" ref={doneRef} tabIndex={-1}>
                {site.ask.sentHeading}
              </h2>
              <p>{site.ask.sentBody}</p>
              <button type="button" className="btn btn-solid" onClick={close}>
                Close
              </button>
            </div>
          ) : (
            <>
              <h2 id="ask-title">{site.ask.heading}</h2>
              <p className="ask-sub">{site.ask.sub}</p>
              <form className="form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="ask-message">Your question</label>
                  <textarea
                    id="ask-message"
                    ref={firstFieldRef}
                    rows={4}
                    required
                    minLength={5}
                    maxLength={2000}
                    placeholder={site.ask.placeholder}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={badFields.includes("message")}
                  />
                </div>
                <div className="field">
                  <label htmlFor="ask-name">Name</label>
                  <input
                    id="ask-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    maxLength={80}
                    aria-invalid={badFields.includes("name")}
                  />
                </div>
                <div className="field">
                  <label htmlFor="ask-email">Email, so I can reply</label>
                  <input
                    id="ask-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={200}
                    aria-invalid={badFields.includes("email")}
                  />
                </div>
                {/* Spam trap: people never see this, bots fill it in */}
                <div className="ask-trap" aria-hidden="true">
                  <label htmlFor="ask-website">Leave this empty</label>
                  <input id="ask-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                {error && (
                  <p className="alert alert-error" role="alert">
                    {error}
                  </p>
                )}
                <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send question"}
                </button>
              </form>
            </>
          )}
        </div>
      )}

      <button
        ref={buttonRef}
        type="button"
        className="btn btn-solid ask-button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? "ask-panel" : undefined}
        aria-label={site.ask.button}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-8 8H4l2.2-3.1A8 8 0 1 1 21 12Z" />
        </svg>
        <span className="ask-button-label">{site.ask.button}</span>
      </button>
    </div>
  );
}
