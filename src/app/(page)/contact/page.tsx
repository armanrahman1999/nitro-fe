import { RevealGroup } from "@/components/reveal-group";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { ContactForm } from "./_components/contact-form";

export const metadata = pageMetadata(
  "/contact",
  "Contact NITRO",
  "Prepare a NITRO product, retail or event enquiry and find answers about the lineup.",
);

export default function ContactPage() {
  return (
    <RevealGroup className={styles.page}>
      <div className={styles.layout}>
        <aside className={styles.visual} aria-label="NITRO energy drink">
          <div className={styles.canStage}>
            <Image
              src="/hero/nitro-green.png"
              alt="Nitro Green energy drink can"
              fill
              sizes="(max-width: 767px) 100vw, 48vw"
              preload
              className={styles.can}
            />
          </div>
          <p className={styles.visualCaption}>NITRO energy drink</p>
        </aside>
        <section className={styles.content} aria-labelledby="contact-title">
          <div className={styles.contentInner}>
            <h1 id="contact-title" className={styles.title}>Contact NITRO</h1>
            <p className={styles.description}>
              Have a question about a can, a retail enquiry or an event in mind? Choose a topic to prepare your email.
            </p>
            <ContactForm contactAddress={process.env.NITRO_CONTACT_EMAIL?.trim() || ""} />
          </div>
        </section>
      </div>
      <section className="container-nitro section-y grid gap-8 md:grid-cols-2 md:gap-16" aria-labelledby="contact-help">
        <h2 data-reveal="press" id="contact-help" className="text-h2">Quick answers</h2>
        <div className={`${styles.answers} grid content-start`}>
          <details className="border-b border-line py-2">
            <summary className="cursor-pointer py-3 font-semibold">Which blue can am I looking at?</summary>
            <p className="pb-4">Sky has a bright cyan bolt. Blue has a darker, violet-blue bolt. The <Link href="/gallery" className="text-primary underline">can gallery</Link> shows both labels.</p>
          </details>
          <details className="border-b border-line py-2">
            <summary className="cursor-pointer py-3 font-semibold">Can I place an order online?</summary>
            <p className="pb-4">The <Link href="/shop" className="text-primary underline">shop</Link> lets you build a cart and try a demo checkout. Real orders and payments are unavailable.</p>
          </details>
          <details className="border-b border-line py-2">
            <summary className="cursor-pointer py-3 font-semibold">What should I include about a specific can?</summary>
            <p className="pb-4">Include the edition name, where you found it and any batch or date code printed on the can. You can attach a clear photo of the label in your email app.</p>
          </details>
        </div>
      </section>
    </RevealGroup>
  );
}
