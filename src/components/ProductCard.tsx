"use client";

import React from "react";
import Link from "next/link";
import { Heart, MapPin, QrCode } from "lucide-react";
import { Product } from "@/lib/types";
import { useKarigar } from "./KarigarContext";
import { formatINR } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";
import { ProvenanceBadge } from "./ProvenanceBadge";

export function ProductCard({
  product,
  distanceKm,
  index,
}: {
  product: Product;
  distanceKm?: number;
  index?: number;
}) {
  const { lang, artisans, categories, wishlistIds, toggleWishlist } = useKarigar();
  const artisan = artisans.find((a) => a.id === product.artisanId);
  const category = categories.find((c) => c.id === product.categoryId);
  const saved = wishlistIds.includes(product.id);

  return (
    <article className="archive-card group flex flex-col p-2.5">
      <div className="relative aspect-[4/3] overflow-hidden bg-parchment border border-ink/25">
        <Link href={`/product/${product.passportCode}`} className="block w-full h-full">
          <img
            src={assetPath(product.images[0] || "/images/chikankari.jpg")}
            alt={lang === "en" ? product.titleEn : product.titleHi}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        {/* Archival plate number / passport tag */}
        <span className="absolute top-2.5 left-2.5 font-mono text-[10px] tracking-[0.12em] bg-cream/95 border border-ink/60 shadow-[1.5px_1.5px_0_rgba(36,29,23,0.18)] px-2 py-0.5 text-ink inline-flex items-center gap-1">
          <QrCode className="w-2.5 h-2.5 text-terracotta" />
          {product.passportCode}
        </span>

        {/* Wishlist button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-2.5 right-2.5 p-1.5 bg-cream/95 border border-ink/50 shadow-[1.5px_1.5px_0_rgba(36,29,23,0.16)] transition-colors ${
            saved ? "text-terracotta border-terracotta" : "text-sepia hover:text-terracotta"
          }`}
          aria-label="Save to wishlist"
        >
          <Heart className={`w-3.5 h-3.5 ${saved ? "fill-terracotta" : ""}`} />
        </button>

        {product.status === "sold_out" && (
          <div className="absolute inset-0 bg-ink/50 flex items-center justify-center">
            <span className="bg-cream border border-ink px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-ink shadow-[2px_2px_0_rgba(36,29,23,0.4)]">
              {lang === "en" ? "Sold Out" : "स्टॉक समाप्त"}
            </span>
          </div>
        )}
      </div>

      <div className="pt-3.5 px-1.5 pb-1 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-dashed border-ink/20">
          <span className="text-[10px] uppercase tracking-[0.16em] text-terracotta font-bold">
            {typeof index === "number" ? `Pl. ${String(index + 1).padStart(2, "0")} · ` : ""}
            {category ? (lang === "en" ? category.nameEn : category.nameHi) : "Craft"}
          </span>
          <span className="text-[11px] text-sepia inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-terracotta/80" />
            {product.originDistrict}
            {typeof distanceKm === "number" && (
              <span className="font-mono text-[10px] text-ink">
                · {distanceKm === 0 ? "Local" : `${distanceKm} km`}
              </span>
            )}
          </span>
        </div>

        <Link
          href={`/product/${product.passportCode}`}
          className="font-serif text-[19px] font-bold leading-snug text-ink group-hover:text-terracotta transition-colors line-clamp-2 mt-2.5"
        >
          {lang === "en" ? product.titleEn : product.titleHi}
        </Link>

        {artisan && (
          <p className="text-xs italic font-serif text-sepia mt-1">
            {lang === "en" ? "by " : "निर्माता: "}
            {artisan.businessName}
          </p>
        )}

        <div className="mt-auto pt-3.5 border-t border-ink/15 flex items-center justify-between gap-2">
          <span className="font-serif text-xl font-bold text-ink">
            {formatINR(product.priceInr)}
          </span>
          <ProvenanceBadge tier={product.provenanceTier} lang={lang} compact />
        </div>
      </div>
    </article>
  );
}
