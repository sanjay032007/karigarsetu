"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Heart } from "lucide-react";
import { useKarigar } from "./KarigarContext";
import { t } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, wishlistIds, triggerSplashReplay } = useKarigar();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: t(lang, "navHome") },
    { href: "/products", label: t(lang, "navProducts") },
    { href: "/artisans", label: t(lang, "navArtisans") },
    { href: "/about", label: t(lang, "navAbout") },
    { href: "/artisan", label: lang === "en" ? "Artisan" : "कारीगर" },
    { href: "/admin", label: lang === "en" ? "Admin" : "एडमिन" },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <header className="sticky top-0 z-50 bg-[#F5EBD7]/95 backdrop-blur-md border-b border-[#C9973E]/55">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-[64px] sm:h-[72px] flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand with User's Uploaded Uttar Pradesh Doodle Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group min-w-0"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              triggerSplashReplay();
            }
          }}
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden border-[1.5px] border-[#C9973E] bg-[#F5EBD7] shrink-0 shadow-[0_2px_8px_rgba(122,132,80,0.2)] group-hover:border-[#B85C38] transition-colors">
            <img
              src={assetPath("/images/up-doodle-loader.jpg")}
              alt="KarigarSetu Uttar Pradesh logo"
              className="w-full h-full object-cover scale-110 mix-blend-multiply"
            />
          </div>
          <div className="leading-none min-w-0">
            <span className="block font-serif text-[19px] sm:text-[22px] font-bold tracking-tight text-[#1F1915] group-hover:text-[#B85C38] transition-colors whitespace-nowrap">
              {t(lang, "brand")}
            </span>
            <span className="block text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#6B5B4C] mt-1 whitespace-nowrap">
              {t(lang, "tagline")}
            </span>
          </div>
        </Link>

        {/* Clean Centered Single-Line Nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-[11.5px] uppercase tracking-[0.14em] font-semibold h-9 inline-flex items-center border-b-2 whitespace-nowrap transition-colors ${
                isActive(link.href)
                  ? "border-[#B85C38] text-[#B85C38]"
                  : "border-transparent text-[#3A2F26] hover:text-[#B85C38]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Symmetrical Right Controls (identical h-9 height) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="h-9 px-3 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider border border-[#C9973E]/70 bg-[#F5EBD7] text-[#231E18] hover:border-[#B85C38] hover:text-[#B85C38] transition-colors whitespace-nowrap"
            title="Switch Language / भाषा बदलें"
          >
            <Globe className="w-3.5 h-3.5 text-[#7A8450]" />
            {lang === "en" ? "हिंदी" : "EN"}
          </button>

          <Link
            href="/account"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center border border-[#C9973E]/70 bg-[#F5EBD7] text-[#231E18] hover:border-[#B85C38] hover:text-[#B85C38] transition-colors relative"
            title={t(lang, "navCustomerDash")}
          >
            <Heart className="w-3.5 h-3.5 text-[#B85C38]" />
            {wishlistIds.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 px-1 bg-[#B85C38] text-[#F5EBD7] font-mono text-[9px] font-bold flex items-center justify-center rounded-full">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          <Link
            href="/artisan?tab=register"
            className="hidden md:inline-flex h-9 px-4 items-center bg-[#B85C38] text-[#F5EBD7] text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#964627] transition-colors whitespace-nowrap"
          >
            {t(lang, "navJoinArtisan")}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden h-9 w-9 inline-flex items-center justify-center border border-[#241D17]/30 bg-[#FCF9F2] text-[#1F1915]"
            aria-label="Toggle Menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-[#C9973E]/45 bg-[#FAF3E4] px-5 py-4 space-y-1 shadow-[0_12px_28px_-12px_rgba(35,30,24,0.22)]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block py-3 text-xs uppercase tracking-[0.14em] font-semibold border-b border-dashed border-[#C9973E]/40 transition-colors ${
                isActive(link.href) ? "text-[#B85C38]" : "text-[#231E18]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between py-3 text-xs uppercase tracking-[0.14em] font-semibold border-b border-dashed border-[#C9973E]/40 text-[#231E18]"
          >
            <span>{t(lang, "navCustomerDash")}</span>
            {wishlistIds.length > 0 && (
              <span className="font-mono text-[10px] px-2 py-0.5 bg-[#B85C38] text-[#F5EBD7] rounded-full">
                {wishlistIds.length}
              </span>
            )}
          </Link>
          <div className="pt-3">
            <Link
              href="/artisan?tab=register"
              onClick={() => setOpen(false)}
              className="btn-letterpress w-full py-3"
            >
              {t(lang, "navJoinArtisan")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
