"use client";

import { useState } from "react";
import { finalCta } from "@/lib/content";
import { ArrowRight } from "@/components/icons";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill hidden fields.
    if ((data.get("company_website") as string)?.length) {
      setStatus("success");
      setMessage("Thanks — we'll be in touch shortly.");
      form.reset();
      return;
    }

    const payload = {
      name: (data.get("name") as string) || "",
      email: (data.get("email") as string) || "",
      message: (data.get("message") as string) || "",
      company_website: (data.get("company_website") as string) || "",
    };

    if (!payload.name.trim() || !payload.email.trim()) {
      setStatus("error");
      setMessage("Please add your name and email.");
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json?.ok) {
        setStatus("success");
        setMessage(json.message || "Thanks — we'll be in touch shortly.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(json?.message || "Something went wrong. Email admin@cognexa.co.za.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please email admin@cognexa.co.za.");
    }
  }

  const disabled = status === "submitting";

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <p className="contact-form__heading">{finalCta.form.heading}</p>

      {status !== "idle" && message ? (
        <p
          role="status"
          aria-live="polite"
          className={`contact-form__flash contact-form__flash--${
            status === "error" ? "err" : "ok"
          }`}
        >
          {message}
        </p>
      ) : null}

      <label className="contact-form__field">
        <span className="contact-form__label">Name</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          required
          disabled={disabled}
          placeholder={finalCta.form.fields.namePlaceholder}
        />
      </label>

      <label className="contact-form__field">
        <span className="contact-form__label">Email</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          disabled={disabled}
          placeholder={finalCta.form.fields.emailPlaceholder}
        />
      </label>

      <label className="contact-form__field">
        <span className="contact-form__label">Message</span>
        <textarea
          name="message"
          rows={3}
          disabled={disabled}
          placeholder={finalCta.form.fields.messagePlaceholder}
        />
      </label>

      {/* Honeypot — visually hidden, off-screen, not focusable */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
      >
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button type="submit" className="btn btn-primary" disabled={disabled}>
        {disabled ? "Sending…" : finalCta.form.submitLabel}
        <span className="arrow-badge">
          <ArrowRight />
        </span>
      </button>
    </form>
  );
}
