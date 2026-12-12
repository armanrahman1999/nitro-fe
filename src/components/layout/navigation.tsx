"use client";

import Link from "next/link";
import { useSelectedLayoutSegments } from "next/navigation";
import { PopoverClose } from "@/components/ui/popover";
import styles from "./topbar.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export function Navigation({ mobile = false }: { mobile?: boolean }) {
  const segments = useSelectedLayoutSegments().filter((segment) => !segment.startsWith("("));
  const section = `/${segments[0] ?? ""}`;
  const current = segments.length > 1 ? "location" : "page";

  return (
    <nav
      aria-label="Primary"
      className={mobile ? "flex flex-col" : `${styles.links} hidden md:flex`}
    >
      {navigation.map(({ label, href }) => {
        const link = (
          <Link
            key={label}
            href={href}
            aria-current={href === section ? current : undefined}
            className="flex min-h-11 items-center underline-offset-8 transition-colors hover:text-primary aria-[current]:text-primary aria-[current]:underline"
          >
            {label}
          </Link>
        );

        return mobile ? (
          <PopoverClose key={label} asChild>
            {link}
          </PopoverClose>
        ) : link;
      })}
    </nav>
  );
}
