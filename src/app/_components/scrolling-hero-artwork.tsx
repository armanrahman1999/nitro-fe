"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import styles from "../page.module.css";

export function ScrollingHeroArtwork({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;

    if (!stage || !scene) {
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    scene.dataset.scrollReady = "true";
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollDistance = stage.offsetHeight - window.innerHeight;
        const progress = reducedMotion.matches
          ? 0
          : Math.min(
              1,
              Math.max(0, -stage.getBoundingClientRect().top / scrollDistance),
            );

        scene.style.setProperty("--can-scale", String(1 + progress * 0.365));
        scene.style.setProperty("--can-shift-x", `${-3.62 * progress}%`);
        scene.style.setProperty("--can-shift-y", `${36 * progress}px`);
        scene.style.setProperty("--photo-opacity", String(progress));
        scene.style.setProperty(
          "--photo-shift",
          `${-6 * (1 - progress)}%`,
        );
        scene.style.setProperty("--wordmark-opacity", String(1 - progress));
        scene.style.setProperty("--details-opacity", String(1 - progress));
        scene.style.setProperty("--details-shift", `${24 * progress}px`);
        scene
          .querySelectorAll<HTMLElement>("[data-statement-line]")
          .forEach((line, index) => {
            const start = 0.46 + index * 0.055;
            const lineProgress = reducedMotion.matches
              ? 1
              : Math.min(
                  1,
                  Math.max(0, (progress - start) / (1 - start)),
                );
            const easedProgress = 1 - (1 - lineProgress) ** 3;
            line.style.setProperty("--line-opacity", String(easedProgress));
            line.style.setProperty(
              "--line-shift",
              `${28 * (1 - easedProgress)}px`,
            );
          });
        const details = scene.querySelector<HTMLElement>("[data-hero-details]");
        if (details) {
          details.inert = progress > 0.98;
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reducedMotion.addEventListener("change", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className={styles.scrollStage}
      aria-label="NITRO energy drink hero"
    >
      <div ref={sceneRef} className={styles.scene}>
        <div className={styles.backdrop}>
          <Image
            src="/hero/Hero%20image.png"
            alt=""
            fill
            sizes="(max-width: 640px) 75vw, 46vw"
            className={styles.backdropImage}
          />
        </div>
        {children}
        <h2 className={styles.history} aria-label="Since 2002 producing">
          <span className={styles.historyLine} data-statement-line aria-hidden="true">
            Since
          </span>
          <span className={styles.historyLine} data-statement-line aria-hidden="true">
            2002
          </span>
          <span className={styles.historyLine} data-statement-line aria-hidden="true">
            prod
          </span>
          <span className={styles.historyLine} data-statement-line aria-hidden="true">
            ucing
          </span>
        </h2>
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
            sizes="(min-width: 1920px) 1488px, 77.5vw"
            preload
          />
        </div>
      </div>
    </section>
  );
}
