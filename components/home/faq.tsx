import { ContactForm } from "@/components/contact-form";
import { Section } from "@/components/layout/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import faq from "@/content/home/faq.json";

export function Faq() {
  return (
    <Section id="faq" title={faq.title} width="narrow">
      <Accordion
        type="single"
        collapsible
        className="w-full p-4"
        defaultValue={faq.items[0].question}
      >
        {faq.items.map((item) => (
          <AccordionItem value={item.question} key={item.question}>
            <AccordionTrigger className="text-xl font-semibold">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-lg text-foreground/85">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <ContactForm />
    </Section>
  );
}
