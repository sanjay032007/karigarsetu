"use client";

import React from "react";
import Link from "next/link";
import { ShieldCheck, QrCode, Users, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useKarigar } from "@/components/KarigarContext";
import { assetPath } from "@/lib/asset";

export default function AboutPage() {
  const { lang } = useKarigar();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-5xl mx-auto px-4 md:px-6 py-12 flex-1 w-full">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.16em] text-terracotta font-semibold mb-2">
            {lang === "en" ? "About the Initiative" : "हमारा उद्देश्य"}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-ink">
            {lang === "en" ? "KarigarSetu — Our Craft, Our Pride" : "कारीगरसेतु — हमारा शिल्प, हमारा गर्व"}
          </h1>
          <p className="text-base text-sepia mt-4 max-w-2xl mx-auto leading-relaxed">
            {lang === "en"
              ? "A direct artisan-to-customer digital bridge celebrating the living craft traditions of Uttar Pradesh — without taking commissions or acting as a reseller."
              : "उत्तर प्रदेश की जीवंत शिल्प परंपराओं को समर्पित एक सीधा कारीगर-से-ग्राहक डिजिटल सेतु — बिना किसी कमीशन या मध्यस्थता के।"}
          </p>
        </div>

        <div className="vintage-frame bg-ivory p-6 md:p-10 mb-10 flex flex-col md:flex-row gap-8 items-center">
          <img
            src={assetPath("/images/up-doodle-loader.jpg")}
            alt="Uttar Pradesh heritage illustration"
            className="w-56 h-auto object-contain mix-blend-multiply shrink-0"
          />
          <div className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-ink">
              {lang === "en" ? "Built for Uttar Pradesh’s Karigars" : "उत्तर प्रदेश के कारीगरों के लिए निर्मित"}
            </h2>
            <p className="text-sm text-sepia leading-relaxed">
              {lang === "en"
                ? "From the shadow-work lanes of Chowk in Lucknow to the pit looms of Madanpura in Varanasi, the brass foundries of Moradabad, the glass furnaces of Firozabad, and the ceramic kilns of Khurja — KarigarSetu gives every workshop a digital identity, a scannable QR Product Passport, and direct buyer conversations."
                : "लखनऊ के चौक की चिकनकारी से लेकर वाराणसी के मदनपुरा के करघे, मुरादाबाद के पीतल कारखाने, फ़िरोज़ाबाद की कांच भट्टियाँ और खुर्जा की मिट्टी की परंपरा तक — कारीगरसेतु हर कार्यशाला को डिजिटल पहचान और सीधा बाज़ार देता है।"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-ivory border border-ink/20 p-6">
            <QrCode className="w-6 h-6 text-indigo mb-3" />
            <h3 className="font-serif text-xl font-bold text-ink">
              {lang === "en" ? "Honest Provenance Passports" : "ईमानदार उत्पत्ति पासपोर्ट"}
            </h3>
            <p className="text-sm text-sepia mt-2 leading-relaxed">
              {lang === "en"
                ? "A QR code does not automatically certify authenticity. We strictly separate Artisan Declared records, Evidence Supplied uploads, and Admin-checked Platform Verified seals."
                : "क्यूआर कोड अपने आप प्रमाणिकता तय नहीं करता। हम कारीगर घोषणा, दस्तावेज़ संलग्नता और एडमिन सत्यापन को स्पष्ट रूप से अलग दिखाते हैं।"}
            </p>
          </div>
          <div className="bg-ivory border border-ink/20 p-6">
            <Users className="w-6 h-6 text-terracotta mb-3" />
            <h3 className="font-serif text-xl font-bold text-ink">
              {lang === "en" ? "Zero Middlemen" : "कोई बिचौलिया नहीं"}
            </h3>
            <p className="text-sm text-sepia mt-2 leading-relaxed">
              {lang === "en"
                ? "Buyers discover products directly, message artisans through a safe enquiry inbox, and agree on customization, pricing, and delivery together."
                : "ग्राहक सीधे कारीगर से निजी इनबॉक्स के ज़रिए संवाद करते हैं और आपस में कीमत व डिलीवरी तय करते हैं।"}
            </p>
          </div>
          <div className="bg-ivory border border-ink/20 p-6">
            <MapPin className="w-6 h-6 text-terracotta mb-3" />
            <h3 className="font-serif text-xl font-bold text-ink">
              {lang === "en" ? "Privacy-First Location Discovery" : "निजता-प्रथम लोकेशन खोज"}
            </h3>
            <p className="text-sm text-sepia mt-2 leading-relaxed">
              {lang === "en"
                ? "Customers are never forced to share GPS — they can enter a PIN code or browse any of Uttar Pradesh’s districts freely."
                : "ग्राहकों को लोकेशन साझा करने के लिए बाध्य नहीं किया जाता — पिन कोड या ज़िले से आसानी से खोजें।"}
            </p>
          </div>
          <div className="bg-ivory border border-ink/20 p-6">
            <ShieldCheck className="w-6 h-6 text-mehendi mb-3" />
            <h3 className="font-serif text-xl font-bold text-ink">
              {lang === "en" ? "Admin Quality Moderation" : "एडमिन गुणवत्ता समीक्षा"}
            </h3>
            <p className="text-sm text-sepia mt-2 leading-relaxed">
              {lang === "en"
                ? "Administrators verify artisan applications, inspect uploaded craft evidence, and resolve reports with a transparent audit log."
                : "एडमिन कारीगर पंजीकरण और दस्तावेज़ों की जांच कर पारदर्शी ऑडिट लॉग रखते हैं।"}
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-terracotta text-ivory text-sm font-semibold hover:bg-terracotta-dark transition-colors"
          >
            {lang === "en" ? "Explore the Marketplace" : "बाज़ार देखें"}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
