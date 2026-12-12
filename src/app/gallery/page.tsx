import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Gallery",
  description: "See the five cans in the NITRO energy drink lineup.",
};

export default function GalleryPage() {
  return (
    <div className={styles.page}>
      <section className={styles.intro} aria-labelledby="gallery-title">
        <div className={styles.introCopy}>
          <h1 id="gallery-title" className={styles.title}>
            <span>NITRO</span>
            <span>UP CLOSE</span>
          </h1>
          <p>Five cans. One NITRO lineup.</p>
        </div>
        <Link href="/shop" className={styles.shopLink}>
          Explore the shop
        </Link>
      </section>

      <section className={styles.gallery} aria-label="NITRO can gallery">
        <ul className={styles.grid}>
          {products.map((product) => (
            <li
              key={product.name}
              className={`${styles.item} ${styles[product.size]}`}
            >
              <div className={styles.imageStage}>
                <Image
                  src={product.image}
                  alt={`${product.name} energy drink can`}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 36vw, 32vw"
                  loading="lazy"
                  className={styles.can}
                />
              </div>
              <div className={styles.caption}>
                <h2>{product.name}</h2>
                <p>{product.attribute}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.close} aria-label="Shop NITRO">
        <p>Find your can in the lineup.</p>
        <Link href="/shop" className={styles.shopLink}>
          Shop NITRO
        </Link>
      </section>
    </div>
  );
}
