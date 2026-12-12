"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { products } from "@/lib/products";
import styles from "./product-lineup.module.css";
import { wheelStyle, wrapPosition } from "./product-wheel";

export function ProductLineup() {
  const [selected, setSelected] = useState(2);
  const [position, setPosition] = useState(2);
  const current = useRef(2);
  const frame = useRef(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function select(index: number, started: number) {
    cancelAnimationFrame(frame.current);
    setSelected(index);
    const start = current.current;
    const half = products.length / 2;
    const distance = wrapPosition(index - start + half) - half;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = 450 + Math.abs(distance) * 150;

    function rotate(now: number) {
      const t = reduced.matches || distance === 0 ? 1 : Math.min(1, (now - started) / duration);
      const eased = t * t * (3 - 2 * t);
      current.current = t === 1 ? index : start + distance * eased;
      setPosition(current.current);
      if (t < 1) frame.current = requestAnimationFrame(rotate);
    }

    rotate(started);
  }

  return (
    <section id="lineup" tabIndex={-1} className={styles.section} aria-labelledby="lineup-title">
      <h2 id="lineup-title" className="sr-only">NITRO energy drinks</h2>
      <ul className={styles.lineup}>
        {products.map(({ name, cost, attribute, image, size }, index) => (
          <li key={name} className={styles.product} style={wheelStyle(index - position + 2)}>
            <button
              type="button"
              ref={(node) => { buttons.current[index] = node; }}
              aria-label={`${name}, ${attribute}, ${cost.toFixed(2)} dollars`}
              aria-pressed={selected === index}
              className={styles.select}
              onClick={(event) => select(index, event.timeStamp)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
                event.preventDefault();
                const next = wrapPosition(index + (event.key === "ArrowRight" ? 1 : -1));
                buttons.current[next]?.focus({ preventScroll: true });
                select(next, event.timeStamp);
              }}
            >
              <span className={`${styles.can} ${styles[size]}`}>
                <span className={styles.imageFrame}>
                  <Image src={image} alt="" fill sizes="(max-width: 767px) 210px, (max-width: 1920px) 18vw, 360px" />
                </span>
              </span>
              <span className={styles.caption}>
                <span className={styles.name}>{name}</span>
                <span className={styles.attribute}>{attribute}</span>
                <span className={styles.cost}>{cost.toFixed(2)} $</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div role="group" aria-label="Explore the lineup" className="mb-8 flex items-center gap-2">
        <Button variant="outline" size="icon" aria-label="Previous edition"
          onClick={(event) => select(wrapPosition(selected - 1), event.timeStamp)}>
          <ArrowLeft aria-hidden="true" />
        </Button>
        <Button asChild className="min-w-44 max-[23rem]:px-2">
          <Link href={`/gallery/${products[selected].id}`}>
            Inspect {products[selected].name} <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
        <Button variant="outline" size="icon" aria-label="Next edition"
          onClick={(event) => select(wrapPosition(selected + 1), event.timeStamp)}>
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
    </section>
  );
}
