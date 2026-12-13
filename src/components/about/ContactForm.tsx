"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContact } from "@/app/actions/contact";
import { CONTACT_LIMITS, initialContactState, type ContactField } from "@/lib/contact";

const inputBase =
  "w-full rounded-xl border bg-surface px-4 py-3 text-fg placeholder:text-muted/60 transition-colors focus:border-accent focus:outline-none aria-invalid:border-red-400";

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialContactState);
  const startedAt = useRef<HTMLInputElement>(null);
  const mountedAt = useRef(0);

  // Timestamp for the server's minimum-fill-time spam check. Always the original
  // mount time (a person quickly fixing a typo must not look like a bot); re-applied
  // after each response because React resets the form after every submit.
  useEffect(() => {
    mountedAt.current ||= Date.now();
    if (startedAt.current) startedAt.current.value = String(mountedAt.current);
  }, [state]);

  const err = (f: ContactField) => state.fieldErrors?.[f];
  const fieldProps = (f: ContactField) => ({
    id: `contact-${f}`,
    name: f,
    defaultValue: state.values?.[f],
    "aria-invalid": err(f) ? true : undefined,
    "aria-describedby": err(f) ? `contact-${f}-error` : undefined,
    className: `${inputBase} ${err(f) ? "border-red-400" : "border-border"}`,
  });
  const fieldError = (f: ContactField) =>
    err(f) && (
      <p id={`contact-${f}-error`} className="mt-1.5 text-sm text-red-400">
        {err(f)}
      </p>
    );

  return (
    <form action={formAction} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            required
            minLength={CONTACT_LIMITS.name.min}
            maxLength={CONTACT_LIMITS.name.max}
            placeholder="Your name"
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium">
            Email
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.email.max}
            placeholder="you@example.com"
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          {...fieldProps("message")}
          rows={6}
          required
          minLength={CONTACT_LIMITS.message.min}
          maxLength={CONTACT_LIMITS.message.max}
          placeholder="Tell me about your project or role…"
          className={`${fieldProps("message").className} resize-y`}
        />
        {fieldError("message")}
      </div>

      {/* Spam traps: honeypot (hidden from people and assistive tech) + fill-time stamp. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={startedAt} type="hidden" name="startedAt" defaultValue="" />

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-accent px-6 py-3 font-medium text-bg transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Sending…" : "Send message"}
        </button>
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${state.status === "success" ? "text-emerald-400" : state.status === "error" ? "text-red-400" : "text-muted"}`}
        >
          {state.message}
        </p>
      </div>
    </form>
  );
}
