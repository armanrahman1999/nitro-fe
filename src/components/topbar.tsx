import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Popover } from "radix-ui";
import { Button } from "@/components/ui/button";
import { CartPopover } from "@/components/cart-popover";
import styles from "./topbar.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

function Navigation({ mobile = false }: { mobile?: boolean }) {
  return (
    <nav
      aria-label="Primary"
      className={mobile ? "flex flex-col" : `${styles.links} hidden md:flex`}
    >
      {navigation.map(({ label, href }) => {
        if (!href) {
          return (
            <span
              key={label}
              role="link"
              aria-disabled="true"
              title="Coming soon"
              className="flex min-h-11 cursor-not-allowed items-center"
            >
              {label}
            </span>
          );
        }

        const link = (
          <Link
            key={label}
            href={href}
            className="flex min-h-11 items-center transition-colors hover:text-primary"
          >
            {label}
          </Link>
        );

        return mobile ? (
          <Popover.Close key={label} asChild>
            {link}
          </Popover.Close>
        ) : link;
      })}
    </nav>
  );
}

export function Topbar() {
  return (
    <header
      className={`${styles.header} fixed inset-x-0 top-0 z-30 bg-black`}
    >
      <div className={`${styles.bar} mx-auto flex items-center justify-between`}>
        <Link
          href="/"
          aria-label="NITRO home"
          className="flex min-h-11 items-center"
        >
          <Image
            className={styles.logo}
            src="/nitro.svg"
            alt="NITRO"
            width={73}
            height={17}
            loading="eager"
          />
        </Link>
        <Navigation />
        <div className="flex items-center gap-3">
          <Button asChild className={`${styles.buy} h-11 min-h-11 rounded-none py-0 font-medium`}>
            <Link href="/shop">Buy Now</Link>
          </Button>
          <CartPopover />
          <Popover.Root>
            <Popover.Trigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Menu"
                className="md:hidden"
              >
                <Menu className="size-6" />
              </Button>
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Content
                aria-label="Navigation menu"
                align="end"
                sideOffset={8}
                className="z-40 w-56 border bg-popover px-6 py-3 text-popover-foreground md:hidden"
              >
                <Navigation mobile />
              </Popover.Content>
            </Popover.Portal>
          </Popover.Root>
        </div>
      </div>
    </header>
  );
}
