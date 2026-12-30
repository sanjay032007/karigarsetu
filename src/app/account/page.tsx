"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, MessageSquare, User, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useKarigar } from "@/components/KarigarContext";

export default function CustomerAccountPage() {
  const {
    lang,
    products,
    enquiries,
    wishlistIds,
    recentlyViewedIds,
    customerName,
    setCustomerName,
    replyEnquiry,
  } = useKarigar();

  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const wishlisted = products.filter((p) => wishlistIds.includes(p.id));
  const viewed = recentlyViewedIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean) as typeof products;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 flex-1 w-full space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-sand pb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.15em] text-terracotta font-semibold">
              {lang === "en" ? "Customer Dashboard" : "ग्राहक डैशबोर्ड"}
            </p>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-1">
              {customerName
                ? lang === "en"
                  ? `Namaste, ${customerName}`
                  : `नमस्ते, ${customerName}`
                : lang === "en"
                ? "My Account"
                : "मेरा खाता"}
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-ivory border border-ink/25 px-3 py-2">
            <User className="w-4 h-4 text-terracotta" />
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder={lang === "en" ? "Enter your name" : "अपना नाम दर्ज करें"}
              className="bg-transparent text-xs font-medium text-ink focus:outline-none w-44"
              aria-label="Update display name"
            />
          </div>
        </div>

        {/* My Enquiries */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink mb-4 inline-flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-terracotta" />
            {lang === "en" ? `My Enquiries (${enquiries.length})` : `मेरे संदेश (${enquiries.length})`}
          </h2>
          <div className="space-y-4">
            {enquiries.map((enq) => {
              const prod = products.find((p) => p.id === enq.productId);
              return (
                <div key={enq.id} className="bg-ivory border border-ink/20 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sand">
                    <div>
                      <Link
                        href={`/product/${prod?.passportCode || ""}`}
                        className="font-serif text-lg font-bold text-ink hover:text-terracotta"
                      >
                        {prod ? (lang === "en" ? prod.titleEn : prod.titleHi) : "Product"}
                      </Link>
                      <p className="text-xs text-sepia">
                        {enq.customerName} · {enq.customerCity}
                      </p>
                    </div>
                    <span
                      className={`stamp-badge ${
                        enq.status === "replied"
                          ? "text-mehendi border-mehendi bg-mehendi/5"
                          : "text-[#9B5C0F] border-marigold bg-marigold/10"
                      }`}
                    >
                      {enq.status}
                    </span>
                  </div>
                  <div className="py-3 space-y-2.5">
                    {enq.messages.map((m) => (
                      <div
                        key={m.id}
                        className={`p-3 text-xs border ${
                          m.sender === "artisan"
                            ? "bg-parchment border-terracotta/35 ml-6"
                            : "bg-ivory border-sand mr-6"
                        }`}
                      >
                        <div className="flex justify-between mb-1 text-[10px] uppercase tracking-wider text-sepia">
                          <strong className="text-ink">{m.senderName} ({m.sender})</strong>
                          <span className="font-mono">{m.timestamp}</span>
                        </div>
                        <p className="text-ink leading-relaxed">{m.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-2">
                    <input
                      value={replyText[enq.id] || ""}
                      onChange={(e) => setReplyText({ ...replyText, [enq.id]: e.target.value })}
                      placeholder={lang === "en" ? "Send follow-up reply..." : "अगला संदेश लिखें..."}
                      className="flex-1 px-3 py-2 text-xs bg-parchment border border-ink/25"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const txt = (replyText[enq.id] || "").trim();
                        if (!txt) return;
                        replyEnquiry(enq.id, "customer", customerName, txt);
                        setReplyText({ ...replyText, [enq.id]: "" });
                      }}
                      className="px-4 py-2 bg-ink text-ivory text-xs font-semibold hover:bg-terracotta"
                    >
                      {lang === "en" ? "Reply" : "भेजें"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Wishlist */}
        <section>
          <h2 className="font-serif text-2xl font-bold text-ink mb-4 inline-flex items-center gap-2">
            <Heart className="w-5 h-5 text-terracotta" />
            {lang === "en" ? `Saved Wishlist (${wishlisted.length})` : `पसंदीदा उत्पाद (${wishlisted.length})`}
          </h2>
          {wishlisted.length === 0 ? (
            <p className="text-sm text-sepia">
              No saved products yet. <Link href="/products" className="text-terracotta underline">Browse crafts</Link>
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlisted.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>

        {/* Recently Viewed */}
        {viewed.length > 0 && (
          <section>
            <h2 className="font-serif text-2xl font-bold text-ink mb-4 inline-flex items-center gap-2">
              <Clock className="w-5 h-5 text-sepia" />
              {lang === "en" ? "Recently Viewed" : "हाल ही में देखे गए"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {viewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
