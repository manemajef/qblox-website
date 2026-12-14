import { PostEmailData } from "./post-email/route";
const isValidEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export async function postEmail(
  from: string,
  subject: string,
  content: string,
  website = ""
) {
  if (!isValidEmail(from)) {
    return new Error("not a valid email");
  }

  const res = await fetch("/api/post-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, subject, content, website }),
  });
  if (!res.ok) {
    const { error } = await res.json().catch(() => ({ error: null }));
    throw new Error(error || "Failed to send email");
  }
  return res.json();
}
