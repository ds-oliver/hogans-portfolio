"use client";

import { useState, type FormEvent } from "react";
import Script from "next/script";
import styles from "./retro.module.css";

type Status = "idle" | "sending" | "sent" | "error";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true, maxLength: 200 },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 254 },
  { name: "organization", label: "Organization (optional)", type: "text", required: false, maxLength: 200 },
];

// Posts to the same endpoint as the main site's form.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organization: data.get("organization"),
          message: data.get("message"),
          token: data.get("cf-turnstile-response"),
        }),
      });
      if (response.ok) {
        form.reset();
        setStatus("sent");
      } else {
        const body = (await response.json().catch(() => ({}))) as { error?: string };
        setError(body.error ?? "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setError("Could not reach the server.");
      setStatus("error");
    }
    window.turnstile?.reset();
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
      {FIELDS.map((field) => (
        <label key={field.name}>
          {field.label}
          <input
            name={field.name}
            type={field.type}
            required={field.required}
            maxLength={field.maxLength}
            autoComplete={field.name}
          />
        </label>
      ))}
      <label>
        Message
        <textarea name="message" required rows={6} maxLength={5000} />
      </label>
      <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="dark" />
      <button type="submit" className={styles.key} disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <div aria-live="polite">
        {status === "sent" && <p>Thanks. I will reply to the address you gave.</p>}
        {status === "error" && (
          <p>
            {error} You can email{" "}
            <a className={styles.link} href="mailto:hogan@marlensolutions.com">
              hogan@marlensolutions.com
            </a>{" "}
            instead.
          </p>
        )}
      </div>
    </form>
  );
}
