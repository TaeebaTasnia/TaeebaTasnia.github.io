"use client";

import { Fragment, useEffect, useRef } from "react";
import styles from "./HeadlineReveal.module.css";

export type HeadlinePart = { text: string; color?: string };

const STAGGER_MS = 90;

/**
 * Heading text that slides up line by line from a clip mask, once.
 * The text is visible by default; it is only hidden by the observer itself,
 * while still below the viewport, so it can never stay hidden without one.
 */
export default function HeadlineReveal({ parts }: { parts: HeadlinePart[] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const masks = Array.from(el.children) as HTMLElement[];
    let first = true;

    // Put each word's delay on its current line, so lines move as one.
    const play = () => {
      let line = -1;
      let top = -Infinity;
      for (const mask of masks) {
        if (mask.offsetTop > top + 2) {
          line++;
          top = mask.offsetTop;
        }
        mask.style.setProperty("--delay", `${line * STAGGER_MS}ms`);
      }
      el.dataset.reveal = "play";
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasFirst = first;
        first = false;
        if (entry.isIntersecting) {
          if (!wasFirst) play();
          observer.disconnect();
        } else if (wasFirst) {
          // Still below the viewport: safe to hide. Already scrolled past: leave it.
          if (entry.boundingClientRect.top > 0) el.dataset.reveal = "armed";
          else observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  const words = parts.flatMap((part) =>
    part.text.split(" ").filter(Boolean).map((word) => ({ word, color: part.color }))
  );

  return (
    <span ref={ref} className={styles.heading}>
      {words.map(({ word, color }, i) => (
        <Fragment key={i}>
          <span className={styles.mask}>
            <span className={styles.word} style={{ color }}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
