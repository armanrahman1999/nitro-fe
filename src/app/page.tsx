import { Outfit } from "next/font/google";
import Image from "next/image";
import { Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import styles from "./page.module.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Home() {
  return (
    <div className="bg-hero flow-root min-h-svh overflow-clip">
      <div className={styles.artwork}>
        <h1 className={styles.wordmark}>
          <span className="sr-only">NITRO</span>
        </h1>
        <Image
          className={styles.can}
          src="/hero/Can.png"
          alt="Black NITRO energy drink can with a neon lime lightning bolt"
          width={1090}
          height={433}
          sizes="(min-width: 1920px) 1090px, 57vw"
          preload
        />
      </div>
      <div className={styles.details}>
        <p className={`${outfit.className} ${styles.copy}`}>
          Worem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate
          libero et velit interdum, ac.
        </p>
        <HeroActions />
        <SocialButtons />
      </div>
    </div>
  );
}

const socialProfiles: { name: string; href?: string }[] = [
  { name: "Facebook" },
  { name: "Instagram" },
  { name: "X" },
  { name: "LinkedIn" },
];

function SocialButtons() {
  return (
    <div className={styles.socials} role="group" aria-label="Social media">
      {socialProfiles.map(({ name, href }, index) => {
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
        variant="secondary"
        size="sm"
        disabled
        title="Shopping coming soon"
        className="rounded-none font-medium disabled:opacity-100"
      >
        Buy Now
      </Button>
      <Popover.Root>
        <Popover.Trigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="rounded-none border-secondary font-medium"
          >
            More Info
          </Button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            aria-label="Product information"
            sideOffset={12}
            collisionPadding={16}
            className="z-40 max-w-64 border bg-popover p-4 text-sm text-popover-foreground"
          >
            NITRO is a zero-sugar energy drink.
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
