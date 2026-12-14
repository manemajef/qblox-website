"use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { sendContactMessage } from "@/lib/contact";

const subjects = [
  { value: "general", label: "General" },
  { value: "delivery", label: "Delivery" },
  { value: "repair", label: "Repair" },
];

interface Result {
  title: string;
  message: string;
  failed: boolean;
}

function ResultDialog({
  result,
  open,
  onOpenChange,
}: {
  result: Result;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className={result.failed ? "text-destructive" : ""}>
            {result.title}
          </AlertDialogTitle>
          <AlertDialogDescription>{result.message}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>
            {result.failed ? "Retry" : "Continue"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export function ContactForm() {
  const [subject, setSubject] = useState("general");
  const [email, setEmail] = useState("");
  const [content, setContent] = useState("");
  const [website, setWebsite] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [result, setResult] = useState<Result>({
    title: "",
    message: "",
    failed: false,
  });

  const showResult = (next: Result) => {
    setResult(next);
    setDialogOpen(true);
  };

  const handleSubmit = async () => {
    if (!email || !content) {
      showResult({
        title: "Something is missing",
        message: "Please fill in your email and message.",
        failed: true,
      });
      return;
    }
    try {
      await sendContactMessage({ from: email, subject, content, website });
      setSubject("general");
      setEmail("");
      setContent("");
      showResult({
        title: "Done",
        message: "Your message has been sent, we'll get back to you soon.",
        failed: false,
      });
    } catch (err) {
      showResult({
        title: "Something went wrong",
        message: err instanceof Error ? err.message : "Please try again.",
        failed: true,
      });
    }
  };

  return (
    <>
      <Card className="mx-auto mt-12 w-full max-w-lg">
        <CardContent>
          <FieldSet>
            {/* Honeypot for bots; people never see or reach it. */}
            <div className="hidden" aria-hidden="true">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>
            <FieldGroup>
              <div className="sm:flex gap-4 space-y-4">
                <Field>
                  <FieldLabel htmlFor="contact-email">Email</FieldLabel>
                  <Input
                    id="contact-email"
                    autoComplete="off"
                    placeholder="youremail@mail.com"
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="contact-subject">Subject</FieldLabel>
                  <Select value={subject} onValueChange={setSubject}>
                    <SelectTrigger id="contact-subject">
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map(({ value, label }) => (
                        <SelectItem value={value} key={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <Field>
                <FieldLabel htmlFor="contact-message">Message</FieldLabel>
                <Textarea
                  id="contact-message"
                  placeholder="Write your message here"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                />
              </Field>
            </FieldGroup>
            <Field orientation="horizontal" className="flex justify-between">
              <FieldDescription>
                <a
                  href="mailto:support@qblox.co.il"
                  className="font-medium leading-none text-primary underline underline-offset-4"
                >
                  Mail Us Instead
                </a>
              </FieldDescription>
              <Button onClick={handleSubmit}>Submit</Button>
            </Field>
          </FieldSet>
        </CardContent>
      </Card>
      <ResultDialog
        result={result}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
    </>
  );
}

/** A button that opens the contact form in a dialog. */
export function ContactButton({ className }: { className?: string }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className={className}>Contact Us</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Leave us a Message</DialogTitle>
        </DialogHeader>
        <ContactForm />
      </DialogContent>
    </Dialog>
  );
}
