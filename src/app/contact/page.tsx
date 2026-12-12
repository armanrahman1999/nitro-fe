import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";
import { ContactForm } from "./_components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send NITRO a message using the contact form.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <aside className={styles.visual} aria-label="NITRO energy drink">
          <div className={styles.canStage}>
            <Image
              src="/hero/nitro-green.png"
              alt="Nitro Green energy drink can"
              fill
              sizes="(max-width: 767px) 100vw, 48vw"
              priority
              className={styles.can}
            />
          </div>
          <p className={styles.visualCaption}>NITRO energy drink</p>
        </aside>
        <section className={styles.content} aria-labelledby="contact-title">
          <div className={styles.contentInner}>
            <h1 id="contact-title" className={styles.title}>Contact NITRO</h1>
            <p className={styles.description}>
              Have a question? Write us a message and continue in your email app.
            </p>
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}
