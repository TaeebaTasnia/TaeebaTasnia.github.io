"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const MAX_PEEK = 14; // px of each covered card left showing
const MIN_PEEK = 6;  // shorter windows shrink the peek, down to this
const NAV_GAP = 12; // px between the nav and the first stuck card
const MARGIN = 8;   // px that must stay free under the last card

/**
 * Turns the list's children into a sticky deck: each sticks under the nav while
 * the next slides over it. Only on wide screens where a whole card fits;
 * otherwise (and with reduced motion) the list is left as it is.
 */
export function useCardDeck<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const slots = Array.from(list.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let active = false;
    let tops: number[] = [];
    let peek = MAX_PEEK;
    let frame = 0;
    let disposed = false;
    let listHeight = list.offsetHeight;

    // How far each card is covered by the next one, 0 to 1.
    const paint = () => {
      frame = 0;
      if (!active) return;
      const rects = slots.map((slot) => slot.getBoundingClientRect());
      const cover = rects.map((rect, i) => {
        if (i === slots.length - 1) return 0;
        const travel = rect.height - peek;
        const gone = tops[i] + rect.height - rects[i + 1].top;
        return Math.min(1, Math.max(0, gone / travel));
      });
      let depth = 0;
      for (let i = slots.length - 1; i >= 0; i--) {
        depth += cover[i];
        slots[i].style.setProperty("--depth", depth.toFixed(3));
        slots[i].dataset.covered = String(cover[i] > 0.95);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const setup = () => {
      if (disposed) return;
      const wasActive = active;
      // Measure with deck rules off: tallest natural card decides. The min-height
      // stops the page shrinking (and the scroll jumping) while we do.
      list.style.minHeight = `${list.offsetHeight}px`;
      list.dataset.deck = "measure";
      const tallest = Math.max(...slots.map((slot) => slot.offsetHeight));
      const base = (document.querySelector("header")?.offsetHeight ?? 60) + NAV_GAP;
      const spare = window.innerHeight - base - tallest - MARGIN;
      peek = Math.min(MAX_PEEK, Math.floor(spare / (slots.length - 1)));
      active = !reduced.matches && window.innerWidth > 1024 && peek >= MIN_PEEK;

      list.style.removeProperty("min-height");

      if (active) {
        list.dataset.deck = "on";
        list.style.setProperty("--card-h", `${tallest}px`);
        tops = slots.map((_, i) => base + i * peek);
        slots.forEach((slot, i) => slot.style.setProperty("--top", `${tops[i]}px`));
        paint();
      } else {
        delete list.dataset.deck;
        list.style.removeProperty("--card-h");
        slots.forEach((slot) => {
          slot.style.removeProperty("--top");
          slot.style.removeProperty("--depth");
          delete slot.dataset.covered;
        });
      }

      // Later pinned sections must recompute their positions when the height moves.
      const height = list.offsetHeight;
      if (wasActive !== active || height !== listHeight) ScrollTrigger.refresh(true); // deferred, after re-layout
      listHeight = height;
    };

    // Keyboard focus on a covered card: scroll back to where it is uncovered.
    const onFocus = (e: FocusEvent) => {
      if (!active) return;
      const i = slots.findIndex((slot) => slot.contains(e.target as Node));
      if (i < 0 || slots[i].dataset.covered !== "true") return;
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0;
      const natural = list.getBoundingClientRect().top + window.scrollY + i * (slots[i].offsetHeight + gap);
      window.scrollTo({ top: natural - tops[i] });
    };

    setup();
    // Card heights only change with the list's width (text wrapping, fonts).
    let width = list.offsetWidth;
    const resize = new ResizeObserver(() => {
      if (list.offsetWidth === width) return;
      width = list.offsetWidth;
      setup();
    });
    resize.observe(list);
    document.fonts?.ready.then(setup);
    window.addEventListener("resize", setup);
    window.addEventListener("scroll", schedule, { passive: true });
    reduced.addEventListener("change", setup);
    list.addEventListener("focusin", onFocus);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("resize", setup);
      window.removeEventListener("scroll", schedule);
      reduced.removeEventListener("change", setup);
      list.removeEventListener("focusin", onFocus);
      delete list.dataset.deck;
    };
  }, []);

  return ref;
}
