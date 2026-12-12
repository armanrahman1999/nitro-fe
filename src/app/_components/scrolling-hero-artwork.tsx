"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "../(pages)/page.module.css";

const statementLines = ["since", "2002", "prod", "ucing"] as const;

export function ScrollingHeroArtwork({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const canRef = useRef<HTMLImageElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const scene = sceneRef.current;
    const can = canRef.current;
    const target = targetRef.current;
    const artwork = can?.offsetParent;
    if (!stage || !scene || !can || !target || !artwork) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(width < 48rem), (pointer: coarse) and (height < 32rem)");
    const lines = scene.querySelectorAll<SVGSVGElement>("[data-statement-line]");
    const details = scene.querySelector<HTMLElement>("[data-hero-details]");
    let frame = 0;
    let distance = 1;
    let stageTop = 0;
    let previous = -1;

    const paint = () => {
      frame = 0;
      const fraction = mobile.matches ? 0 : Math.min(1, Math.max(0, (window.scrollY - stageTop) / distance));
      const progress = reducedMotion.matches ? Number(fraction >= 0.5) : fraction * fraction * (3 - 2 * fraction);
      if (previous === progress) return;
      previous = progress;
      scene.style.setProperty("--progress", String(progress));
      const detailsOpacity = Math.max(0, 1 - progress / 0.3);
      scene.style.setProperty("--details-opacity", String(detailsOpacity));
      lines.forEach((line, index) => {
        const start = 0.46 + index * 0.055;
        const reveal = Math.max(0, (progress - start) / (1 - start));
        line.style.setProperty("--line-opacity", String(1 - (1 - reveal) ** 3));
      });
      if (details && details.inert !== (detailsOpacity === 0)) details.inert = detailsOpacity === 0;
    };

    const measure = () => {
      if (mobile.matches) {
        schedule();
        return;
      }
      stageTop = stage.getBoundingClientRect().top + window.scrollY;
      distance = Math.max(1, stage.offsetHeight - scene.offsetHeight);
      const start = artwork.getBoundingClientRect();
      const end = target.getBoundingClientRect();
      if (!can.offsetWidth) return;
      // Use the untransformed image box so resizing mid-scroll also lands on target.
      const startX = start.left + can.offsetLeft + can.offsetWidth / 2;
      const startY = start.top + can.offsetTop + can.offsetHeight / 2;
      scene.style.setProperty("--travel-x", `${end.left + end.width / 2 - startX}px`);
      scene.style.setProperty("--travel-y", `${end.top + end.height / 2 - startY}px`);
      scene.style.setProperty("--scale-gain", String(end.width / can.offsetWidth - 1));
      schedule();
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(scene);
    observer.observe(can);
    observer.observe(target);
    const updateViewport = () => {
      window.removeEventListener("scroll", schedule);
      if (!mobile.matches) window.addEventListener("scroll", schedule, { passive: true });
      measure();
    };
    updateViewport();
    mobile.addEventListener("change", updateViewport);
    reducedMotion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      mobile.removeEventListener("change", updateViewport);
      window.removeEventListener("scroll", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section ref={stageRef} className={styles.scrollStage} aria-label="NITRO energy drink hero">
      <div ref={sceneRef} className={styles.scene}>
        <div className={`${styles.composition} ${styles.photoLayer}`} aria-hidden="true">
          <div className={styles.backdrop}>
            <Image
              src="/hero/Hero%20image.png"
              alt=""
              fill
              sizes="(max-aspect-ratio: 1/1) 68vw, 46.05vw"
              className={styles.backdropImage}
            />
          </div>
        </div>
        <div className={styles.artwork}>
          <h1 className={styles.wordmark}>
            <span className="sr-only">NITRO zero-sugar energy drinks</span>
          </h1>
          <Image
            ref={canRef}
            className={styles.can}
            src="/hero/Can.png"
            alt="Black NITRO energy drink can with a neon lime lightning bolt"
            width={1090}
            height={433}
            sizes="(max-width: 767px) 86vw, (max-aspect-ratio: 1/1) 110vw, 96.3vw"
            fetchPriority="high"
            preload
          />
        </div>
        {children}
        <div className={`${styles.composition} ${styles.foreground}`}>
          <div ref={targetRef} className={styles.canTarget} aria-hidden="true" />
          <h2 className={styles.history}>
            <span className="sr-only">Since 2002 producing</span>
            {statementLines.map((line) => (
              <svg
                key={line}
                viewBox="0 0 280 64"
                className={styles.historyLine}
                aria-hidden="true"
                focusable="false"
                data-statement-line
              >
                <use href={`/hero/history-lettering.svg#${line}`} />
              </svg>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
