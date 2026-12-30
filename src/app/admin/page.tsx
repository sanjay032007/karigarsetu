"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, CheckCircle2, XCircle, AlertTriangle, ClipboardList, Flag } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProvenanceBadge } from "@/components/ProvenanceBadge";
import { useKarigar } from "@/components/KarigarContext";

export default function AdminPortalPage() {
  const {
    lang,
    artisans,
    products,
    reports,
    auditLogs,
    verifyArtisan,
    updateProductStatus,
    verifyProductProvenance,
    resolveReport,
  } = useKarigar();

  const [tab, setTab] = useState<"artisans" | "products" | "reports" | "audit">("artisans");

  const pendingArtisans = artisans.filter((a) => a.verificationStatus === "pending");
  const pendingProducts = products.filter((p) => p.status === "pending_review");
  const openReports = reports.filter((r) => r.status === "open");

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 flex-1 w-full space-y-8">
        <div className="border-b-2 border-ink/20 pb-6">
          <span className="editorial-kicker text-indigo mb-2">
            {lang === "en" ? "Admin Portal" : "एडमिन पोर्टल"}
          </span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-ink mt-1">
            {lang === "en" ? "Verification & Audit Console" : "सत्यापन एवं ऑडिट"}
          </h1>
          <p className="text-xs font-serif italic text-sepia mt-1">
            Only mark items <strong>Platform Verified</strong> after reviewing supporting evidence.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="archive-card p-5">
            <p className="font-serif text-3xl font-bold text-ink">{artisans.length}</p>
            <p className="text-[11px] uppercase tracking-wider text-sepia mt-1">Artisans ({pendingArtisans.length} pending)</p>
          </div>
          <div className="archive-card p-5">
            <p className="font-serif text-3xl font-bold text-ink">{products.length}</p>
            <p className="text-[11px] uppercase tracking-wider text-sepia mt-1">Listings ({pendingProducts.length} pending)</p>
          </div>
          <div className="archive-card p-5">
            <p className="font-serif text-3xl font-bold text-indigo">
              {products.filter((p) => p.provenanceTier === "platform_verified").length}
            </p>
            <p className="text-[11px] uppercase tracking-wider text-sepia mt-1">Verified Passports</p>
          </div>
          <div className="archive-card p-5">
            <p className="font-serif text-3xl font-bold text-terracotta">{openReports.length}</p>
            <p className="text-[11px] uppercase tracking-wider text-sepia mt-1">Open Reports</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 border-b border-dashed border-ink/25 pb-4">
          {[
            { id: "artisans", label: `Artisan Review (${pendingArtisans.length})` },
            { id: "products", label: `Product Review (${pendingProducts.length})` },
            { id: "reports", label: `Reports (${openReports.length})` },
            { id: "audit", label: `Audit Log (${auditLogs.length})` },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={tab === item.id ? "btn-ink py-2 px-4" : "btn-archive py-2 px-4"}
            >
              {item.label}
            </button>
          ))}
        </div>

        {tab === "artisans" && (
          <div className="space-y-4">
            {artisans.length === 0 ? (
              <div className="vintage-frame p-10 text-center">
                <p className="font-serif italic text-sepia">No artisan applications awaiting review.</p>
              </div>
            ) : (
              artisans.map((a) => (
                <div key={a.id} className="archive-card p-5 flex flex-col md:flex-row justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg font-bold text-ink">{a.name}</h3>
                      <span className="stamp-badge text-[9.5px] border-ink/35 text-sepia">{a.verificationStatus}</span>
                    </div>
                    <p className="text-xs font-serif italic text-terracotta">{a.businessName}</p>
                    <p className="text-xs text-sepia mt-1">{a.city}, {a.district} · {a.experienceYears} yrs exp</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button onClick={() => verifyArtisan(a.id, "approved", "Approved after admin review.")} className="btn-letterpress bg-mehendi py-1.5 px-3">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button onClick={() => verifyArtisan(a.id, "more_info_requested", "More supporting info requested.")} className="btn-archive py-1.5 px-3 text-[#9B5C0F]">
                      <AlertTriangle className="w-3.5 h-3.5" /> Request Info
                    </button>
                    <button onClick={() => verifyArtisan(a.id, "rejected", "Verification criteria not met.")} className="btn-archive py-1.5 px-3 text-terracotta">
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "products" && (
          <div className="space-y-4">
            {products.length === 0 ? (
              <div className="vintage-frame p-10 text-center">
                <p className="font-serif italic text-sepia">No product submissions awaiting review.</p>
              </div>
            ) : (
              products.map((p) => (
                <div key={p.id} className="archive-card p-5 flex flex-col lg:flex-row justify-between gap-4">
                  <div className="flex gap-4">
                    <img src={p.images[0]} alt={p.titleEn} className="w-20 h-16 object-cover border border-ink/25 shrink-0" />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Link href={`/product/${p.passportCode}`} className="font-serif text-lg font-bold text-ink hover:text-indigo">
                          {p.titleEn}
                        </Link>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-parchment border border-ink/25">{p.passportCode}</span>
                      </div>
                      <p className="text-xs text-sepia mt-0.5">
                        {p.originDistrict} · Status: <strong className="uppercase text-ink">{p.status.replace("_", " ")}</strong>
                      </p>
                      <div className="mt-1.5"><ProvenanceBadge tier={p.provenanceTier} lang={lang} compact /></div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => verifyProductProvenance(p.id, "platform_verified", "Published & upgraded to Platform Verified.")}
                      className="btn-ink py-1.5 px-3"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Verify &amp; Publish
                    </button>
                    <button
                      onClick={() => updateProductStatus(p.id, "published", "Approved for marketplace listing.")}
                      className="btn-archive py-1.5 px-3 text-mehendi"
                    >
                      Publish Only
                    </button>
                    <button
                      onClick={() => updateProductStatus(p.id, "rejected", "Needs clearer origin evidence.")}
                      className="btn-archive py-1.5 px-3 text-terracotta"
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {tab === "reports" && (
          <div className="space-y-4">
            {reports.length === 0 ? (
              <div className="vintage-frame p-10 text-center">
                <p className="font-serif italic text-sepia">No moderation reports submitted.</p>
              </div>
            ) : (
              reports.map((r) => (
                <div key={r.id} className="archive-card p-5 flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-terracotta">
                      <Flag className="w-3.5 h-3.5" /> Report ({r.status})
                    </p>
                    <p className="text-sm text-ink mt-1">{r.reason}</p>
                    <p className="text-[11px] text-sepia mt-1">Reported by {r.reportedBy} · {r.createdAt}</p>
                  </div>
                  {r.status === "open" && (
                    <div className="flex items-center gap-2">
                      <button onClick={() => resolveReport(r.id, "resolved", "Report resolved.")} className="btn-letterpress py-1.5 px-3">Resolve</button>
                      <button onClick={() => resolveReport(r.id, "dismissed", "Report dismissed.")} className="btn-archive py-1.5 px-3">Dismiss</button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {tab === "audit" && (
          <div className="vintage-frame divide-y divide-dashed divide-ink/20">
            {auditLogs.length === 0 ? (
              <p className="p-10 text-center font-serif italic text-sepia">No administrative actions recorded yet.</p>
            ) : (
              auditLogs.map((log) => (
                <div key={log.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-bold text-ink">
                      <ClipboardList className="w-3.5 h-3.5 text-indigo" />
                      {log.action}
                    </span>
                    <p className="text-terracotta font-mono text-[11px] mt-0.5">{log.targetName}</p>
                    <p className="text-sepia mt-0.5">{log.note}</p>
                  </div>
                  <span className="font-mono text-[10px] text-sepia shrink-0">{log.timestamp}</span>
                </div>
              ))
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
