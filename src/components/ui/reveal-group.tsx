"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RevealGroup({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || !("IntersectionObserver" in window)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
        entry.target.dataset.revealed = reduced.matches ? "static" : "true";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    root.current.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return <div ref={root} className={className}>{children}</div>;
}
