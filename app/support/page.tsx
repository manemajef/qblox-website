import type { Metadata } from "next";
import { Form } from "@/components/blocks/form";
import { H1 } from "@/components/prose";

export const metadata: Metadata = {
  title: "Support | Qblox",
  description: "Questions about Qblox? Send us a message.",
};

export default function SupportPage() {
  return (
    <main className="mt-12 p-4 pb-24 container mx-auto">
      <H1 className="text-center mt-8">Support</H1>
      <Form />
    </main>
  );
}
