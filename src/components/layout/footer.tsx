import { RevealGroup } from "@/components/ui/reveal-group";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <RevealGroup className={styles.panel}>
        <div className={styles.info}>
          <p><strong>NITRO Energy Drink</strong><br />Since 2002</p>
          <p>Zero sugar<br />High intensity</p>
          <Link className={styles.link} href="/#lineup">
            Explore the lineup <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <Image
          data-reveal="cut"
          src="/nitro.svg"
          alt="NITRO"
          width={730}
          height={170}
          className={styles.wordmark}
        />
        <div className={styles.base}>
          <small>© NITRO Energy Drink</small>
          <a href="#main" className={styles.link}>
            Back to top <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </RevealGroup>
    </footer>
  );
}
