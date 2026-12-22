"use client";

import React, { useState } from "react";
import { useBreakpoint } from "@/hooks/useBreakpoint";

const LINKS = [
  { label: "Home",       id: "intro" },
  { label: "Experience", id: "experience" },
  { label: "Projects",   id: "projects" },
  { label: "Research",   id: "research" },
  { label: "Skills",     id: "skills" },
  { label: "Education",  id: "education" },
  { label: "About",      id: "personal" },
  { label: "Contact",    id: "contact" },
];

export default function Nav() {
  const { isMobile } = useBreakpoint();
  const [open, setOpen] = useState(false);

  const link: React.CSSProperties = {
    fontFamily: "JetBrains Mono, monospace",
    fontSize: 13,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#F4F1EB",
    textDecoration: "none",
    position: "relative",
    zIndex: 1,
  };

  const menuButton: React.CSSProperties = {
    background: "none",
    border: "none",
    color: "#F4F1EB",
    fontSize: 22,
    fontFamily: "JetBrains Mono, monospace",
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "18px 5vw",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        pointerEvents: "none",
        // Glass effect
        background: "rgba(8, 8, 8, 0.55)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
        borderBottom: "1px solid rgba(244,241,235,0.08)",
      }}
    >
      <a href="#intro" onClick={go("intro")} style={{ ...link, fontWeight: 700, fontSize: 14, pointerEvents: "auto" }}>
        TAEEBA TASNIA
      </a>
      {isMobile ? (
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          style={{ ...menuButton, pointerEvents: "auto", padding: "4px 8px" }}
        >
          ☰
        </button>
      ) : (
        <nav style={{ display: "flex", gap: "clamp(14px, 2.2vw, 32px)", pointerEvents: "auto" }}>
          {LINKS.map(({ label, id }) => (
            <a key={id} href={`#${id}`} onClick={go(id)} style={link}>{label}</a>
          ))}
        </nav>
      )}
    </header>

    {/* Drawer sits outside <header>: its backdrop-filter would trap a fixed child. */}
    <div
      inert={!open}
      style={{
        position: "fixed", inset: 0, zIndex: 999,
        background: "#080808",
        display: "flex", flexDirection: "column",
        padding: "24px 5vw", overflowY: "auto",
        transform: open ? "translateX(0)" : "translateX(100%)",
        visibility: open ? "visible" : "hidden",
        transition: "transform 0.3s cubic-bezier(0.22, 0.61, 0.36, 1), visibility 0.3s",
        borderLeft: "1px solid rgba(244,241,235,0.08)",
      }}
      data-lenis-prevent
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8vh" }}>
        <span style={{ ...link, fontWeight: 700, fontSize: 14 }}>TAEEBA TASNIA</span>
        <button onClick={() => setOpen(false)} aria-label="Close menu" style={menuButton}>✕</button>
      </div>
      <nav style={{ display: "flex", flexDirection: "column", gap: "3vh" }}>
        {LINKS.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={go(id)}
            style={{
              ...link,
              fontSize: "clamp(24px, 6vw, 36px)",
              letterSpacing: "0.06em",
              borderBottom: "1px solid rgba(244,241,235,0.08)",
              paddingBottom: "2.5vh",
            }}
          >
            {label}
          </a>
        ))}
      </nav>
    </div>
    </>
  );
}
