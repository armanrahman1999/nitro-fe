"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import styles from "../page.module.css";

const enquiryTopics = {
  "Product question": "Tell us which can you have and what you would like to know.",
  "Retail enquiry": "Include your store name, location, the editions you are interested in and the quantities you have in mind.",
  "Event enquiry": "Include the event date, location, expected attendance and how you would like NITRO to take part.",
};

type DraftFeedback =
  | { kind: "email" | "copied" }
  | { kind: "manual"; draft: string };

function createDraft(form: HTMLFormElement) {
  const data = new FormData(form);
  const subject = `NITRO ${data.get("topic")} from ${data.get("name")}`;
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
  return { subject, body };
}

export function ContactForm({ contactAddress }: { contactAddress: string }) {
  const [topic, setTopic] = useState<keyof typeof enquiryTopics>("Product question");
  const [feedback, setFeedback] = useState<DraftFeedback | null>(null);

  function openEmailDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { subject, body } = createDraft(event.currentTarget);
    setFeedback({ kind: "email" });
    window.location.href = `mailto:${contactAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copyDraft(form: HTMLFormElement | null) {
    if (!form?.reportValidity()) return;
    const { subject, body } = createDraft(form);
    const draft = `${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(draft);
      setFeedback({ kind: "copied" });
    } catch {
      setFeedback({ kind: "manual", draft });
    }
  }

  return (
    <form
      className={styles.form}
      action={`mailto:${contactAddress}`}
      method="post"
      encType="text/plain"
      onSubmit={openEmailDraft}
      onChange={() => setFeedback(null)}
    >
      <label className={styles.field}>
        <span>Enquiry topic</span>
        <NativeSelect
          name="topic"
          value={topic}
          onChange={(event) => setTopic(event.target.value as keyof typeof enquiryTopics)}
        >
          {Object.keys(enquiryTopics).map((label) => (
            <NativeSelectOption key={label}>{label}</NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <label className={styles.field}>
        <span>Name</span>
        <Input autoComplete="name" name="name" required type="text" />
      </label>
      <label className={styles.field}>
        <span>Email</span>
        <Input autoComplete="email" name="email" required type="email" />
      </label>
      <label className={styles.field}>
        <span>Message</span>
        <Textarea aria-describedby="message-guidance" name="message" required rows={3} />
      </label>
      <p id="message-guidance" className={styles.hint} aria-live="polite">{enquiryTopics[topic]}</p>
      <div className={styles.actions}>
        <Button type="submit" aria-describedby="email-delivery">
          Open email draft <ArrowUpRight aria-hidden="true" />
        </Button>
        <Button type="button" variant="outline" onClick={(event) => copyDraft(event.currentTarget.form)}>
          <Copy aria-hidden="true" /> Copy draft
        </Button>
      </div>
      <div className={styles.disclaimer}>
        <p id="email-delivery">
          {contactAddress
            ? `Review and send your message to ${contactAddress} in your email app.`
            : "No recipient is set. Add the NITRO address in your email app before sending."}
        </p>
        <p className="text-primary" role="status">
          {feedback?.kind === "copied" && "Draft copied. Paste it into your email app to send it."}
          {feedback?.kind === "email" && "If your email app didn’t open, use Copy draft."}
          {feedback?.kind === "manual" && "Automatic copying is unavailable. Copy the text below."}
        </p>
      </div>
      {feedback?.kind === "manual" && (
        <label className={styles.field}>
          <span>Email draft</span>
          <Textarea readOnly autoFocus value={feedback.draft} rows={5} onFocus={(event) => event.target.select()} />
        </label>
      )}
    </form>
  );
}
