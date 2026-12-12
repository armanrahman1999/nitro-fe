import { Button } from "@/components/ui/button";
import { RevealGroup } from "@/components/ui/reveal-group";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/gallery",
  "Can Artwork Gallery",
  "See all five NITRO designs up close, zoom in on the bolt and explore the football campaign behind the artwork.",
);

export default function GalleryPage() {
  return (
    <RevealGroup className={styles.page}>
      <section className={styles.intro} aria-labelledby="gallery-title">
        <div className={styles.introCopy}>
          <h1 id="gallery-title" className={styles.title}>
            <span className="nitro-mark">NITRO</span>
            <span>UP CLOSE</span>
          </h1>
          <p>Follow the lightning bolt through five colour treatments, from amber to blue-violet.</p>
        </div>
        <Button asChild size="cta">
          <Link href="/shop">Explore the shop</Link>
        </Button>
      </section>

      <section className={styles.gallery} aria-label="NITRO can gallery">
        <ul data-stagger className={styles.grid}>
          {products.map((product) => (
            <li
              key={product.name}
              className={`${styles.item} ${styles[product.size]}`}
            >
              <div data-reveal="bank" className={styles.imageStage}>
                <Image
                  src={product.image}
                  alt={`${product.name} energy drink can`}
                  fill
                  sizes="(max-width: 640px) 46vw, (max-width: 1024px) 36vw, 32vw"
                  loading="lazy"
                  className={styles.can}
                />
              </div>
              <div data-reveal="lift" className={styles.caption}>
                <h2 className={styles.cardTitle}>{product.name}<span aria-hidden="true">↗</span></h2>
                <p>{product.artwork}</p>
              </div>
              <Link className={styles.inspect} href={`/gallery/${product.id}`} aria-label={`Inspect ${product.name} artwork`} />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-nitro section-y grid items-center gap-8 md:grid-cols-2 md:gap-16" aria-labelledby="campaign-title">
        <Image data-reveal="cut" src="/hero/Hero%20image.png" alt="A footballer advancing with the ball, with streaks of light trailing the boot"
          width={884} height={920} sizes="(min-width: 768px) 45vw, 90vw" className="w-full" />
        <div>
          <h2 id="campaign-title" className="text-h2">The campaign frame</h2>
          <p className="mt-5 max-w-prose text-lg">On the home page, the can cuts across this photograph. Here the full frame reveals the ball in the foreground and the trail of light behind the player’s boot.</p>
          <p className="mt-4 max-w-prose text-muted-foreground">The photograph stays monochrome. Set against it, the lime on Nitro Green becomes the single point of colour.</p>
          <Link href="/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">View the home campaign</Link>
        </div>
      </section>
      <section className={styles.close} aria-label="Shop NITRO">
        <p>Find your can in the lineup.</p>
        <Button asChild size="cta">
          <Link href="/shop">Shop NITRO</Link>
        </Button>
      </section>
    </RevealGroup>
  );
}
