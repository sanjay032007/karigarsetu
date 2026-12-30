import React from "react";

/** Subtle Kashi Ghat & Nagara temple spire skyline watermark for the Hero background */
export function KashiSkylineWatermark() {
  return (
    <div
      className="pointer-events-none select-none w-full overflow-hidden -mt-8 mb-4 opacity-[0.11]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Subtle Ganga river baseline */}
        <path
          d="M0 142 H1440"
          stroke="#7A8450"
          strokeWidth="1.5"
        />
        <path
          d="M40 150 Q 140 146 240 150 T 440 150 T 640 150 T 840 150 T 1040 150 T 1240 150 T 1440 150"
          stroke="#C9973E"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        {/* Left Ghat Steps & Chhatri Pavilion */}
        <path
          d="M0 142 V112 H110 V120 H155 V128 H195 V142"
          fill="#C9973E"
        />
        <path
          d="M45 112 V88 Q75 68 105 88 V112 M75 72 V64"
          stroke="#B85C38"
          strokeWidth="2"
          fill="#B85C38"
          fillOpacity="0.45"
        />
        {/* Left-Center Shikhara Spire */}
        <path
          d="M270 142 V98 L298 48 L312 34 L326 48 L354 98 V142 Z"
          fill="#7A8450"
        />
        <circle cx="312" cy="27" r="4" fill="#B85C38" />
        {/* Flag */}
        <path d="M312 23 V10 L328 15 L312 20" stroke="#B85C38" strokeWidth="1.5" fill="#B85C38" />

        {/* Central Iconic Kashi Temple Group */}
        <path
          d="M520 142 V102 H580 V78 L612 36 L628 20 L644 36 L676 78 V102 H720 V68 L742 42 L764 68 V102 H825 V142 Z"
          fill="#B85C38"
        />
        <circle cx="628" cy="14" r="4.5" fill="#C9973E" />
        <path d="M628 10 V0 L646 5 L628 10" fill="#C9973E" />
        {/* Small Chhatri dome beside central shikhara */}
        <path
          d="M465 142 V106 Q492 86 518 106 V142"
          fill="#C9973E"
        />
        {/* Boats on the Ganga */}
        <path
          d="M395 140 Q425 150 455 140 L446 135 H404 Z"
          fill="#231E18"
        />
        <path
          d="M895 140 Q925 150 955 140 L946 135 H904 Z"
          fill="#231E18"
        />

        {/* Right-Center Dome & Spire (Awadh / Bara Imambara inspired arch) */}
        <path
          d="M1010 142 V104 Q1065 56 1120 104 V142 Z"
          fill="#7A8450"
        />
        <path
          d="M1046 142 V118 Q1065 102 1084 118 V142 Z"
          fill="#F5EBD7"
        />
        <path
          d="M1145 142 V92 L1172 44 L1185 32 L1198 44 L1225 92 V142 Z"
          fill="#C9973E"
        />
        <circle cx="1185" cy="25" r="4" fill="#B85C38" />

        {/* Right Ghat Steps */}
        <path
          d="M1260 142 V124 H1310 V114 H1360 V106 H1440 V142 Z"
          fill="#B85C38"
        />
      </svg>
    </div>
  );
}

/** Grounded Agra / Awadh Pietra Dura & Jhallar Floor Band right above the Olive footer */
export function UPHeritageFloorBand() {
  return (
    <div className="w-full overflow-hidden border-t border-[#C9973E]/60 bg-[#FAF3E4]" aria-hidden="true">
      {/* Jhallar scalloped temple-border top trim */}
      <div
        className="w-full h-3.5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='14' viewBox='0 0 36 14'%3E%3Cpath d='M0 13 L18 2 L36 13' fill='none' stroke='%23C9973E' stroke-opacity='0.75' stroke-width='1.1'/%3E%3Ccircle cx='18' cy='8.5' r='1.7' fill='%23B85C38'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "center",
        }}
      />

      {/* Inlaid Agra/Awadh sandstone floor tile runner */}
      <div
        className="w-full h-14 border-y border-[#C9973E]/40"
        style={{
          backgroundColor: "#EFE2C7",
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='56' viewBox='0 0 80 56'%3E%3Crect x='1' y='1' width='78' height='54' fill='none' stroke='%23C9973E' stroke-opacity='0.35' stroke-width='1'/%3E%3Cpath d='M40 6 L62 28 L40 50 L18 28 Z' fill='none' stroke='%23B85C38' stroke-opacity='0.5' stroke-width='1.2'/%3E%3Cpath d='M40 16 L51 28 L40 40 L29 28 Z' fill='%237A8450' fill-opacity='0.35' stroke='%237A8450' stroke-opacity='0.65' stroke-width='1'/%3E%3Ccircle cx='40' cy='28' r='3' fill='%23C9973E'/%3E%3Ccircle cx='0' cy='28' r='3' fill='%23B85C38' fill-opacity='0.45'/%3E%3Ccircle cx='80' cy='28' r='3' fill='%23B85C38' fill-opacity='0.45'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat-x",
          backgroundPosition: "center",
        }}
      />

      {/* Subtle heritage districts floor caption */}
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5B4E3F]">
        <span>Lucknow · Chikankari</span>
        <span className="text-[#C9973E]">❖</span>
        <span>Varanasi · Banarasi Silk</span>
        <span className="text-[#C9973E]">❖</span>
        <span>Moradabad · Brassware</span>
        <span className="text-[#C9973E]">❖</span>
        <span>Firozabad · Glassware</span>
        <span className="text-[#C9973E]">❖</span>
        <span>Khurja · Pottery</span>
      </div>
    </div>
  );
}
