"use client";

import React from "react";
import Link from "next/link";
import { useKarigar } from "./KarigarContext";
import { t } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";

export function Footer() {
  const { lang, resetDemoData, triggerSplashReplay } = useKarigar();

  return (
    <footer className="relative z-40 w-full bg-[#7A8450] text-[#F5EBD7] border-t-4 border-[#C9973E]">
      {/* Exact symmetric 4 equal columns */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-10 sm:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Column 1: Brand */}
        <div className="flex flex-col">
          <Link href="/" className="inline-flex items-center gap-3 pb-3 mb-4 border-b border-[#C9973E]/70">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#C9973E] bg-[#F5EBD7] shrink-0">
              <img
                src={assetPath("/images/up-doodle-loader.jpg")}
                alt="KarigarSetu logo"
                className="w-full h-full object-cover scale-110 mix-blend-multiply"
              />
            </div>
            <div className="leading-tight">
              <p className="font-serif text-xl font-bold text-[#F5EBD7]">{t(lang, "brand")}</p>
              <p className="text-[9.5px] uppercase tracking-[0.18em] text-[#F5EBD7]/80">
                {t(lang, "tagline")}
              </p>
            </div>
          </Link>
          <p className="font-serif text-sm text-[#F5EBD7]/90 leading-relaxed">
            {lang === "en"
              ? "Direct artisan-to-customer digital marketplace connecting Uttar Pradesh’s traditional crafts with patrons."
              : "उत्तर प्रदेश के पारंपरिक शिल्प और कारीगरों को सीधे ग्राहकों से जोड़ने वाला डिजिटल मंच।"}
          </p>
        </div>

        {/* Column 2: Explore */}
        <div className="flex flex-col">
          <h4 className="h-[53px] flex items-end pb-3 mb-4 border-b border-[#C9973E]/70 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EBD7]">
            {lang === "en" ? "Explore" : "देखें"}
          </h4>
          <ul className="space-y-2.5 text-sm text-[#F5EBD7]/90">
            <li><Link href="/" className="hover:underline">{t(lang, "navHome")}</Link></li>
            <li><Link href="/products" className="hover:underline">{t(lang, "navProducts")}</Link></li>
            <li><Link href="/artisans" className="hover:underline">{t(lang, "navArtisans")}</Link></li>
            <li><Link href="/about" className="hover:underline">{t(lang, "navAbout")}</Link></li>
          </ul>
        </div>

        {/* Column 3: Crafts */}
        <div className="flex flex-col">
          <h4 className="h-[53px] flex items-end pb-3 mb-4 border-b border-[#C9973E]/70 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EBD7]">
            {lang === "en" ? "UP Crafts" : "प्रमुख शिल्प"}
          </h4>
          <ul className="space-y-2.5 text-sm text-[#F5EBD7]/90">
            <li><Link href="/products?category=chikankari" className="hover:underline">{lang === "en" ? "Chikankari · Lucknow" : "चिकनकारी · लखनऊ"}</Link></li>
            <li><Link href="/products?category=banarasi-silk" className="hover:underline">{lang === "en" ? "Banarasi Silk · Varanasi" : "बनारसी सिल्क · वाराणसी"}</Link></li>
            <li><Link href="/products?category=brassware" className="hover:underline">{lang === "en" ? "Brassware · Moradabad" : "पीतल शिल्प · मुरादाबाद"}</Link></li>
            <li><Link href="/products?category=glassware" className="hover:underline">{lang === "en" ? "Glassware · Firozabad" : "कांच शिल्प · फ़िरोज़ाबाद"}</Link></li>
            <li><Link href="/products?category=khurja-pottery" className="hover:underline">{lang === "en" ? "Pottery · Khurja" : "पॉटरी · खुर्जा"}</Link></li>
          </ul>
        </div>

        {/* Column 4: Portals */}
        <div className="flex flex-col">
          <h4 className="h-[53px] flex items-end pb-3 mb-4 border-b border-[#C9973E]/70 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5EBD7]">
            {lang === "en" ? "Portals" : "पोर्टल"}
          </h4>
          <ul className="space-y-2.5 text-sm text-[#F5EBD7]/90">
            <li><Link href="/artisan" className="hover:underline">{t(lang, "navArtisanPortal")}</Link></li>
            <li><Link href="/artisan?tab=register" className="hover:underline">{t(lang, "navJoinArtisan")}</Link></li>
            <li><Link href="/admin" className="hover:underline">{t(lang, "navAdminPortal")}</Link></li>
            <li><Link href="/account" className="hover:underline">{t(lang, "navCustomerDash")}</Link></li>
            <li className="pt-1 flex gap-4 text-xs text-[#F5EBD7]/75">
              <button type="button" onClick={triggerSplashReplay} className="underline hover:text-[#F5EBD7]">
                {lang === "en" ? "Replay Doodle" : "डूडल"}
              </button>
              <button type="button" onClick={resetDemoData} className="underline hover:text-[#F5EBD7]">
                {lang === "en" ? "Clear data" : "साफ़ करें"}
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Terracotta Strip */}
      <div className="bg-[#B85C38] text-[#F5EBD7] border-t border-[#C9973E]/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-10 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.15em]">
          <span>© {new Date().getFullYear()} {t(lang, "brand")} · Uttar Pradesh Traditional Crafts</span>
          <span>{lang === "en" ? "Direct Artisan Trade · Zero Middlemen" : "सीधा कारीगर व्यापार"}</span>
        </div>
      </div>
    </footer>
  );
}
