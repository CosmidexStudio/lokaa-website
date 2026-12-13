/**
 * Contact form submission.
 *
 * No backend is connected yet. To deliver messages, set
 * NEXT_PUBLIC_CONTACT_ENDPOINT to a form endpoint that accepts JSON POSTs
 * (for example a Formspree / Basin / Getform URL, or your own API route).
 * Until then the form reports honestly that nothing was sent and offers
 * email / Instagram instead.
 */

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactResult =
  | { status: "sent" }
  | { status: "unconfigured" }
  | { status: "error"; message: string };

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export const contactIsConfigured = Boolean(ENDPOINT);

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  if (!ENDPOINT) return { status: "unconfigured" };

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { status: "error", message: `The server responded with ${res.status}.` };
    }
    return { status: "sent" };
  } catch {
    return { status: "error", message: "We couldn't reach the server. Please check your connection." };
  }
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(v: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name.trim()) e.name = "Please tell us your name.";
  if (!v.email.trim()) e.email = "Please add your email so we can reply.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email doesn't look quite right.";
  if (!v.subject.trim()) e.subject = "Please add a short subject.";
  if (v.message.trim().length < 10) e.message = "Please write a little more (at least 10 characters).";
  else if (v.message.length > 3000) e.message = "Please keep your message under 3,000 characters.";
  return e;
}
