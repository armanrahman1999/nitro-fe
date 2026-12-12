"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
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

function openEmailDraft(event: FormEvent<HTMLFormElement>, contactAddress: string) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");
  const subject = encodeURIComponent(`NITRO ${formData.get("topic")} from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${contactAddress}?subject=${subject}&body=${body}`;
}

export function ContactForm({ contactAddress }: { contactAddress: string }) {
  const [topic, setTopic] = useState<keyof typeof enquiryTopics>("Product question");
  return (
    <form
      className={styles.form}
      action={`mailto:${contactAddress}`}
      method="post"
      encType="text/plain"
      onSubmit={(event) => openEmailDraft(event, contactAddress)}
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
      <Button className={styles.submit} type="submit" aria-describedby="email-delivery">
        Open email draft <ArrowUpRight aria-hidden="true" />
      </Button>
      <p className={styles.disclaimer} id="email-delivery">
        {contactAddress
          ? `Review and send your email to ${contactAddress} in your email app.`
          : "Add your NITRO contact’s address in your email app before sending."}
      </p>
    </form>
  );
}
