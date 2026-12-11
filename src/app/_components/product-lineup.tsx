"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./product-lineup.module.css";
import { wheelStyle, wrapPosition } from "./product-wheel";

const products = [
  { name: "Nitro CNG", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-cng.png", size: "small" },
  { name: "Nitro Red", cost: 11, attribute: "High Intensity", image: "/hero/nitro-red.png", size: "medium" },
  { name: "Nitro Green", cost: 12, attribute: "High Intensity", image: "/hero/nitro-green.png", size: "large" },
  { name: "Nitro Sky", cost: 11, attribute: "High Intensity", image: "/hero/nitro-sky.png", size: "medium" },
  { name: "Nitro Blue", cost: 10.58, attribute: "High Intensity", image: "/hero/nitro-blue.png", size: "small" },
] as const;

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
    </section>
  );
}
