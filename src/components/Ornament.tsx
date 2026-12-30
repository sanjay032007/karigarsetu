import React from "react";

export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 max-w-[140px] bg-ink/25" />
      <svg
        width="44"
        height="14"
        viewBox="0 0 44 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-terracotta shrink-0"
      >
        <path
          d="M2 7H14M30 7H42"
          stroke="#241D17"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path
          d="M22 1.5L26.5 7L22 12.5L17.5 7L22 1.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#FCF9F2"
        />
        <circle cx="22" cy="7" r="1.6" fill="currentColor" />
        <circle cx="13.5" cy="7" r="1.1" fill="#C9973E" />
        <circle cx="30.5" cy="7" r="1.1" fill="#C9973E" />
      </svg>
      <span className="h-px flex-1 max-w-[140px] bg-ink/25" />
    </div>
  );
}

export function SmallStampRule({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 my-2">
      <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-sepia">
        {label}
      </span>
      <span className="flex-1 border-b border-dashed border-ink/25" />
    </div>
  );
}
