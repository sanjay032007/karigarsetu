"use client";

import React, { useEffect, useState } from "react";

const CHAPTERS = [
  { id: "prologue", numeral: "0", label: "Prologue" },
  { id: "chapter-loom", numeral: "I", label: "Varanasi" },
  { id: "chapter-crafts", numeral: "II", label: "Five Crafts" },
  { id: "chapter-journey", numeral: "III", label: "The Journey" },
  { id: "chapter-ledger", numeral: "IV", label: "Near You" },
  { id: "chapter-epilogue", numeral: "V", label: "Epilogue" },
];

export function StoryChapterNav() {
  const [active, setActive] = useState("prologue");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el && el.offsetTop <= y) {
          setActive(CHAPTERS[i].id);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <aside
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      aria-label="Story chapters"
    >
      <div className="bg-cream/90 backdrop-blur-sm border border-ink/30 shadow-[2px_2px_0_rgba(36,29,23,0.12)] px-2.5 py-3 flex flex-col gap-3">
        {CHAPTERS.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center justify-end gap-2 text-right"
              title={ch.label}
            >
              <span
                className={`text-[9px] uppercase tracking-[0.16em] font-mono transition-all ${
                  isCurrent
                    ? "text-terracotta font-bold opacity-100"
                    : "text-sepia opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`w-5 h-5 flex items-center justify-center font-serif text-[10px] border transition-all ${
                  isCurrent
                    ? "bg-terracotta text-cream border-ink font-bold"
                    : "bg-parchment text-ink/70 border-ink/30 group-hover:border-terracotta"
                }`}
              >
                {ch.numeral}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
