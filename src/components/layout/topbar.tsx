import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CartPopover } from "@/components/cart/cart-popover";
import { Navigation } from "./navigation";
import styles from "./topbar.module.css";

export function Topbar() {
  return (
    <header
      className={`${styles.header} fixed inset-x-0 top-0 z-30 bg-black`}
    >
      <div className={`${styles.bar} mx-auto flex items-center justify-between`}>
        <Link href="/" aria-label="NITRO home" className="flex min-h-11 items-center">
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
        <div className="flex items-center gap-2 sm:gap-3">
          <Button asChild className={`${styles.buy} h-11 min-h-11 rounded-none py-0 font-medium`}>
            <Link href="/shop">Buy Now</Link>
          </Button>
          <CartPopover />
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Menu"
                className="size-11 md:hidden"
              >
                <Menu className="size-6" />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              aria-label="Navigation menu"
              align="end"
              className="w-56 px-6 py-3 md:hidden"
            >
              <Navigation mobile />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
}
