"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, SlidersHorizontal, Plus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LocationPicker } from "@/components/LocationPicker";
import { ProductCard } from "@/components/ProductCard";
import { useKarigar } from "@/components/KarigarContext";
import { UP_LOCATIONS, haversineKm } from "@/lib/up-data";

function ProductsInner() {
  const params = useSearchParams();
  const initialQ = params?.get("q") || "";
  const initialCat = params?.get("category") || "all";

  const { lang, products, categories, artisans, selectedLocation } = useKarigar();
  const [query, setQuery] = useState(initialQ);
  const [categorySlug, setCategorySlug] = useState(initialCat);
  const [tierFilter, setTierFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState<string>("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const limit = maxPrice ? Number(maxPrice) : Infinity;
    const list = products
      .filter((p) => p.status === "published" || p.status === "sold_out")
      .filter((p) => {
        if (categorySlug !== "all") {
          const cat = categories.find((c) => c.slug === categorySlug);
          if (cat && p.categoryId !== cat.id) return false;
        }
        if (tierFilter !== "all" && p.provenanceTier !== tierFilter) return false;
        if (p.priceInr > limit) return false;
        if (q) {
          const artisan = artisans.find((a) => a.id === p.artisanId);
          const hay = `${p.titleEn} ${p.titleHi} ${p.originDistrict} ${p.materialsEn} ${artisan?.businessName || ""} ${artisan?.name || ""}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .map((p) => {
        if (!selectedLocation) return { product: p, distanceKm: undefined };
        const origin = UP_LOCATIONS.find((l) => l.district === p.originDistrict);
        const distanceKm = origin
          ? p.originDistrict === selectedLocation.district
            ? 0
            : haversineKm(selectedLocation.lat, selectedLocation.lng, origin.lat, origin.lng)
          : undefined;
        return { product: p, distanceKm };
      });

    if (selectedLocation) {
      list.sort((a, b) => (a.distanceKm ?? 9999) - (b.distanceKm ?? 9999));
    }
    return list;
  }, [products, categories, artisans, query, categorySlug, tierFilter, maxPrice, selectedLocation]);

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 flex-1 w-full">
      <div className="mb-8">
        <span className="editorial-kicker mb-2">
          {lang === "en" ? "ODOP Craft Catalogue" : "ओडीओपी शिल्प सूची"}
        </span>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-ink mt-1">
          {lang === "en" ? "Handcrafted Treasures of Uttar Pradesh" : "उत्तर प्रदेश की हस्तनिर्मित कृतियाँ"}
        </h1>
      </div>

      <LocationPicker compact />

      <div className="mt-6 bg-ivory border border-ink/30 shadow-[2px_2px_0_rgba(36,29,23,0.08)] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-sepia absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={lang === "en" ? "Filter by craft, maker, district..." : "शिल्प, कारीगर या ज़िला खोजें..."}
            className="ledger-input pl-9 py-2 text-xs"
          />
        </div>
        <div className="md:col-span-3">
          <select
            value={categorySlug}
            onChange={(e) => setCategorySlug(e.target.value)}
            className="ledger-input py-2 text-xs"
          >
            <option value="all">{lang === "en" ? "All Craft Categories" : "सभी शिल्प श्रेणियाँ"}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {lang === "en" ? c.nameEn : c.nameHi} ({c.district})
              </option>
            ))}
          </select>
        </div>
        <div className="md:col-span-3">
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="ledger-input py-2 text-xs"
          >
            <option value="all">{lang === "en" ? "All Provenance Tiers" : "सभी सत्यापन स्तर"}</option>
            <option value="platform_verified">{lang === "en" ? "Platform Verified" : "प्लेटफ़ॉर्म सत्यापित"}</option>
            <option value="evidence_supplied">{lang === "en" ? "Evidence Supplied" : "दस्तावेज़ संलग्न"}</option>
            <option value="artisan_declared">{lang === "en" ? "Artisan Declared" : "कारीगर द्वारा घोषित"}</option>
          </select>
        </div>
        <div className="md:col-span-2 flex items-center gap-2">
          <SlidersHorizontal className="w-3.5 h-3.5 text-sepia shrink-0" />
          <input
            type="number"
            min={0}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="Max ₹"
            className="ledger-input py-2 text-xs font-mono"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 vintage-frame plate-corners p-12 text-center max-w-2xl mx-auto">
          <p className="font-serif text-2xl font-bold text-ink">
            {lang === "en" ? "No published crafts match yet" : "अभी कोई प्रकाशित उत्पाद नहीं मिला"}
          </p>
          <p className="text-sm font-serif italic text-sepia mt-2">
            {lang === "en"
              ? "Add a listing through the Artisan Portal and approve it in Admin Portal to publish it here."
              : "कारीगर पोर्टल से उत्पाद जोड़ें और एडमिन पोर्टल से प्रकाशित करें।"}
          </p>
          <Link href="/artisan?tab=add" className="btn-letterpress mt-5">
            <Plus className="w-3.5 h-3.5" />
            {lang === "en" ? "Add Craft Listing" : "नया उत्पाद जोड़ें"}
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(({ product, distanceKm }, i) => (
            <ProductCard key={product.id} product={product} distanceKm={distanceKm} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm text-sepia font-serif italic">Loading catalogue...</div>}>
        <ProductsInner />
      </Suspense>
      <Footer />
    </div>
  );
}
