export interface ContactMessage {
  from: string;
  subject: string;
  content: string;
  /** Honeypot: hidden in the form, so only bots fill it in. */
  website?: string;
}

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

/** Sends a message from the contact form. Throws an error to show the visitor. */
export async function sendContactMessage(message: ContactMessage) {
  if (!isValidEmail(message.from)) {
    throw new Error("Please enter a valid email address.");
  }

  const res = await fetch("/api/post-email", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: null }));
    throw new Error(error || "Your message could not be sent.");
  }
}
