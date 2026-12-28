"use client";

import { useState, type FormEvent } from "react";
import type { CONTACT } from "@/lib/content/contact";

type Status = "idle" | "sending" | "sent" | "invalid" | "failed";

/**
 * The contact form. It posts JSON to `/api/contact.php`, which sends the enquiry through
 * Resend; see that file for where the key and the recipients come from.
 *
 * THE COPY AND THE TOPICS ARRIVE AS PROPS from the server page. Importing them here would
 * pull `products.ts` into the browser bundle, which the floor goes out of its way to avoid.
 *
 * ONE LIVE REGION for every outcome, present from the first render, so a screen reader
 * announces "sent" or "failed" when it changes. A failure always names the sales address,
 * so the enquiry still has somewhere to go.
 *
 * The browser's own validation checks the required fields before anything is sent; the
 * endpoint checks them again. `website` is the honeypot.
 */
export function ContactForm({
  copy,
  topics,
  fallbackEmail,
}: {
  copy: (typeof CONTACT)["form"];
  topics: string[];
  fallbackEmail: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
      } else {
        setStatus(response.status === 422 ? "invalid" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form className="cform" onSubmit={submit}>
      <div className="cform-row">
        <label className="cform-field">
          <span className="cform-label">{copy.name}</span>
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label className="cform-field">
          <span className="cform-label">{copy.email}</span>
          <input name="email" type="email" required maxLength={200} autoComplete="email" />
        </label>
      </div>

      <div className="cform-row">
        <label className="cform-field">
          <span className="cform-label">{copy.company}</span>
          <input name="company" maxLength={160} autoComplete="organization" />
        </label>
        <label className="cform-field">
          <span className="cform-label">{copy.topic}</span>
          <select name="topic" defaultValue="">
            <option value="">{copy.topicPlaceholder}</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="cform-field">
        <span className="cform-label">{copy.message}</span>
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} />
      </label>

      <div aria-hidden="true" className="cform-trap">
        <label>
          {copy.trap}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="cform-foot">
        <button
          type="submit"
          className="cta-btn cta-btn-solid"
          disabled={status === "sending"}
        >
          {status === "sending" ? copy.sending : copy.submit}
        </button>
        <p role="status" className="cform-note" data-status={status}>
          {status === "sent" && copy.sent}
          {status === "invalid" && copy.invalid}
          {status === "failed" && (
            <>
              {copy.failed} <a href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a>.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
