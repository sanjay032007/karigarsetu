"use client";

import React from "react";
import Link from "next/link";
import { MapPin, ShieldCheck, Clock, ArrowRight, Feather } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useKarigar } from "@/components/KarigarContext";

export default function ArtisansPage() {
  const { lang, artisans, categories, products } = useKarigar();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 flex-1 w-full">
        <div className="mb-10">
          <span className="editorial-kicker mb-2">
            {lang === "en" ? "Registered Workshops" : "पंजीकृत कार्यशालाएँ"}
          </span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold text-ink mt-1">
            {lang === "en" ? "The Karigars of Uttar Pradesh" : "उत्तर प्रदेश के कारीगर"}
          </h1>
          <p className="text-sm font-serif italic text-sepia mt-2 max-w-2xl">
            {lang === "en"
              ? "Private home addresses and phone numbers are never publicly displayed."
              : "कारीगरों का निजी पता या फ़ोन नंबर कभी सार्वजनिक नहीं किया जाता।"}
          </p>
        </div>

        {artisans.length === 0 ? (
          <div className="vintage-frame plate-corners p-12 text-center max-w-2xl mx-auto">
            <Feather className="w-8 h-8 text-terracotta mx-auto mb-3" />
            <h2 className="font-serif text-2xl font-bold text-ink">
              {lang === "en" ? "No artisans registered yet" : "अभी कोई कारीगर पंजीकृत नहीं है"}
            </h2>
            <p className="text-sm font-serif italic text-sepia mt-2">
              {lang === "en"
                ? "Be the first workshop to join the Uttar Pradesh Heritage Craft Ledger."
                : "उत्तर प्रदेश विरासत शिल्प संग्रह में जुड़ने वाले पहले कारीगर बनें।"}
            </p>
            <Link href="/artisan?tab=register" className="btn-letterpress mt-5">
              {lang === "en" ? "Join as an Artisan" : "कारीगर के रूप में जुड़ें"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {artisans.map((artisan) => {
              const cat = categories.find((c) => c.id === artisan.craftCategoryId);
              const artisanProducts = products.filter(
                (p) => p.artisanId === artisan.id && p.status === "published"
              );
              return (
                <div key={artisan.id} className="archive-card p-6 flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-14 h-14 bg-parchment border border-ink flex items-center justify-center font-serif text-2xl font-bold text-terracotta">
                      {artisan.name.charAt(0)}
                    </div>
                    {artisan.verificationStatus === "approved" ? (
                      <span className="stamp-badge text-mehendi border-mehendi/70 bg-mehendi/5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {lang === "en" ? "Verified Maker" : "सत्यापित"}
                      </span>
                    ) : (
                      <span className="stamp-badge text-[#9B5C0F] border-marigold bg-marigold/10">
                        <Clock className="w-3.5 h-3.5" />
                        {artisan.verificationStatus}
                      </span>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-ink">{artisan.name}</h2>
                  <p className="text-sm font-serif italic text-terracotta">{artisan.businessName}</p>
                  {artisan.cooperative && (
                    <p className="text-[11px] uppercase tracking-wider text-indigo mt-1">{artisan.cooperative}</p>
                  )}
                  <p className="text-sm text-sepia mt-3 leading-relaxed">
                    {lang === "en" ? artisan.storyEn : artisan.storyHi}
                  </p>
                  <div className="mt-4 pt-4 border-t border-dashed border-ink/20 text-xs text-sepia space-y-1">
                    <p className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-terracotta" />
                      {artisan.city}, {artisan.district} · UP
                    </p>
                    <p>
                      <strong className="text-ink">{lang === "en" ? "Craft:" : "शिल्प:"}</strong>{" "}
                      {cat ? (lang === "en" ? cat.nameEn : cat.nameHi) : "—"} · {artisan.experienceYears} yrs
                    </p>
                  </div>
                  {artisanProducts.length > 0 && (
                    <div className="mt-4 pt-3 border-t border-ink/15">
                      <Link
                        href={`/product/${artisanProducts[0].passportCode}`}
                        className="text-xs font-bold uppercase tracking-wider text-terracotta hover:underline inline-flex items-center gap-1"
                      >
                        View {artisanProducts.length} published listing(s)
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
