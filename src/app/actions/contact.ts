"use server";

import { headers } from "next/headers";
import { CONTACT_LIMITS, type ContactField, type ContactState } from "@/lib/contact";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE = { max: 5, windowMs: 10 * 60 * 1000 };

// Best-effort, per-instance rate limit (serverless instances don't share memory;
// enough to stop casual abuse, Resend's own limits cover the rest).
const hits = new Map<string, number[]>();
function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear(); // bound memory
  return recent.length > RATE.max;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
    message: String(formData.get("message") ?? "").trim(),
  };

  // Spam traps: hidden honeypot field + minimum fill time. Pretend success so bots don't adapt.
  const honeypot = String(formData.get("company") ?? "");
  const startedAt = Number(formData.get("startedAt"));
  if (honeypot || (startedAt && Date.now() - startedAt < CONTACT_LIMITS.minFillMs)) {
    return { status: "success", message: "Thanks! Your message has been sent." };
  }

  const fieldErrors: Partial<Record<ContactField, string>> = {};
  const { name, email, message } = CONTACT_LIMITS;
  if (values.name.length < name.min || values.name.length > name.max)
    fieldErrors.name = `Please enter your name (${name.min}–${name.max} characters).`;
  if (!EMAIL_RE.test(values.email) || values.email.length > email.max)
    fieldErrors.email = "Please enter a valid email address.";
  if (values.message.length < message.min || values.message.length > message.max)
    fieldErrors.message = `Message must be ${message.min}–${message.max} characters.`;
  if (Object.keys(fieldErrors).length) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return { status: "error", message: "Too many messages. Please try again in a few minutes.", values };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return { status: "error", message: "The contact form isn't configured yet. Please try again later.", values };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Portfolio message from ${values.name}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(values.name)}<br><strong>Email:</strong> ${escapeHtml(values.email)}</p><p style="white-space:pre-wrap">${escapeHtml(values.message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      return { status: "error", message: "Sorry, your message couldn't be sent. Please try again.", values };
    }
  } catch (err) {
    console.error("[contact] Resend request failed", err);
    return { status: "error", message: "Sorry, your message couldn't be sent. Please try again.", values };
  }

  return { status: "success", message: "Thanks! Your message has been sent. I'll reply soon." };
}
