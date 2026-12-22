"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { SCENES } from "./registry";
import styles from "./scenes.module.css";

// Stage sizes must match --w / --h in scenes.module.css.
const WIDE = { w: 640, h: 560 };
const NARROW = { w: 360, h: 500 };

export default function SceneFrame({ id, name, image }: { id: string; name: string; image: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const Scene = SCENES[id];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const view = new IntersectionObserver(
      ([e]) => {
        setInView(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { threshold: 0.2 }
    );
    view.observe(el);

    // Fit the stage to the panel. Written to the DOM directly: no re-render needed.
    const size = new ResizeObserver(([e]) => {
      const { width, height } = e.contentRect;
      const narrow = width < 540;
      const stage = narrow ? NARROW : WIDE;
      el.dataset.narrow = String(narrow);
      el.style.setProperty("--scale", String(Math.min(width / stage.w, height / stage.h)));
    });
    size.observe(el);

    return () => {
      view.disconnect();
      size.disconnect();
    };
  }, []);

  if (!Scene) {
    return (
      <div ref={ref} className={styles.window}>
        <Image src={image} alt={name} fill unoptimized />
      </div>
    );
  }

  return (
    <div ref={ref} className={styles.root} data-project={id} data-playing={inView} data-seen={seen} aria-hidden="true">
      <Scene />
    </div>
  );
}
