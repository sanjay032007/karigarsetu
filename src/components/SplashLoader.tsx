"use client";

import React, { useEffect, useState } from "react";
import { useKarigar } from "./KarigarContext";
import { t } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";

export function SplashLoader() {
  const { lang, showSplashReplay, clearSplashReplay } = useKarigar();
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const [ringProgress, setRingProgress] = useState(0);

  const startSequence = (markSeen = true) => {
    setVisible(true);
    setFading(false);
    setRingProgress(0);
    const raf = requestAnimationFrame(() => setRingProgress(100));
    const fadeTimer = setTimeout(() => setFading(true), 2150);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      clearSplashReplay();
      if (markSeen) sessionStorage.setItem("karigarsetu_splash_seen", "1");
    }, 2650);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  };

  useEffect(() => {
    const alreadySeen = sessionStorage.getItem("karigarsetu_splash_seen");
    if (!alreadySeen) {
      return startSequence(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!showSplashReplay) return;
    return startSequence(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSplashReplay]);

  if (!visible) return null;

  const dismiss = () => {
    setFading(true);
    setTimeout(() => {
      setVisible(false);
      clearSplashReplay();
      sessionStorage.setItem("karigarsetu_splash_seen", "1");
    }, 320);
  };

  const radius = 148;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (ringProgress / 100) * circumference;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center paper-texture transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      aria-label="Loading KarigarSetu"
    >
      <button
        onClick={dismiss}
        className="btn-archive absolute top-6 right-6 md:top-10 md:right-10 py-1.5 px-3 text-[10.5px]"
      >
        {t(lang, "skipLoader")}
      </button>

      {/* Circular UP Doodle Medallion with Animated Progress Ring */}
      <div className="relative flex flex-col items-center px-6 animate-fade-soft">
        <div className="relative w-[316px] h-[316px] sm:w-[336px] sm:h-[336px] flex items-center justify-center">
          {/* Circular animated SVG stroke ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 320 320"
            aria-hidden="true"
          >
            <circle
              cx="160"
              cy="160"
              r={radius}
              fill="none"
              stroke="rgba(36, 29, 23, 0.14)"
              strokeWidth="2.5"
              strokeDasharray="4 6"
            />
            <circle
              cx="160"
              cy="160"
              r={radius}
              fill="none"
              stroke="#B85C38"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              style={{
                transition: "stroke-dashoffset 2.1s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </svg>

          {/* Inner circular masked UP doodle */}
          <div className="w-[272px] h-[272px] sm:w-[290px] sm:h-[290px] rounded-full overflow-hidden border-[1.5px] border-[#C9973E] bg-[#F5EBD7] shadow-[0_14px_34px_-16px_rgba(122,132,80,0.35)] flex items-center justify-center">
            <img
              src={assetPath("/images/up-doodle-loader.jpg")}
              alt="Uttar Pradesh — A Little Doodle of Kashi and heritage icons"
              className="w-[106%] h-[106%] object-cover object-center mix-blend-multiply scale-105"
            />
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-ink">
            {t(lang, "brand")}{" "}
            <span className="text-terracotta font-normal italic">
              · {t(lang, "tagline")}
            </span>
          </p>
          <p className="mt-1.5 text-xs tracking-wide text-sepia">
            {t(lang, "loadingText")}
          </p>
        </div>
      </div>
    </div>
  );
}
