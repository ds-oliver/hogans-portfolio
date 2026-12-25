"use client";

import { useRef, useState, type FormEvent } from "react";
import Script from "next/script";
import styles from "./home.module.css";

declare global {
  interface Window {
    turnstile?: {
      render: (element: HTMLElement, options: { sitekey: string; theme: string }) => void;
      reset: () => void;
    };
  }
}

type Status = "idle" | "sending" | "sent" | "error";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const FIELDS = [
  { name: "name", label: "Name", type: "text", required: true, maxLength: 200 },
  { name: "email", label: "Email", type: "email", required: true, maxLength: 254 },
  { name: "organization", label: "Organization (optional)", type: "text", required: false, maxLength: 200 },
];

// Posts to functions/api/contact.ts.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const captcha = useRef<HTMLDivElement>(null);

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
      {/* Rendered explicitly: onReady also runs when this page is reopened by a
          client-side link, where Turnstile's automatic rendering would not. */}
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => {
          if (captcha.current && !captcha.current.hasChildNodes()) {
            window.turnstile?.render(captcha.current, { sitekey: SITE_KEY, theme: "dark" });
          }
        }}
      />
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
      <div ref={captcha} />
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
