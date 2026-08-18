"use client";

import { useRef, useState } from "react";

type Status = "idle" | "sending" | "ok" | "err";
type FieldErrors = Partial<Record<"name" | "email" | "organization" | "message", string>>;

export function ContactForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Cancel any in-flight retry.
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    setStatus("sending");
    setError(null);
    setFieldErrors({});

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      email: fd.get("email"),
      organization: fd.get("organization"),
      department: fd.get("department"),
      message: fd.get("message"),
      website: fd.get("website"), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: ac.signal,
        // Same-origin — the API rejects cross-origin in prod.
        credentials: "same-origin",
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        issues?: Record<string, unknown>;
      };
      if (res.status === 429) {
        throw new Error(data.error ?? "Too many requests — please wait a moment.");
      }
      if (res.status === 400 && data.issues) {
        // Zod's flatten() returns string[] per field. Narrow at the boundary.
        const flat: FieldErrors = {};
        for (const [k, v] of Object.entries(data.issues)) {
          if (Array.isArray(v) && typeof v[0] === "string") {
            flat[k as keyof FieldErrors] = v[0];
          }
        }
        setFieldErrors(flat);
        throw new Error("Please fix the highlighted fields.");
      }
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setStatus("ok");
      formRef.current?.reset();
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      setStatus("err");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="glass grid gap-4 rounded-3xl p-6 md:p-8"
      noValidate
      aria-describedby="form-status"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="name" label="Full name" required autoComplete="name" errorText={fieldErrors.name} />
        <Field name="email" label="Work email" required type="email" autoComplete="email" errorText={fieldErrors.email} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="organization" label="Hospital / organization" required autoComplete="organization" errorText={fieldErrors.organization} />
        <Select name="department" label="Department" options={["Critical Care", "Radiology", "Cardiology", "Respiratory", "Operation Theater", "Maternity / NICU", "Endoscopy", "Nephrology", "Sterilisation", "Urology", "Mobility", "Physiotherapy", "Ward & OPD", "Other"]} />
      </div>
      <Textarea name="message" label="How can we help?" required rows={5} errorText={fieldErrors.message} />

      {/* Honeypot — must remain empty. Hidden from users AND assistive tech. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" name="website" type="text" />
        </label>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p id="form-status" role="status" aria-live="polite" className="text-xs text-ink-500">
          {status === "idle" && "We reply within one working day — usually the same day."}
          {status === "sending" && "Sending…"}
          {status === "ok" && "Thank you — our engineer will call you back shortly."}
          {status === "err" && <span className="text-red-500">{error}</span>}
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink-800 disabled:opacity-60"
        >
          Send message
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  errorText,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  errorText?: string;
}) {
  const id = `f-${name}`;
  const errId = errorText ? `${id}-err` : undefined;
  return (
    <label htmlFor={id} className="grid gap-1.5">
      <span className="text-xs uppercase tracking-[0.14em] text-ink-500">{label}</span>
      <input
        id={id}
        name={name}
        aria-invalid={!!errorText}
        aria-describedby={errId}
        {...rest}
        className={`rounded-xl border bg-white/80 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 ${
          errorText
            ? "border-red-400 focus:border-red-500 focus:ring-red-500"
            : "border-ink-100 focus:border-electric-500 focus:ring-electric-500"
        }`}
      />
      {errorText && (
        <span id={errId} className="text-xs text-red-500">
          {errorText}
        </span>
      )}
    </label>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  const id = `f-${name}`;
  return (
    <label htmlFor={id} className="grid gap-1.5">
      <span className="text-xs uppercase tracking-[0.14em] text-ink-500">{label}</span>
      <select
        id={id}
        name={name}
        className="rounded-xl border border-ink-100 bg-white/80 px-4 py-3 text-sm text-ink-900 focus:border-electric-500 focus:outline-none focus:ring-2 focus:ring-electric-500"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Textarea({
  name,
  label,
  errorText,
  ...rest
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  name: string;
  label: string;
  errorText?: string;
}) {
  const id = `f-${name}`;
  const errId = errorText ? `${id}-err` : undefined;
  return (
    <label htmlFor={id} className="grid gap-1.5">
      <span className="text-xs uppercase tracking-[0.14em] text-ink-500">{label}</span>
      <textarea
        id={id}
        name={name}
        aria-invalid={!!errorText}
        aria-describedby={errId}
        {...rest}
        className={`rounded-xl border bg-white/80 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:outline-none focus:ring-2 ${
          errorText
            ? "border-red-400 focus:border-red-500 focus:ring-red-500"
            : "border-ink-100 focus:border-electric-500 focus:ring-electric-500"
        }`}
      />
      {errorText && (
        <span id={errId} className="text-xs text-red-500">
          {errorText}
        </span>
      )}
    </label>
  );
}
