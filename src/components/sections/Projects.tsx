"use client";

import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/data";
import HeadlineReveal from "@/components/HeadlineReveal";
import { useCardDeck } from "@/hooks/useCardDeck";
import SceneFrame from "@/components/project-scenes/SceneFrame";
import styles from "@/components/project-scenes/scenes.module.css";

// ── Background dot grid ───────────────────────────────────────────────────
function DotGrid({ visible }: { visible: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const draw = () => {
      const dpr = window.devicePixelRatio || 1;
      const W = canvas.offsetWidth, H = canvas.offsetHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      const ctx = canvas.getContext("2d")!;
      ctx.scale(dpr, dpr);
      const sp = 22;
      for (let r = 0; r <= Math.ceil(H / sp) + 1; r++)
        for (let c = 0; c <= Math.ceil(W / sp) + 1; c++) {
          const x = c * sp + (r % 2) * (sp / 2), y = r * sp;
          const alpha = (Math.sin(r * 47 + c * 31) * 0.5 + 0.5) * 0.18 + 0.04;
          ctx.beginPath(); ctx.arc(x, y, 1.1, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(215,239,53,${alpha})`; ctx.fill();
        }
    };
    // Redraws when the section grows (the deck adds height after mount).
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    return () => resize.disconnect();
  }, []);
  return <canvas ref={ref} style={{
    position: "absolute", inset: 0, width: "100%", height: "100%",
    opacity: visible ? 1 : 0, transition: "opacity 1.2s ease", pointerEvents: "none",
  }} />;
}

// ── Left visual panel — the project's own full-bleed scene ───────────────
function ProjectVisual({ id, name, image }: { id: string; name: string; image?: string | null }) {
  return (
    <div className={styles.visual}>
      {image ? (
        <SceneFrame id={id} name={name} image={image} />
      ) : (
        /* Project name — only when there is no image */
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "JetBrains Mono, monospace",
          fontWeight: 700,
          fontSize: "clamp(2.5rem, 6vw, 7rem)",
          color: "rgba(215,239,53,0.06)",
          textTransform: "uppercase",
          textAlign: "center",
          padding: "0 20px",
        }}>
          {name}
        </div>
      )}
    </div>
  );
}

// ── Single project card ───────────────────────────────────────────────────
function ProjectCard({ project, index, visible }: {
  project: typeof projects[0];
  index: number;
  visible: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const delay = 0.2 + index * 0.12;

  return (
    <article
      className={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        border: `2px solid ${hovered ? "rgba(215,239,53,0.70)" : "rgba(215,239,53,0.18)"}`,
        borderRadius: 0,
        overflow: "hidden",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: visible
          ? `border-color 0.25s ease, box-shadow 0.3s ease, opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`
          : `opacity 0.65s ease ${delay}s, transform 0.65s ease ${delay}s`,
        boxShadow: hovered ? "0 0 40px rgba(215,239,53,0.10)" : "none",
      }}
    >
      {/* ── Left: visual ── */}
      <ProjectVisual id={project.id} name={project.name} image={project.image} />

      {/* ── Right: details ── */}
      <div className={styles.details} style={{
        "--edge": hovered ? "rgba(215,239,53,0.30)" : "rgba(215,239,53,0.10)",
        background: "#0b0b0b",
        backgroundImage: "radial-gradient(circle, rgba(215,239,53,0.05) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        transition: "border-color 0.25s ease",
        display: "flex",
        flexDirection: "column",
        gap: 0,
      } as React.CSSProperties}>
        {/* Project name */}
        <div style={{
          fontFamily: "JetBrains Mono, monospace",
          fontWeight: 700,
          fontSize: "clamp(22px, 2.2vw, 32px)",
          color: "#F4F1EB",
          lineHeight: 1.15,
          marginBottom: 16,
          textShadow: hovered ? "0 0 24px rgba(215,239,53,0.20)" : "none",
          transition: "text-shadow 0.3s ease",
        }}>
          {project.name}
        </div>

        {/* Description */}
        <div style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "clamp(13px, 1.1vw, 15px)",
          color: "rgba(244,241,235,0.80)",
          lineHeight: 1.75,
          marginBottom: 28,
        }}>
          {project.description}
        </div>

        {/* GITHUB button */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 22 }}>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "clamp(11px, 0.9vw, 13px)",
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#080808",
              background: "#d7ef35",
              padding: "10px 22px",
              borderRadius: 0,
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            ↗ GitHub
          </a>
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: "JetBrains Mono, monospace",
                fontSize: "clamp(11px, 0.9vw, 13px)",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#F4F1EB",
                border: "1px solid rgba(244,241,235,0.30)",
                padding: "10px 22px",
                borderRadius: 0,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              ↗ Live
            </a>
          )}
        </div>

        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontFamily: "JetBrains Mono, monospace",
              fontSize: "clamp(10px, 0.85vw, 12px)",
              letterSpacing: "0.10em",
              textTransform: "uppercase",
              color: "#F4F1EB",
              border: "1px solid rgba(244,241,235,0.28)",
              padding: "5px 12px",
              borderRadius: 0,
            }}>
              {t}
            </span>
          ))}
        </div>

        {/* Pixel dashed divider */}
        <div style={{
          height: 1, marginBottom: 20,
          background: "repeating-linear-gradient(to right, rgba(244,241,235,0.35) 0px, rgba(244,241,235,0.35) 6px, transparent 6px, transparent 14px)",
        }} />

        {/* Outcome */}
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
          <span style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "clamp(11px, 0.9vw, 12px)",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(215,239,53,0.70)",
            flexShrink: 0,
            marginTop: 2,
          }}>
            Outcome
          </span>
          <span style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "clamp(13px, 1.05vw, 15px)",
            color: "rgba(244,241,235,0.80)",
            lineHeight: 1.6,
          }}>
            {project.outcome}
          </span>
        </div>
      </div>
    </article>
  );
}

// ── Section ───────────────────────────────────────────────────────────────
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const deckRef = useCardDeck<HTMLDivElement>();

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      style={{
        background: "#080808",
        color: "#F4F1EB",
        padding: "16vh 5vw 18vh",
        position: "relative",
        overflow: "clip", // "hidden" would break the sticky cards
      }}
    >
      <DotGrid visible={visible} />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Section label */}
        <div style={{
          fontFamily: "JetBrains Mono, monospace",
          fontSize: "clamp(15px, 1.4vw, 18px)", fontWeight: 700,
          letterSpacing: "0.08em", textTransform: "uppercase",
          color: "#d7ef35", display: "flex", alignItems: "center", gap: 14,
          marginBottom: "8vh",
          opacity: visible ? 1 : 0,
          transform: visible ? "none" : "translateY(16px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}>
          <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: "50%", background: "#d7ef35" }} />
          02 — Projects
        </div>

        {/* Section heading */}
        <div style={{ marginBottom: "6vh" }}>
          <div style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "clamp(2rem, 4vw, 3.5rem)",
            fontWeight: 700,
            color: "#F4F1EB",
            lineHeight: 1.15,
            marginBottom: "0.75rem",
          }}>
            <HeadlineReveal parts={[{ text: "Built for depth, not demos." }]} />
          </div>
          <div style={{
            fontFamily: "JetBrains Mono, monospace",
            fontSize: "clamp(0.85rem, 1.1vw, 1rem)",
            fontWeight: 400,
            color: "rgba(244,241,235,0.55)",
            lineHeight: 1.65,
            maxWidth: "62ch",
            opacity: visible ? 1 : 0,
            transform: visible ? "none" : "translateY(16px)",
            transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
          }}>
            From study systems to encrypted platforms, the common thread is building things that actually hold up.
          </div>
        </div>

        {/* Project cards */}
        <div ref={deckRef} className={styles.list}>
          {projects.map((p, i) => (
            <div key={p.id} className={styles.slot}>
              <div className={styles.layer}>
                <ProjectCard project={p} index={i} visible={visible} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
