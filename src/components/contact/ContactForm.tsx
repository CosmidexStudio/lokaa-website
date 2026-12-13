"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import {
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from "@/lib/contact";
import { site } from "@/lib/site";
import { InstagramIcon } from "@/components/brand/InstagramIcon";

type Status = "idle" | "submitting" | "sent" | "unconfigured" | "error";

const empty: ContactPayload = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactPayload, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const update = (field: keyof ContactPayload) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next));
  };

  const blur = (field: keyof ContactPayload) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateContact(values));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("company")) return; // honeypot: silently ignore bots

    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = (Object.keys(found) as (keyof ContactPayload)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    const result = await submitContact(values);
    if (result.status === "error") setServerError(result.message);
    setStatus(result.status);
    requestAnimationFrame(() => statusRef.current?.focus());
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    values.subject || "Hello LOKAA",
  )}&body=${encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`)}`;

  if (status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-t border-forest/20 pt-10 outline-none">
        <p className="eyebrow text-forest/70">Message sent</p>
        <p className="mt-6 font-serif text-4xl font-light text-forest">
          Thank you, {values.name.split(" ")[0]}.
        </p>
        <p className="mt-4 max-w-md leading-relaxed text-charcoal/75">
          Your message is on its way to us. We&apos;ll reply to {values.email} as
          soon as we can.
        </p>
        <button
          type="button"
          className="eyebrow link-underline mt-10 text-forest"
          onClick={() => {
            setValues(empty);
            setTouched({});
            setErrors({});
            setStatus("idle");
          }}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-10" aria-describedby="form-note">
      <div className="grid gap-10 sm:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" value={values.name} onChange={update("name")} onBlur={blur("name")} error={touched.name ? errors.name : undefined} />
        <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={update("email")} onBlur={blur("email")} error={touched.email ? errors.email : undefined} />
      </div>
      <Field label="Subject" name="subject" value={values.subject} onChange={update("subject")} onBlur={blur("subject")} error={touched.subject ? errors.subject : undefined} />
      <Field label="Message" name="message" multiline value={values.message} onChange={update("message")} onBlur={blur("message")} error={touched.message ? errors.message : undefined} />

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-xs text-xs leading-relaxed text-muted">
          All fields are required. We&apos;ll only use your details to reply to you.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="eyebrow inline-flex min-h-12 items-center justify-center gap-3 bg-forest px-10 py-4 text-ivory transition-colors duration-500 hover:bg-forest-deep disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <span className="size-3 animate-spin rounded-full border border-ivory/40 border-t-ivory" aria-hidden="true" />
              Sending…
            </>
          ) : (
            "Send message"
          )}
        </button>
      </div>

      <AnimatePresence>
        {(status === "unconfigured" || status === "error") && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="border border-forest/25 bg-paper p-6 outline-none md:p-8"
          >
            {status === "unconfigured" ? (
              <>
                <p className="font-serif text-2xl text-forest">Your message hasn&apos;t been sent yet.</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  Online messages aren&apos;t connected on this site yet. Your words are
                  still here. You can send them by email in one click, or reach us on
                  Instagram, where we take orders.
                </p>
              </>
            ) : (
              <>
                <p className="font-serif text-2xl text-forest">Something went wrong.</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                  {serverError} Your message was not sent. Please try again, or
                  reach us directly below.
                </p>
              </>
            )}
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              <a href={mailto} className="eyebrow link-underline text-forest">
                Send by email
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow inline-flex items-center gap-2 text-forest hover:opacity-70"
              >
                <InstagramIcon /> Message on Instagram
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: keyof ContactPayload;
  value: string;
  error?: string;
  multiline?: boolean;
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur: () => void;
};

function Field({ label, name, value, error, multiline, type = "text", autoComplete, inputMode, onChange, onBlur }: FieldProps) {
  const id = useId();
  const errId = `${id}-error`;
  const base =
    "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-lg text-charcoal outline-none transition-colors duration-300 placeholder:text-transparent focus:border-forest focus:ring-0";
  const border = error ? "border-clay" : "border-charcoal/25 hover:border-charcoal/50";

  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-forest/80">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={name}
          rows={5}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          className={`${base} ${border} mt-2 resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete={autoComplete}
          inputMode={inputMode}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          className={`${base} ${border} mt-2`}
        />
      )}
      {error && (
        <p id={errId} className="mt-2 text-sm text-clay">
          {error}
        </p>
      )}
    </div>
  );
}
