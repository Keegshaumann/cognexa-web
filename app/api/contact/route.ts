import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// SMTP + nodemailer require the Node.js runtime (not edge).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ─── Very small in-memory rate limit (per IP, per instance) ───
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  // opportunistic cleanup
  if (hits.size > 500) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  return arr.length > MAX_PER_WINDOW;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Body = {
  name?: string;
  email?: string;
  message?: string;
  company_website?: string; // honeypot
};

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many requests. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled → pretend success, drop silently.
  if (body.company_website && body.company_website.trim().length > 0) {
    return NextResponse.json({ ok: true, message: "Thanks — we'll be in touch shortly." });
  }

  const name = (body.name || "").trim().slice(0, 200);
  const email = (body.email || "").trim().slice(0, 200);
  const message = (body.message || "").trim().slice(0, 5000);

  if (!name || !email || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, message: "Please provide a valid name and email." },
      { status: 422 }
    );
  }

  const to = process.env.CONTACT_TO || "admin@cognexa.co.za";
  const from = process.env.CONTACT_FROM || process.env.SMTP_USER || to;
  const subject = `New enquiry from ${name} — cognexa.co.za`;
  const text = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message || "(none)"}\n`;
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#0a0a0a">
      <h2 style="margin:0 0 12px">New enquiry — cognexa.co.za</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Message:</strong><br>${escapeHtml(message || "(none)").replace(/\n/g, "<br>")}</p>
    </div>`;

  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
  const formspreeId = process.env.FORMSPREE_ID;

  // 1) Preferred: Nodemailer over Hostinger SMTP.
  if (smtpConfigured) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      await transporter.sendMail({ from, to, replyTo: email, subject, text, html });
      return NextResponse.json({ ok: true, message: "Thanks — we'll be in touch shortly." });
    } catch (err) {
      console.error("[contact] SMTP send failed:", err);
      // fall through to Formspree if available
    }
  }

  // 2) Fallback: Formspree (parity with the current site).
  if (formspreeId) {
    try {
      const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      if (res.ok) {
        return NextResponse.json({ ok: true, message: "Thanks — we'll be in touch shortly." });
      }
      console.error("[contact] Formspree responded", res.status);
    } catch (err) {
      console.error("[contact] Formspree send failed:", err);
    }
  }

  // 3) Nothing configured. Accept in dev so the form is testable; fail in prod.
  if (process.env.NODE_ENV !== "production") {
    console.warn("[contact] No SMTP_PASS or FORMSPREE_ID set — logging submission only:", {
      name,
      email,
      message,
    });
    return NextResponse.json({
      ok: true,
      message: "Thanks — (dev mode: email delivery not configured).",
    });
  }

  return NextResponse.json(
    { ok: false, message: "Email is not configured yet. Please email admin@cognexa.co.za." },
    { status: 500 }
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
