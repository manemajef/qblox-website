import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Support | Qblox",
  description: "Questions about Qblox? Send us a message.",
};

export default function SupportPage() {
  return (
    <PageShell title="Support">
      <ContactForm />
    </PageShell>
  );
}
