"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  MapPin,
  MessageSquare,
  QrCode,
  Share2,
  ShieldCheck,
  Star,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Flag,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProvenanceBadge } from "@/components/ProvenanceBadge";
import { QrCodeCanvas } from "@/components/QrCodeCanvas";
import { ProductCard } from "@/components/ProductCard";
import { useKarigar } from "@/components/KarigarContext";
import { formatINR, t } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";

export default function ProductPassportPage() {
  const params = useParams();
  const code = String(params?.code || "").toUpperCase();

  const {
    lang,
    products,
    artisans,
    categories,
    reviews,
    wishlistIds,
    toggleWishlist,
    markViewed,
    sendEnquiry,
    addReview,
    reportListing,
    incrementScanCount,
    customerName,
  } = useKarigar();

  const product = products.find(
    (p) => p.passportCode.toUpperCase() === code || p.id === code
  );
  const artisan = product ? artisans.find((a) => a.id === product.artisanId) : undefined;
  const category = product ? categories.find((c) => c.id === product.categoryId) : undefined;
  const productReviews = product ? reviews.filter((r) => r.productId === product.id) : [];
  const related = product
    ? products
        .filter((p) => p.id !== product.id && p.status === "published")
        .slice(0, 3)
    : [];

  const [showEnquiry, setShowEnquiry] = useState(false);
  const [enqName, setEnqName] = useState(customerName);
  const [enqCity, setEnqCity] = useState("");
  const [enqText, setEnqText] = useState("");
  const [enqSent, setEnqSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reportDone, setReportDone] = useState(false);

  useEffect(() => {
    if (product) {
      markViewed(product.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-20 text-center flex-1">
          <p className="font-mono text-xs uppercase tracking-widest text-terracotta">404 Passport Not Found</p>
          <h1 className="font-serif text-3xl font-bold text-ink mt-2">
            No listing found for code {code}
          </h1>
          <Link
            href="/products"
            className="inline-block mt-6 px-5 py-2.5 bg-ink text-ivory text-sm font-medium"
          >
            Browse Marketplace
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const saved = wishlistIds.includes(product.id);
  const passportUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/product/${product.passportCode}`
      : `https://karigarsetu.in/product/${product.passportCode}`;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(passportUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSendEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enqText.trim()) return;
    sendEnquiry(product.id, enqName, enqCity, enqText.trim());
    setEnqSent(true);
    setEnqText("");
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revComment.trim()) return;
    addReview(product.id, customerName || "Anonymous Buyer", revRating, revComment.trim());
    setRevComment("");
  };

  const handleReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportReason.trim()) return;
    reportListing(product.id, reportReason.trim(), customerName || "Buyer");
    setReportDone(true);
    setReportReason("");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 flex-1 w-full">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-sepia hover:text-ink mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {lang === "en" ? "Back to Catalogue" : "सूची पर वापस जाएं"}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* LEFT: Photo + Specifications */}
          <div className="lg:col-span-7 space-y-6">
            <div className="vintage-frame bg-ivory p-3">
              <div className="aspect-[4/3] overflow-hidden bg-sand/40 relative">
                <img
                  src={assetPath(product.images[0] || "/images/chikankari.jpg")}
                  alt={lang === "en" ? product.titleEn : product.titleHi}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 font-mono text-xs bg-ivory/95 border border-ink/30 px-2.5 py-1 text-ink">
                  {product.passportCode}
                </span>
              </div>
            </div>

            {/* Wabi-sabi / Handcrafted Note */}
            <div className="bg-ivory border-l-4 border-terracotta px-4 py-3 text-xs text-sepia italic leading-relaxed">
              {t(lang, "handcraftedNote")}
            </div>

            {/* Archival Specifications Ledger */}
            <div className="bg-ivory border border-ink/20 p-6">
              <h2 className="font-serif text-xl font-bold text-ink border-b border-sand pb-3 mb-4">
                {lang === "en" ? "Craft Specification & Making Process" : "शिल्प विवरण एवं निर्माण प्रक्रिया"}
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Craft Category" : "शिल्प श्रेणी"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {category ? (lang === "en" ? category.nameEn : category.nameHi) : "—"}
                    {category?.giTagged && (
                      <span className="ml-2 text-[10px] font-mono bg-marigold/15 text-[#9B5C0F] px-1.5 py-0.5">
                        GI Tagged
                      </span>
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Origin" : "उत्पत्ति स्थान"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {product.originDistrict}, {product.originState}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Materials Used" : "उपयोग की गई सामग्री"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {lang === "en" ? product.materialsEn : product.materialsHi}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Size / Dimensions" : "आकार / माप"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">{product.sizeOrDimension}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Manufacturing Method" : "निर्माण विधि"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {lang === "en" ? product.manufacturingMethodEn : product.manufacturingMethodHi}{" "}
                    <span className="text-xs text-mehendi font-semibold ml-1">
                      ({product.craftDeclaration === "handcrafted"
                        ? lang === "en" ? "Handcrafted" : "हस्तनिर्मित"
                        : lang === "en" ? "Machine-Assisted" : "मशीन-सहायक"})
                    </span>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Time to Craft" : "निर्माण अवधि"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5 inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-terracotta" />
                    {product.daysToCraft} {lang === "en" ? "days" : "दिन"}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-sepia">
                    {lang === "en" ? "Availability" : "उपलब्धता"}
                  </dt>
                  <dd className="font-medium text-ink mt-0.5">
                    {product.stockQty > 0
                      ? `${product.stockQty} ${lang === "en" ? "in stock" : "उपलब्ध"}`
                      : lang === "en" ? "Sold Out" : "स्टॉक समाप्त"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* RIGHT: Sticky Purchase/Enquiry + Printable QR Product Passport */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-ivory border border-ink/25 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <ProvenanceBadge tier={product.provenanceTier} lang={lang} />
                <span className="text-[11px] font-mono text-sepia">
                  {product.scanCount} {lang === "en" ? "passport scans" : "स्कैन"}
                </span>
              </div>

              <h1 className="font-serif text-3xl font-bold text-ink leading-tight">
                {lang === "en" ? product.titleEn : product.titleHi}
              </h1>

              <p className="text-2xl font-serif font-bold text-terracotta mt-3">
                {formatINR(product.priceInr)}
                <span className="text-xs font-sans font-normal text-sepia ml-2">
                  {lang === "en" ? "Artisan's direct asking price" : "कारीगर का सीधा मूल्य"}
                </span>
              </p>

              <p className="text-sm text-sepia mt-4 leading-relaxed">
                {lang === "en" ? product.descriptionEn : product.descriptionHi}
              </p>

              {/* Direct Actions */}
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowEnquiry(true);
                    setEnqSent(false);
                  }}
                  className="w-full py-3 bg-terracotta text-ivory text-sm font-semibold tracking-wide hover:bg-terracotta-dark transition-colors inline-flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  {t(lang, "contactArtisan")}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={`py-2.5 border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                      saved
                        ? "border-terracotta text-terracotta bg-terracotta/5"
                        : "border-ink/30 text-ink hover:border-ink"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${saved ? "fill-terracotta" : ""}`} />
                    {saved ? t(lang, "savedWishlist") : t(lang, "saveWishlist")}
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="py-2.5 border border-ink/30 text-ink hover:border-ink text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {copied ? (lang === "en" ? "Link Copied!" : "लिंक कॉपी हुआ!") : t(lang, "shareProduct")}
                  </button>
                </div>
              </div>

              {/* Enquiry Form Inline Drawer */}
              {showEnquiry && (
                <div className="mt-5 pt-5 border-t border-dashed border-ink/25">
                  {enqSent ? (
                    <div className="p-4 bg-mehendi/10 border border-mehendi/40 text-sm text-ink">
                      <p className="font-semibold inline-flex items-center gap-1.5 text-mehendi">
                        <CheckCircle2 className="w-4 h-4" />
                        {lang === "en" ? "Enquiry sent to artisan!" : "संदेश कारीगर को भेजा गया!"}
                      </p>
                      <p className="text-xs text-sepia mt-1">
                        {lang === "en"
                          ? "Check 'My Account' to see replies or switch to the Artisan Portal to reply as the maker."
                          : "उत्तर देखने के लिए 'मेरा खाता' देखें या कारीगर पोर्टल में जाकर उत्तर दें।"}
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSendEnquiry} className="space-y-3">
                      <h3 className="font-serif text-base font-bold text-ink">
                        {lang === "en" ? "Direct Message to Maker" : "कारीगर को सीधा संदेश"}
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          required
                          value={enqName}
                          onChange={(e) => setEnqName(e.target.value)}
                          placeholder={lang === "en" ? "Your name" : "आपका नाम"}
                          className="px-3 py-2 text-xs bg-parchment border border-ink/30 focus:outline-none focus:border-ink"
                        />
                        <input
                          value={enqCity}
                          onChange={(e) => setEnqCity(e.target.value)}
                          placeholder={lang === "en" ? "Your city" : "आपका शहर"}
                          className="px-3 py-2 text-xs bg-parchment border border-ink/30 focus:outline-none focus:border-ink"
                        />
                      </div>
                      <textarea
                        required
                        rows={3}
                        value={enqText}
                        onChange={(e) => setEnqText(e.target.value)}
                        placeholder={
                          lang === "en"
                            ? "Ask about custom color, size, pickup or shipping..."
                            : "रंग, आकार या डिलीवरी के बारे में पूछें..."
                        }
                        className="w-full px-3 py-2 text-xs bg-parchment border border-ink/30 focus:outline-none focus:border-ink"
                      />
                      <button
                        type="submit"
                        className="w-full py-2 bg-ink text-ivory text-xs font-semibold hover:bg-terracotta transition-colors"
                      >
                        {lang === "en" ? "Send Enquiry" : "संदेश भेजें"}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {/* Artisan Profile Spotlight */}
              {artisan && (
                <div className="mt-6 pt-5 border-t border-sand flex items-start gap-3">
                  <div className="w-11 h-11 bg-parchment border border-ink/30 flex items-center justify-center font-serif text-xl font-bold text-terracotta shrink-0">
                    {artisan.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-widest text-sepia">
                      {lang === "en" ? "Meet the Artisan" : "कारीगर परिचय"}
                    </p>
                    <p className="font-serif text-base font-bold text-ink">{artisan.name}</p>
                    <p className="text-xs text-terracotta">{artisan.businessName}</p>
                    <p className="text-xs text-sepia inline-flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" />
                      {artisan.city}, {artisan.district}
                    </p>
                    {artisan.whatsappOptIn && artisan.whatsappNumber && (
                      <p className="text-[11px] text-mehendi font-medium mt-1">
                        Optional WhatsApp opted-in: {artisan.whatsappNumber}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* PRINTABLE QR PRODUCT PASSPORT CARD */}
            <div className="printable-passport bg-parchment vintage-frame p-6 text-center">
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] text-indigo font-semibold">
                <QrCode className="w-3.5 h-3.5" />
                KARIGARSETU PRODUCT PASSPORT
              </div>
              <h2 className="font-serif text-xl font-bold text-ink mt-1">
                {lang === "en" ? product.titleEn : product.titleHi}
              </h2>
              <p className="text-xs text-sepia mb-4">
                {product.originDistrict}, Uttar Pradesh · {formatINR(product.priceInr)}
              </p>

              <QrCodeCanvas
                value={passportUrl}
                size={156}
                label={product.passportCode}
                showActions
              />

              <p className="font-mono text-sm font-bold tracking-[0.18em] text-ink mt-4">
                {product.passportCode}
              </p>

              <button
                type="button"
                onClick={() => incrementScanCount(product.id)}
                className="mt-2 text-[11px] text-indigo underline hover:text-terracotta"
              >
                {lang === "en" ? "Simulate QR Scan (+1)" : "क्यूआर स्कैन रिकॉर्ड करें (+1)"}
              </button>

              {/* Transparent Provenance Status */}
              <div className="mt-4 pt-4 border-t border-dashed border-ink/25 text-left text-xs space-y-2">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-mehendi shrink-0 mt-0.5" />
                  <span>
                    <strong>1. {t(lang, "tierDeclared")}:</strong>{" "}
                    {lang === "en" ? "Origin & craft details submitted." : "उत्पत्ति व शिल्प विवरण दर्ज।"}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  {product.supportingDocSubmitted ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9B5C0F] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-sepia/60 shrink-0 mt-0.5" />
                  )}
                  <span>
                    <strong>2. {t(lang, "tierEvidence")}:</strong>{" "}
                    {product.supportingDocSubmitted
                      ? product.supportingDocNote || "Submitted"
                      : lang === "en" ? "Not submitted" : "संलग्न नहीं"}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  {product.provenanceTier === "platform_verified" ? (
                    <ShieldCheck className="w-3.5 h-3.5 text-indigo shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-sepia/60 shrink-0 mt-0.5" />
                  )}
                  <span>
                    <strong>3. {t(lang, "tierVerified")}:</strong>{" "}
                    {product.provenanceTier === "platform_verified"
                      ? lang === "en"
                        ? "Reviewed by KarigarSetu admin."
                        : "कारीगरसेतु एडमिन द्वारा सत्यापित।"
                      : lang === "en"
                      ? "Pending authorized review."
                      : "अधिकृत समीक्षा प्रतीक्षित।"}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[10px] text-sepia leading-snug">
                {lang === "en"
                  ? "A QR code links to this digital record — it does not automatically certify physical authenticity."
                  : "क्यूआर कोड केवल इस रिकॉर्ड से जोड़ता है — यह स्वतः प्रमाणिकता प्रमाणित नहीं करता।"}
              </p>
            </div>

            {/* Report listing link */}
            <div className="text-right">
              <button
                type="button"
                onClick={() => setShowReport((s) => !s)}
                className="text-xs text-sepia hover:text-terracotta inline-flex items-center gap-1"
              >
                <Flag className="w-3 h-3" />
                {lang === "en" ? "Report inaccurate listing" : "गलत जानकारी की रिपोर्ट करें"}
              </button>
              {showReport && (
                <form
                  onSubmit={handleReport}
                  className="mt-2 bg-ivory border border-ink/25 p-3 text-left space-y-2"
                >
                  {reportDone ? (
                    <p className="text-xs text-mehendi">
                      Thank you — submitted to Admin Moderation queue.
                    </p>
                  ) : (
                    <>
                      <input
                        required
                        value={reportReason}
                        onChange={(e) => setReportReason(e.target.value)}
                        placeholder="Describe concern..."
                        className="w-full px-2.5 py-1.5 text-xs bg-parchment border border-ink/25"
                      />
                      <button
                        type="submit"
                        className="text-xs px-3 py-1 bg-ink text-ivory"
                      >
                        Submit Report
                      </button>
                    </>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <section className="mt-14 pt-10 border-t border-sand grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-ink">
              {lang === "en" ? `Customer Reviews (${productReviews.length})` : `ग्राहक समीक्षाएँ (${productReviews.length})`}
            </h2>
            {productReviews.length === 0 ? (
              <p className="text-sm text-sepia">No reviews yet. Share your experience after connecting with the artisan.</p>
            ) : (
              productReviews.map((rev) => (
                <div key={rev.id} className="bg-ivory border border-ink/20 p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm text-ink">{rev.customerName}</span>
                    <span className="text-[11px] font-mono text-sepia">{rev.createdAt}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-marigold text-marigold" />
                    ))}
                  </div>
                  <p className="text-sm text-sepia leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
          <div className="lg:col-span-5">
            <form onSubmit={handleAddReview} className="bg-ivory border border-ink/20 p-5 space-y-3">
              <h3 className="font-serif text-lg font-bold text-ink">
                {lang === "en" ? "Leave a Review" : "समीक्षा लिखें"}
              </h3>
              <select
                value={revRating}
                onChange={(e) => setRevRating(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs bg-parchment border border-ink/25"
              >
                <option value={5}>5 Stars — Exceptional Craft</option>
                <option value={4}>4 Stars — Very Good</option>
                <option value={3}>3 Stars — Good</option>
              </select>
              <textarea
                required
                rows={3}
                value={revComment}
                onChange={(e) => setRevComment(e.target.value)}
                placeholder="Share your thoughts about the craft and maker..."
                className="w-full px-3 py-2 text-xs bg-parchment border border-ink/25"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-ink text-ivory text-xs font-semibold hover:bg-terracotta transition-colors"
              >
                {lang === "en" ? "Post Review" : "समीक्षा जोड़ें"}
              </button>
            </form>
          </div>
        </section>

        {/* Related Crafts */}
        {related.length > 0 && (
          <section className="mt-14 pt-10 border-t border-sand">
            <h2 className="font-serif text-2xl font-bold text-ink mb-6">
              {lang === "en" ? "More Handcrafted Works" : "अन्य हस्तनिर्मित उत्पाद"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((p) => (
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
