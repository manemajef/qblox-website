import { Resend } from "resend";

if (!process.env.RESEND_API_KEY) {
  throw new Error("Missing RESEND_API_KEY");
}

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENTS = [process.env.EMAIL_AD1, process.env.EMAIL_AD2].filter(
  Boolean
) as string[];

const MAX_EMAIL_LENGTH = 254;
const MAX_SUBJECT_LENGTH = 100;
const MAX_CONTENT_LENGTH = 5000;

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

export interface PostEmailData {
  from: string;
  subject: string;
  content: string;
  /** Honeypot: hidden in the form, so only bots fill it in. */
  website?: string;
}

// Best effort: every server instance keeps its own counts, so this slows down
// a burst from one visitor but is not a hard limit.
const recentRequests = new Map<string, number[]>();

function isRateLimited(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const now = Date.now();

  for (const [key, times] of recentRequests) {
    const recent = times.filter((t) => now - t < RATE_WINDOW_MS);
    if (recent.length) recentRequests.set(key, recent);
    else recentRequests.delete(key);
  }

  const times = recentRequests.get(ip) ?? [];
  if (times.length >= RATE_LIMIT) return true;
  recentRequests.set(ip, [...times, now]);
  return false;
}

const isText = (value: unknown, maxLength: number): value is string =>
  typeof value === "string" &&
  value.trim().length > 0 &&
  value.length <= maxLength;

const isEmail = (value: unknown): value is string =>
  isText(value, MAX_EMAIL_LENGTH) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export async function POST(req: Request) {
  let body: Partial<PostEmailData> | null;
  try {
    body = await req.json();
  } catch {
    body = null;
  }

  // Pretend it worked, so bots don't learn to skip the field.
  if (body?.website) {
    return Response.json({ success: true });
  }

  const { from, subject, content } = body ?? {};
  if (
    !isEmail(from) ||
    !isText(subject, MAX_SUBJECT_LENGTH) ||
    !isText(content, MAX_CONTENT_LENGTH)
  ) {
    return Response.json(
      { error: "Please check your email address and message." },
      { status: 400 }
    );
  }

  if (isRateLimited(req)) {
    return Response.json(
      { error: "Too many messages. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const html = `
    <p><strong>From:</strong> ${escapeHtml(from)}</p>
    <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
    <hr />
    <p>${escapeHtml(content).replace(/\n/g, "<br />")}</p>
  `;

  try {
    // Resend reports failures in `error` instead of throwing.
    const { error } = await resend.emails.send({
      from: "Qblox <noreply@qblox.co.il>",
      to: RECIPIENTS,
      replyTo: from,
      subject: "Message from Qblox website!",
      html,
    });
    if (error) throw error;
    return Response.json({ success: true });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return Response.json(
      { error: "Your message could not be sent. Please email us instead." },
      { status: 502 }
    );
  }
}
