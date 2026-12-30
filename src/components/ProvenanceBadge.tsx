"use client";

import React from "react";
import { ShieldCheck, FileText, Stamp } from "lucide-react";
import { Language, ProvenanceTier } from "@/lib/types";
import { t } from "@/lib/i18n";

export function ProvenanceBadge({
  tier,
  lang,
  compact = false,
}: {
  tier: ProvenanceTier;
  lang: Language;
  compact?: boolean;
}) {
  if (tier === "platform_verified") {
    return (
      <span
        className={`stamp-badge text-indigo border-indigo/70 bg-indigo/5 ${
          compact ? "text-[10px] py-0.5 px-1.5" : ""
        }`}
        title="Reviewed and verified by KarigarSetu administrator"
      >
        <ShieldCheck className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />
        {t(lang, "tierVerified")}
      </span>
    );
  }
  if (tier === "evidence_supplied") {
    return (
      <span
        className={`stamp-badge text-[#9B5C0F] border-marigold/80 bg-marigold/10 ${
          compact ? "text-[10px] py-0.5 px-1.5" : ""
        }`}
        title="Supporting documents or workshop photos supplied by artisan"
      >
        <FileText className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />
        {t(lang, "tierEvidence")}
      </span>
    );
  }
  return (
    <span
      className={`stamp-badge text-sepia border-sepia/50 bg-parchment ${
        compact ? "text-[10px] py-0.5 px-1.5" : ""
      }`}
      title="Declared by the artisan; not yet independently verified"
    >
      <Stamp className={compact ? "w-3 h-3" : "w-3.5 h-3.5"} />
      {t(lang, "tierDeclared")}
    </span>
  );
}
