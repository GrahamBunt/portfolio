"use client";

import { useEffect, useRef } from "react";
import styles from "./page.module.css";

export default function Home() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    heading.dataset.reveal = "waiting";

    document.fonts.ready.then(() => {
      if (cancelled) return;
      timer = setTimeout(() => {
        heading.dataset.reveal = "ready";
      }, 350);
    });

    return () => {
      cancelled = true;
      clearTimeout(timer);
      delete heading.dataset.reveal;
    };
  }, []);

  return (
    <main className={styles.page}>
      <h1 ref={headingRef} className={styles.heading}>
        Graham Bunt is a product designer based on the Jersey Shore.
      </h1>
    </main>
  );
}
