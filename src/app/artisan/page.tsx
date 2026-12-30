"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  QrCode,
  MessageSquare,
  Package,
  LayoutDashboard,
  UserPlus,
  CheckCircle2,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QrCodeCanvas } from "@/components/QrCodeCanvas";
import { ProvenanceBadge } from "@/components/ProvenanceBadge";
import { useKarigar } from "@/components/KarigarContext";
import { formatINR } from "@/lib/i18n";
import { assetPath } from "@/lib/asset";
import { UP_LOCATIONS } from "@/lib/up-data";

type Tab = "overview" | "products" | "add" | "qr" | "enquiries" | "register";

function ArtisanPortalInner() {
  const params = useSearchParams();
  const requestedTab = (params?.get("tab") as Tab) || "";

  const {
    lang,
    artisans,
    activeArtisanId,
    setActiveArtisanId,
    categories,
    products,
    enquiries,
    registerArtisan,
    addProduct,
    updateProductStatus,
    updateProductStock,
    replyEnquiry,
  } = useKarigar();

  const activeArtisan = artisans.find((a) => a.id === activeArtisanId) || artisans[0];
  const defaultTab: Tab = requestedTab || (activeArtisan ? "overview" : "register");
  const [tab, setTab] = useState<Tab>(defaultTab);

  const myProducts = activeArtisan ? products.filter((p) => p.artisanId === activeArtisan.id) : [];
  const myEnquiries = activeArtisan ? enquiries.filter((e) => e.artisanId === activeArtisan.id) : [];

  // 5-Step Add Product Wizard — STRICTLY NO DEFAULT PREFILLED VALUES
  const [step, setStep] = useState(1);
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [catId, setCatId] = useState("");
  const [descEn, setDescEn] = useState("");
  const [imageChoice, setImageChoice] = useState("");
  const [materials, setMaterials] = useState("");
  const [method, setMethod] = useState("");
  const [declaration, setDeclaration] = useState<"" | "handcrafted" | "machine_assisted">("");
  const [district, setDistrict] = useState("");
  const [daysToCraft, setDaysToCraft] = useState("");
  const [priceInr, setPriceInr] = useState("");
  const [stockQty, setStockQty] = useState("");
  const [sizeOrDim, setSizeOrDim] = useState("");
  const [docAttached, setDocAttached] = useState(false);
  const [docNote, setDocNote] = useState("");
  const [formError, setFormError] = useState("");
  const [createdCode, setCreatedCode] = useState<string | null>(null);

  // Registration Form — STRICTLY EMPTY
  const [regName, setRegName] = useState("");
  const [regBusiness, setRegBusiness] = useState("");
  const [regCat, setRegCat] = useState("");
  const [regDistrict, setRegDistrict] = useState("");
  const [regCity, setRegCity] = useState("");
  const [regPin, setRegPin] = useState("");
  const [regExp, setRegExp] = useState("");
  const [regCoop, setRegCoop] = useState("");
  const [regStory, setRegStory] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const resetWizard = () => {
    setStep(1);
    setTitleEn("");
    setTitleHi("");
    setCatId("");
    setDescEn("");
    setImageChoice("");
    setMaterials("");
    setMethod("");
    setDeclaration("");
    setDistrict("");
    setDaysToCraft("");
    setPriceInr("");
    setStockQty("");
    setSizeOrDim("");
    setDocAttached(false);
    setDocNote("");
    setFormError("");
  };

  const handleCreateProduct = () => {
    if (!activeArtisan) {
      setFormError("Please register an artisan profile first.");
      return;
    }
    if (!titleEn.trim() || !catId || !district || !priceInr || !stockQty) {
      setFormError("Please fill required fields: Name, Category, District, Price, and Quantity.");
      return;
    }
    const newProd = addProduct({
      artisanId: activeArtisan.id,
      categoryId: catId,
      titleEn: titleEn.trim(),
      titleHi: titleHi.trim() || titleEn.trim(),
      descriptionEn: descEn.trim(),
      descriptionHi: descEn.trim(),
      priceInr: Number(priceInr),
      stockQty: Number(stockQty),
      sizeOrDimension: sizeOrDim.trim(),
      materialsEn: materials.trim(),
      materialsHi: materials.trim(),
      manufacturingMethodEn: method.trim(),
      manufacturingMethodHi: method.trim(),
      craftDeclaration: declaration === "machine_assisted" ? "machine_assisted" : "handcrafted",
      originDistrict: district,
      originState: "Uttar Pradesh",
      status: "pending_review",
      provenanceTier: docAttached ? "evidence_supplied" : "artisan_declared",
      daysToCraft: Number(daysToCraft) || 1,
      supportingDocSubmitted: docAttached,
      supportingDocNote: docAttached ? docNote.trim() : undefined,
      images: imageChoice ? [imageChoice] : ["/images/chikankari.jpg"],
      featured: false,
    });
    setCreatedCode(newProd.passportCode);
    resetWizard();
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    registerArtisan({
      name: regName.trim(),
      businessName: regBusiness.trim(),
      craftCategoryId: regCat,
      district: regDistrict,
      city: regCity.trim(),
      pinCode: regPin.trim(),
      experienceYears: Number(regExp) || 0,
      cooperative: regCoop.trim() || undefined,
      storyEn: regStory.trim(),
      storyHi: regStory.trim(),
      whatsappOptIn: false,
    });
    setRegName("");
    setRegBusiness("");
    setRegCat("");
    setRegDistrict("");
    setRegCity("");
    setRegPin("");
    setRegExp("");
    setRegCoop("");
    setRegStory("");
    setRegSuccess(true);
    setTab("overview");
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "overview", label: lang === "en" ? "Overview" : "सारांश", icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: "products", label: lang === "en" ? "My Products" : "मेरे उत्पाद", icon: <Package className="w-3.5 h-3.5" /> },
    { id: "add", label: lang === "en" ? "+ Add Product" : "+ नया उत्पाद", icon: <Plus className="w-3.5 h-3.5" /> },
    { id: "qr", label: lang === "en" ? "QR Passports" : "क्यूआर पासपोर्ट", icon: <QrCode className="w-3.5 h-3.5" /> },
    { id: "enquiries", label: lang === "en" ? `Enquiries (${myEnquiries.length})` : `संदेश (${myEnquiries.length})`, icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: "register", label: lang === "en" ? "Register" : "पंजीकरण", icon: <UserPlus className="w-3.5 h-3.5" /> },
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 flex-1 w-full">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-ink/20 pb-6">
        <div>
          <span className="editorial-kicker mb-2">
            {lang === "en" ? "Artisan Portal" : "कारीगर पोर्टल"}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-1">
            {activeArtisan
              ? lang === "en"
                ? `Namaste, ${activeArtisan.name}`
                : `नमस्ते, ${activeArtisan.name}`
              : lang === "en"
              ? "Register Your Workshop"
              : "अपनी कार्यशाला पंजीकृत करें"}
          </h1>
          {activeArtisan && (
            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-sepia">
              <span>{activeArtisan.businessName} · {activeArtisan.district}</span>
              {activeArtisan.verificationStatus === "approved" ? (
                <span className="stamp-badge text-mehendi border-mehendi/70 bg-mehendi/5 text-[9.5px]">
                  <ShieldCheck className="w-3 h-3" /> Verified Artisan
                </span>
              ) : (
                <span className="stamp-badge text-[#9B5C0F] border-marigold bg-marigold/10 text-[9.5px]">
                  <Clock className="w-3 h-3" /> {activeArtisan.verificationStatus}
                </span>
              )}
            </div>
          )}
        </div>

        {artisans.length > 0 && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-sepia">{lang === "en" ? "Account:" : "खाता:"}</span>
            <select
              value={activeArtisan?.id || ""}
              onChange={(e) => setActiveArtisanId(e.target.value)}
              className="ledger-input w-auto py-1.5 text-xs"
            >
              {artisans.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} — {a.district} ({a.verificationStatus})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {regSuccess && (
        <div className="mt-5 p-4 bg-mehendi/10 border border-mehendi text-xs text-ink flex items-center justify-between">
          <span>
            <CheckCircle2 className="w-4 h-4 text-mehendi inline mr-1.5" />
            Artisan registered! Verification remains <strong>Pending</strong> until reviewed in the Admin Portal.
          </span>
          <button onClick={() => setRegSuccess(false)} className="underline">Dismiss</button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2.5 mt-6 pb-4 border-b border-dashed border-ink/25">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setTab(item.id);
              setCreatedCode(null);
              setFormError("");
            }}
            className={tab === item.id ? "btn-ink py-2 px-3.5" : "btn-archive py-2 px-3.5"}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>

      {/* OVERVIEW */}
      {tab === "overview" && (
        <div className="mt-8 space-y-8">
          {!activeArtisan ? (
            <div className="vintage-frame plate-corners p-10 text-center max-w-xl mx-auto">
              <UserPlus className="w-8 h-8 text-terracotta mx-auto mb-3" />
              <h2 className="font-serif text-2xl font-bold text-ink">No artisan registered yet</h2>
              <p className="text-sm font-serif italic text-sepia mt-2">
                Create your workshop profile first to list crafts and generate QR Product Passports.
              </p>
              <button onClick={() => setTab("register")} className="btn-letterpress mt-5">
                Register Artisan Profile
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  { label: lang === "en" ? "Products Listed" : "कुल उत्पाद", value: myProducts.length },
                  { label: lang === "en" ? "Customer Enquiries" : "ग्राहक संदेश", value: myEnquiries.length },
                  { label: lang === "en" ? "Published Live" : "प्रकाशित उत्पाद", value: myProducts.filter((p) => p.status === "published").length },
                  { label: lang === "en" ? "QR Passports Issued" : "जारी क्यूआर", value: myProducts.length },
                ].map((stat) => (
                  <div key={stat.label} className="archive-card p-5">
                    <p className="font-serif text-3xl font-bold text-ink">{stat.value}</p>
                    <p className="text-[11px] uppercase tracking-[0.12em] text-sepia mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="vintage-frame plate-corners p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-serif text-xl font-bold text-ink">
                    {lang === "en" ? "Publish a new craft piece" : "नया हस्तनिर्मित उत्पाद जोड़ें"}
                  </h2>
                  <p className="text-xs text-sepia mt-1 font-serif italic">
                    5-step guided ledger entry · assigns a permanent QR Product Passport automatically.
                  </p>
                </div>
                <button onClick={() => setTab("add")} className="btn-letterpress shrink-0">
                  + {lang === "en" ? "Add New Product" : "नया उत्पाद जोड़ें"}
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* MY PRODUCTS */}
      {tab === "products" && (
        <div className="mt-8 space-y-4">
          {myProducts.length === 0 ? (
            <div className="vintage-frame p-10 text-center">
              <p className="font-serif italic text-sepia">No products listed yet.</p>
              <button onClick={() => setTab(activeArtisan ? "add" : "register")} className="btn-letterpress mt-4">
                {activeArtisan ? "+ Add First Product" : "Register Artisan First"}
              </button>
            </div>
          ) : (
            myProducts.map((p) => (
              <div key={p.id} className="archive-card p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                <div className="flex gap-4 items-center">
                  <img
                    src={assetPath(p.images[0])}
                    alt={p.titleEn}
                    className="w-20 h-16 object-cover border border-ink/25 shrink-0"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Link href={`/product/${p.passportCode}`} className="font-serif text-lg font-bold text-ink hover:text-terracotta">
                        {lang === "en" ? p.titleEn : p.titleHi}
                      </Link>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 border border-ink/30 bg-parchment">
                        {p.passportCode}
                      </span>
                    </div>
                    <p className="text-xs text-sepia mt-0.5">
                      {formatINR(p.priceInr)} · {p.originDistrict} · Status:{" "}
                      <strong className="uppercase text-ink">{p.status.replace("_", " ")}</strong>
                    </p>
                    <div className="mt-1.5">
                      <ProvenanceBadge tier={p.provenanceTier} lang={lang} compact />
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <div className="flex items-center border border-ink/35 bg-parchment">
                    <button onClick={() => updateProductStock(p.id, p.stockQty - 1)} className="px-2.5 py-1 hover:bg-sand">−</button>
                    <span className="px-2.5 font-mono text-[11px]">{p.stockQty} qty</span>
                    <button onClick={() => updateProductStock(p.id, p.stockQty + 1)} className="px-2.5 py-1 hover:bg-sand">+</button>
                  </div>
                  <select
                    value={p.status}
                    onChange={(e) => updateProductStatus(p.id, e.target.value as typeof p.status)}
                    className="ledger-input w-auto py-1.5 text-xs"
                  >
                    <option value="draft">Draft</option>
                    <option value="pending_review">Pending Review</option>
                    <option value="published">Published</option>
                    <option value="paused">Paused</option>
                    <option value="sold_out">Sold Out</option>
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* 5-STEP ADD PRODUCT WIZARD — ZERO DEFAULT VALUES */}
      {tab === "add" && (
        <div className="mt-8 max-w-2xl mx-auto">
          {!activeArtisan ? (
            <div className="vintage-frame p-10 text-center">
              <h2 className="font-serif text-xl font-bold text-ink">Register your workshop first</h2>
              <p className="text-sm text-sepia mt-2">Every listing must belong to a registered artisan profile.</p>
              <button onClick={() => setTab("register")} className="btn-letterpress mt-5">
                Go to Registration
              </button>
            </div>
          ) : createdCode ? (
            <div className="vintage-frame plate-corners p-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-mehendi mx-auto" />
              <h2 className="font-serif text-2xl font-bold text-ink">
                Product Submitted &amp; QR Issued
              </h2>
              <p className="text-xs text-sepia">
                Unique Passport ID: <strong className="font-mono text-ink">{createdCode}</strong>. Currently in <strong>Pending Review</strong>.
              </p>
              <div className="flex justify-center">
                <QrCodeCanvas
                  value={`https://karigarsetu.in/product/${createdCode}`}
                  size={150}
                  label={createdCode}
                  showActions
                />
              </div>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link href={`/product/${createdCode}`} className="btn-ink">Open Passport Page</Link>
                <Link href="/admin" className="btn-archive">Review in Admin Portal →</Link>
              </div>
            </div>
          ) : (
            <div className="vintage-frame plate-corners p-6 md:p-9">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-dashed border-ink/25">
                <h2 className="font-serif text-2xl font-bold text-ink">
                  {lang === "en" ? "New Product Ledger Entry" : "नया उत्पाद प्रविष्टि"}
                </h2>
                <span className="font-mono text-xs text-terracotta font-bold">
                  STEP {step} / 5
                </span>
              </div>

              <div className="grid grid-cols-5 gap-2 mb-6">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div key={n} className={`h-1.5 border border-ink/20 ${n <= step ? "bg-terracotta" : "bg-parchment"}`} />
                ))}
              </div>

              {formError && (
                <p className="mb-4 p-3 bg-terracotta/10 border border-terracotta text-xs text-terracotta">
                  {formError}
                </p>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold">1. Basic Information</h3>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Product Name (English) *</label>
                    <input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} placeholder="Enter product title" className="ledger-input" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Product Name (हिंदी)</label>
                    <input value={titleHi} onChange={(e) => setTitleHi(e.target.value)} placeholder="उत्पाद का नाम दर्ज करें" className="ledger-input" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Craft Category *</label>
                    <select value={catId} onChange={(e) => setCatId(e.target.value)} className="ledger-input">
                      <option value="">Select a craft category</option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>{c.nameEn} — {c.district}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Description</label>
                    <textarea rows={3} value={descEn} onChange={(e) => setDescEn(e.target.value)} placeholder="Describe the weave, motif, or craftsmanship..." className="ledger-input" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1.5">Select Photograph Reference</label>
                    <div className="grid grid-cols-5 gap-2.5">
                      {["/images/chikankari.jpg", "/images/banarasi.jpg", "/images/brassware.jpg", "/images/glassware.jpg", "/images/pottery.jpg"].map((src) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setImageChoice(src)}
                          className={`aspect-square border-2 overflow-hidden transition-all ${imageChoice === src ? "border-terracotta shadow-[2px_2px_0_#241D17]" : "border-ink/20 opacity-75 hover:opacity-100"}`}
                        >
                          <img src={assetPath(src)} alt="Craft preview" className="w-full h-full object-cover" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold">2. Craft Information</h3>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Materials Used</label>
                    <input value={materials} onChange={(e) => setMaterials(e.target.value)} placeholder="Specify raw materials" className="ledger-input" />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Manufacturing Method</label>
                    <input value={method} onChange={(e) => setMethod(e.target.value)} placeholder="Specify making technique" className="ledger-input" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Origin District *</label>
                      <select value={district} onChange={(e) => setDistrict(e.target.value)} className="ledger-input">
                        <option value="">Select district</option>
                        {UP_LOCATIONS.map((l) => (
                          <option key={l.district} value={l.district}>{l.district}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Craft Declaration</label>
                      <select value={declaration} onChange={(e) => setDeclaration(e.target.value as typeof declaration)} className="ledger-input">
                        <option value="">Select method</option>
                        <option value="handcrafted">100% Handcrafted</option>
                        <option value="machine_assisted">Machine-Assisted</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Days to Craft</label>
                    <input type="number" min={1} value={daysToCraft} onChange={(e) => setDaysToCraft(e.target.value)} placeholder="Enter number of days" className="ledger-input font-mono" />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold">3. Price &amp; Availability</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Asking Price (₹) *</label>
                      <input type="number" min={1} value={priceInr} onChange={(e) => setPriceInr(e.target.value)} placeholder="0" className="ledger-input font-mono" />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Available Quantity *</label>
                      <input type="number" min={0} value={stockQty} onChange={(e) => setStockQty(e.target.value)} placeholder="0" className="ledger-input font-mono" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider font-bold mb-1">Sizes / Dimensions / Variants</label>
                    <input value={sizeOrDim} onChange={(e) => setSizeOrDim(e.target.value)} placeholder="Enter sizes or measurements" className="ledger-input" />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold">4. Provenance Evidence</h3>
                  <p className="text-xs text-sepia">
                    Supplying evidence moves your record from <strong>Artisan Declared</strong> to{" "}
                    <strong>Evidence Supplied</strong> (pending admin verification).
                  </p>
                  <label className="flex items-center gap-2.5 text-sm cursor-pointer">
                    <input type="checkbox" checked={docAttached} onChange={(e) => setDocAttached(e.target.checked)} className="accent-terracotta w-4 h-4" />
                    Supporting workshop documentation supplied
                  </label>
                  {docAttached && (
                    <textarea rows={2} value={docNote} onChange={(e) => setDocNote(e.target.value)} placeholder="Describe supporting documents or batch photos..." className="ledger-input" />
                  )}
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold">5. Preview &amp; Submit</h3>
                  <div className="bg-parchment border border-ink/30 p-4 flex gap-4 items-center">
                    {imageChoice && (
                      <img src={assetPath(imageChoice)} alt="Preview" className="w-24 h-20 object-cover border border-ink/25" />
                    )}
                    <div className="text-xs space-y-1">
                      <p className="font-serif text-base font-bold text-ink">{titleEn || "—"}</p>
                      <p className="text-terracotta font-semibold">
                        {priceInr ? formatINR(Number(priceInr)) : "—"} · {stockQty || "0"} qty
                      </p>
                      <p className="text-sepia">{district || "—"}, Uttar Pradesh</p>
                      <ProvenanceBadge tier={docAttached ? "evidence_supplied" : "artisan_declared"} lang={lang} compact />
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 flex justify-between items-center">
                <button
                  type="button"
                  disabled={step === 1}
                  onClick={() => { setStep((s) => s - 1); setFormError(""); }}
                  className="btn-archive disabled:opacity-40"
                >
                  ← Back
                </button>
                {step < 5 ? (
                  <button
                    type="button"
                    onClick={() => { setStep((s) => s + 1); setFormError(""); }}
                    className="btn-ink"
                  >
                    Next Step →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleCreateProduct}
                    className="btn-letterpress"
                  >
                    Submit &amp; Issue QR
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* QR PASSPORT STUDIO */}
      {tab === "qr" && (
        <div className="mt-8">
          {myProducts.length === 0 ? (
            <div className="vintage-frame p-10 text-center">
              <p className="font-serif italic text-sepia">No QR passports issued yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myProducts.map((p) => (
                <div key={p.id} className="vintage-frame plate-corners p-6 text-center">
                  <p className="font-mono text-[10px] tracking-[0.22em] text-terracotta uppercase font-bold">
                    QR Hang-Tag
                  </p>
                  <h3 className="font-serif text-lg font-bold text-ink mt-1">{p.titleEn}</h3>
                  <p className="text-xs text-sepia mb-4">{p.originDistrict} · {formatINR(p.priceInr)}</p>
                  <QrCodeCanvas
                    value={`https://karigarsetu.in/product/${p.passportCode}`}
                    size={136}
                    label={p.passportCode}
                    showActions
                  />
                  <p className="font-mono text-xs font-bold tracking-[0.16em] text-ink mt-3">{p.passportCode}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ENQUIRY INBOX */}
      {tab === "enquiries" && (
        <div className="mt-8 space-y-4">
          {myEnquiries.length === 0 ? (
            <div className="vintage-frame p-10 text-center">
              <p className="font-serif italic text-sepia">No customer enquiries received yet.</p>
            </div>
          ) : (
            myEnquiries.map((enq) => {
              const prod = products.find((p) => p.id === enq.productId);
              return (
                <div key={enq.id} className="archive-card p-5 space-y-3">
                  <div className="flex justify-between border-b border-dashed border-ink/20 pb-2.5">
                    <div>
                      <p className="font-serif text-lg font-bold text-ink">{prod?.titleEn}</p>
                      <p className="text-xs text-sepia">From: {enq.customerName} ({enq.customerCity})</p>
                    </div>
                    <span className="stamp-badge text-terracotta border-terracotta/70">{enq.status}</span>
                  </div>
                  <div className="space-y-2">
                    {enq.messages.map((m) => (
                      <div key={m.id} className={`p-3 text-xs border ${m.sender === "artisan" ? "bg-parchment border-terracotta/40 ml-6" : "bg-ivory border-sand mr-6"}`}>
                        <strong>{m.senderName}:</strong> {m.text}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      value={replyDrafts[enq.id] || ""}
                      onChange={(e) => setReplyDrafts({ ...replyDrafts, [enq.id]: e.target.value })}
                      placeholder="Write your reply..."
                      className="ledger-input flex-1"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const txt = (replyDrafts[enq.id] || "").trim();
                        if (!txt || !activeArtisan) return;
                        replyEnquiry(enq.id, "artisan", activeArtisan.name, txt);
                        setReplyDrafts({ ...replyDrafts, [enq.id]: "" });
                      }}
                      className="btn-letterpress"
                    >
                      Reply
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* ARTISAN REGISTRATION — STRICTLY EMPTY */}
      {tab === "register" && (
        <form onSubmit={handleRegister} className="mt-8 max-w-xl mx-auto vintage-frame plate-corners p-7 md:p-9 space-y-4">
          <div className="pb-3 border-b border-dashed border-ink/25">
            <h2 className="font-serif text-2xl font-bold text-ink">
              {lang === "en" ? "Join KarigarSetu as an Artisan" : "कारीगर के रूप में पंजीकरण"}
            </h2>
            <p className="text-xs font-serif italic text-sepia mt-1">
              Your dashboard opens right away; verification remains Pending until admin review.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input required value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Full Name *" className="ledger-input" />
            <input required value={regBusiness} onChange={(e) => setRegBusiness(e.target.value)} placeholder="Workshop / Business Name *" className="ledger-input" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <select required value={regCat} onChange={(e) => setRegCat(e.target.value)} className="ledger-input">
              <option value="">Select craft category *</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.nameEn} — {c.district}</option>)}
            </select>
            <select required value={regDistrict} onChange={(e) => setRegDistrict(e.target.value)} className="ledger-input">
              <option value="">Select district *</option>
              {UP_LOCATIONS.map((l) => <option key={l.district} value={l.district}>{l.district}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <input required value={regCity} onChange={(e) => setRegCity(e.target.value)} placeholder="City / Village *" className="ledger-input" />
            <input required value={regPin} onChange={(e) => setRegPin(e.target.value)} placeholder="PIN Code *" maxLength={6} className="ledger-input font-mono" />
            <input type="number" min={0} value={regExp} onChange={(e) => setRegExp(e.target.value)} placeholder="Exp. (yrs)" className="ledger-input font-mono" />
          </div>
          <input value={regCoop} onChange={(e) => setRegCoop(e.target.value)} placeholder="Cooperative / SHG (optional)" className="ledger-input" />
          <textarea rows={3} value={regStory} onChange={(e) => setRegStory(e.target.value)} placeholder="Share your workshop story & craft lineage..." className="ledger-input" />
          <button type="submit" className="btn-letterpress w-full py-3">
            Register Artisan Account
          </button>
        </form>
      )}
    </main>
  );
}

export default function ArtisanPortalPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-sm text-sepia font-serif italic">Loading Artisan Portal...</div>}>
        <ArtisanPortalInner />
      </Suspense>
      <Footer />
    </div>
  );
}
