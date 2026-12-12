"use client";

import type { FormEvent } from "react";
import styles from "../page.module.css";

const contactAddress = "hello@nitro.example";

function openEmailDraft(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const message = String(formData.get("message") ?? "");
  const subject = encodeURIComponent(`NITRO website message from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

  window.location.href = `mailto:${contactAddress}?subject=${subject}&body=${body}`;
}

export function ContactForm() {
  return (
    <form
      className={styles.form}
      action={`mailto:${contactAddress}`}
      method="post"
      encType="text/plain"
      onSubmit={openEmailDraft}
    >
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
        <textarea name="message" required rows={5} />
      </label>
      <button className={styles.submit} type="submit">
        Open email draft
      </button>
      <p className={styles.disclaimer}>
        This opens your email app; it does not send anything from this site.
        Draft recipient: {contactAddress} (placeholder; replace before launch).
      </p>
    </form>
  );
}
