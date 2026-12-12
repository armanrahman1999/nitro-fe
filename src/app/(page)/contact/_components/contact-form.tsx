"use client";

import { useState, type FormEvent } from "react";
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
        <select name="topic" value={topic} onChange={(event) => setTopic(event.target.value as keyof typeof enquiryTopics)}>
          {Object.keys(enquiryTopics).map((label) => <option key={label}>{label}</option>)}
        </select>
      </label>
      <label className={styles.field}>
        <span>Name</span>
        <input
          autoComplete="name"
          name="name"
          required
          type="text"
        />
      </label>
      <label className={styles.field}>
        <span>Email</span>
        <input
          autoComplete="email"
          name="email"
          required
          type="email"
        />
      </label>
      <label className={styles.field}>
        <span>Message</span>
        <span id="message-guidance" className="text-sm font-normal text-muted-foreground" aria-live="polite">{enquiryTopics[topic]}</span>
        <textarea aria-describedby="message-guidance" name="message" required rows={5} />
      </label>
      <button className={styles.submit} type="submit">
        Open email draft
      </button>
      <p className={styles.disclaimer}>
        {contactAddress
          ? `Your email app will open a draft addressed to ${contactAddress} for you to review and send.`
          : "Your email app will open a draft. Add your NITRO contact’s email address before sending."}
      </p>
    </form>
  );
}
