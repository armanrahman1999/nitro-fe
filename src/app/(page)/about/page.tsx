import { Button } from "@/components/ui/button";
import { RevealGroup } from "@/components/ui/reveal-group";
import { pageMetadata } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/about",
  "About NITRO Energy Drink",
  "Discover NITRO’s story since 2002 and the lightning bolt that connects its five zero-sugar energy drink designs.",
);

const facts = [
  { title: "Since", value: "2002", className: "year" },
  { title: "Zero", value: "Sugar", className: "sugar" },
  { title: "High", value: "Intensity", className: "intensity" },
] as const;

export default function AboutPage() {
  return (
    <RevealGroup className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroTop}>
          <div className={styles.heroCopy}>
            <h1 id="about-title" className={styles.title}>
              <span className="nitro-mark">NITRO</span>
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
              sizes="(max-width: 767px) min(62vw, 320px), (max-width: 1199px) 50vw, (orientation: portrait) min(50vw, 640px), min(34vw, 490px)"
              preload
              className={styles.heroCan}
            />
          </div>
        </div>
        <div className={styles.heroBand}>
          <p>NITRO has been producing energy drinks since 2002. Today its five cans share a black label and a bolt picked out in colour.</p>
          <Button asChild size="cta">
            <Link href="/shop">Meet the lineup</Link>
          </Button>
        </div>
      </section>

      <section data-stagger className={styles.facts} aria-label="About NITRO">
        {facts.map((fact) => (
          <article
            key={fact.title}
            className={`${styles.fact} ${styles[fact.className]}`}
          >
            <p className={styles.factTitle}>{fact.title}</p>
            <h2 data-reveal="press" className={styles.factValue}>{fact.value}</h2>
          </article>
        ))}
        <p className={styles.factCaption}>
          Look just below the rim for the zero-sugar mark. Lower down, the slanted NITRO lettering takes on the colour of each edition.
        </p>
      </section>

      <section className="container-nitro section-y grid items-center gap-8 md:grid-cols-2 md:gap-14" aria-labelledby="identity-title">
        <div>
          <h2 id="identity-title" className="text-h2">Anatomy of the NITRO can</h2>
          <p className="mt-5 max-w-prose text-lg">The bolt is the first thing you see. Its long diagonal runs through a burst of colour, with a black field around it so the edges stay sharp.</p>
          <p className="mt-4 max-w-prose text-muted-foreground">Green carries the lime used in the NITRO wordmark. Beside it, the other editions shift the same drawing into amber, red, cyan and violet. The shape ties the family together even when the names are out of view.</p>
          <Link href="/gallery" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">See the artwork up close</Link>
        </div>
        <Image data-reveal="bank" src="/hero/Can.png" alt="Side view of Nitro Green showing its lime bolt and slanted lettering"
          width={1090} height={433} sizes="(min-width: 768px) 47vw, 90vw" className="w-full" />
      </section>

      <section className={styles.lineup} aria-labelledby="lineup-title">
        <div className={styles.lineupHeading}>
          <h2 id="lineup-title">Five cans. One NITRO lineup.</h2>
          <p>Explore the names and colours in the current lineup.</p>
        </div>
        <ul data-stagger className={styles.products}>
          {products.map((product) => (
            <li data-reveal="bank" key={product.name} className={styles.product}>
              <div className={styles.productImage}>
                <Image
                  src={product.image}
                  alt={`${product.name} can`}
                  fill
                  sizes="(max-width: 640px) 42vw, (max-width: 1024px) 28vw, 18vw"
                  loading="lazy"
                />
              </div>
              <h3><Link className="inline-flex min-h-11 items-center gap-2 hover:underline" href={`/gallery/${product.id}`}>{product.name}<span aria-hidden="true">↗</span></Link></h3>
            </li>
          ))}
        </ul>
        <Button asChild size="cta" className={styles.shopLink}>
          <Link href="/shop">Explore the shop</Link>
        </Button>
      </section>
    </RevealGroup>
  );
}
