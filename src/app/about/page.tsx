import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: "Get to know NITRO: zero sugar, high intensity, since 2002.",
};

const facts = [
  { title: "Since", value: "2002", className: "year" },
  { title: "Zero", value: "Sugar", className: "sugar" },
  { title: "High", value: "Intensity", className: "intensity" },
] as const;

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroTop}>
          <div className={styles.heroCopy}>
            <h1 id="about-title" className={styles.title}>
              <span>NITRO</span>
              <span>ENERGY DRINK</span>
            </h1>
            <p className={styles.subtitle}>
              Zero sugar. High intensity. Since 2002.
            </p>
          </div>
          <div className={styles.heroProduct} aria-hidden="true">
            <Image
              src="/hero/nitro-green.png"
              alt=""
              fill
              sizes="(max-width: 767px) 65vw, 36vw"
              priority
              className={styles.heroCan}
            />
          </div>
        </div>
        <div className={styles.heroBand}>
          <p>NITRO is an energy drink built around three simple facts.</p>
          <Link className={styles.heroLink} href="/shop">
            Meet the lineup
          </Link>
        </div>
      </section>

      <section className={styles.facts} aria-label="About NITRO">
        {facts.map((fact) => (
          <article
            key={fact.title}
            className={`${styles.fact} ${styles[fact.className]}`}
          >
            <p className={styles.factTitle}>{fact.title}</p>
            <h2 className={styles.factValue}>{fact.value}</h2>
          </article>
        ))}
        <p className={styles.factCaption}>
          The NITRO story, in the words on the can.
        </p>
      </section>

      <section className={styles.lineup} aria-labelledby="lineup-title">
        <div className={styles.lineupHeading}>
          <h2 id="lineup-title">Five cans. One NITRO lineup.</h2>
          <p>Explore the names and colours in the current lineup.</p>
        </div>
        <ul className={styles.products}>
          {products.map((product) => (
            <li key={product.name} className={styles.product}>
              <div className={styles.productImage}>
                <Image
                  src={product.image}
                  alt={`${product.name} can`}
                  fill
                  sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 18vw"
                  loading="lazy"
                />
              </div>
              <h3>{product.name}</h3>
            </li>
          ))}
        </ul>
        <Link className={styles.shopLink} href="/shop">
          Explore the shop
        </Link>
      </section>
    </div>
  );
}
