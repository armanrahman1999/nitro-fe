import { RevealGroup } from "@/components/ui/reveal-group";
import { Outfit } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/site";
import { ScrollingHeroArtwork } from "./_components/scrolling-hero-artwork";
import { ProductLineup } from "./_components/product-lineup";
import styles from "./page.module.css";

export const metadata = pageMetadata(
  "/",
  "Zero-Sugar Energy Drinks",
  "Explore five NITRO energy drinks, inspect the lightning artwork on each can and compare prices for your own mix.",
);

const outfit = Outfit({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Home() {
  return (
    <RevealGroup className="bg-hero flow-root min-h-svh overflow-clip">
      <ScrollingHeroArtwork>
        <div className={styles.details} data-hero-details>
          <p className={`${outfit.className} ${styles.copy}`}>
            NITRO energy drink. Zero sugar, five colours and a lightning bolt
            you can spot across the room.
          </p>
          <HeroActions />
          <SocialButtons />
        </div>
      </ScrollingHeroArtwork>
      <ProductLineup />
      <section className="bg-elevated" aria-labelledby="home-story">
        <div className="container-nitro section-y grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <Image data-reveal="cut" src="/hero/Hero%20image.png" alt="Footballer moving the ball across the pitch in black and white"
            width={884} height={920} sizes="(min-width: 1440px) 640px, (min-width: 768px) 45vw, 90vw"
            className="aspect-[5/4] w-full object-cover object-bottom" />
          <div data-reveal="lift">
            <h2 id="home-story" className="text-h2">From the pitch to the can</h2>
            <p className="mt-5 max-w-prose text-lg">A boot cuts across the grass. A bolt cuts across the label. Look closely at NITRO’s football imagery and you’ll find the same sharp diagonal on all five cans.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild><Link href="/about">The NITRO story</Link></Button>
              <Button asChild variant="outline"><Link href="/gallery">View the artwork</Link></Button>
            </div>
          </div>
        </div>
      </section>
      <section className="container-nitro section-y grid gap-8 md:grid-cols-2" aria-labelledby="home-guide">
        <h2 id="home-guide" className="text-h2">Before you pick a can</h2>
        <div data-stagger className="grid gap-6">
          <div data-reveal="lift"><h3 className="text-xl">What do the colours mean?</h3>
            <p className="mt-2 text-muted-foreground">Colour identifies each edition. CNG has gold artwork, Sky is cyan, and Blue has a violet edge. All five carry the zero-sugar label.</p></div>
          <div data-reveal="lift"><h3 className="text-xl">How do the prices compare?</h3>
            <p className="mt-2 text-muted-foreground">See the individual price of each can and the cost of a mixed selection in the shop.</p>
            <Link href="/shop#compare" className="inline-flex min-h-11 items-center font-semibold text-primary underline">Compare the cans</Link></div>
        </div>
      </section>
    </RevealGroup>
  );
}

const socialProfiles = [
  { name: "Facebook", url: process.env.NITRO_FACEBOOK_URL },
  { name: "Instagram", url: process.env.NITRO_INSTAGRAM_URL },
  { name: "X", url: process.env.NITRO_X_URL },
  { name: "LinkedIn", url: process.env.NITRO_LINKEDIN_URL },
];

function SocialButtons() {
  return (
    <div className={styles.socials} role="group" aria-label="Social media">
      {socialProfiles.map(({ name, url }, index) => {
        const href = url && URL.canParse(url) && new URL(url).protocol === "https:" ? url : undefined;
        const icon = (
          <span
            aria-hidden="true"
            className={styles.socialIcon}
            style={{ backgroundPositionX: -74 * index }}
          />
        );

        return (
          <Button
            key={name}
            variant="ghost"
            size="icon-sm"
            className="-m-px rounded-full disabled:opacity-100"
            aria-label={name}
            asChild={Boolean(href)}
            disabled={href ? undefined : true}
          >
            {href ? <a href={href}>{icon}</a> : icon}
          </Button>
        );
      })}
    </div>
  );
}

function HeroActions() {
  return (
    <div className={styles.actions}>
      <Button
        asChild
        variant="secondary"
        size="sm"
        className="rounded-none font-medium"
      >
        <Link href="/shop">Buy Now</Link>
      </Button>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="rounded-none border-secondary font-medium"
          >
            More Info
          </Button>
        </PopoverTrigger>
        <PopoverContent
          aria-label="Product information"
          sideOffset={12}
          collisionPadding={16}
          className="max-w-64 text-sm"
        >
          NITRO is a zero-sugar energy drink.
        </PopoverContent>
      </Popover>
    </div>
  );
}
