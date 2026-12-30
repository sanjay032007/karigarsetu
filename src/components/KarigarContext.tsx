"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Artisan,
  ArtisanVerificationStatus,
  AuditLog,
  CraftCategory,
  Enquiry,
  Language,
  Product,
  ProductReview,
  ProductStatus,
  ProvenanceTier,
  ReportedListing,
  UserRole,
} from "@/lib/types";
import { INITIAL_CATEGORIES } from "@/lib/up-data";

export interface SelectedLocation {
  label: string;
  district: string;
  lat: number;
  lng: number;
  pinCode?: string;
}

interface KarigarContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
  activeArtisanId: string;
  setActiveArtisanId: (id: string) => void;
  customerName: string;
  setCustomerName: (n: string) => void;
  selectedLocation: SelectedLocation | null;
  setSelectedLocation: (loc: SelectedLocation | null) => void;

  categories: CraftCategory[];
  artisans: Artisan[];
  products: Product[];
  enquiries: Enquiry[];
  reviews: ProductReview[];
  reports: ReportedListing[];
  auditLogs: AuditLog[];
  wishlistIds: string[];
  recentlyViewedIds: string[];

  showSplashReplay: boolean;
  triggerSplashReplay: () => void;
  clearSplashReplay: () => void;

  toggleWishlist: (productId: string) => void;
  markViewed: (productId: string) => void;
  registerArtisan: (artisan: Omit<Artisan, "id" | "verificationStatus" | "joinedAt">) => Artisan;
  addProduct: (prod: Omit<Product, "id" | "passportCode" | "scanCount" | "createdAt">) => Product;
  updateProductStatus: (productId: string, status: ProductStatus, adminNote?: string) => void;
  updateProductStock: (productId: string, stockQty: number) => void;
  verifyProductProvenance: (productId: string, tier: ProvenanceTier, note: string) => void;
  incrementScanCount: (productId: string) => void;
  verifyArtisan: (artisanId: string, status: ArtisanVerificationStatus, note: string) => void;
  sendEnquiry: (productId: string, customerName: string, customerCity: string, text: string) => Enquiry;
  replyEnquiry: (enquiryId: string, sender: "customer" | "artisan", senderName: string, text: string) => void;
  addReview: (productId: string, customerName: string, rating: number, comment: string) => void;
  reportListing: (productId: string, reason: string, reportedBy: string) => void;
  resolveReport: (reportId: string, resolution: "resolved" | "dismissed", note: string) => void;
  resetDemoData: () => void;
}

// Fresh key — zero pre-populated default records
const STORAGE_KEY = "karigarsetu_clean_v2";

const KarigarContext = createContext<KarigarContextValue | null>(null);

function makePassportCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "KS-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function nowStamp(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

export function KarigarProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [lang, setLang] = useState<Language>("en");
  const [role, setRole] = useState<UserRole>("guest");
  const [activeArtisanId, setActiveArtisanId] = useState<string>("");
  const [customerName, setCustomerName] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<SelectedLocation | null>(null);

  // Reference UP ODOP craft taxonomy (browsable catalogue structure, not user records)
  const [categories] = useState<CraftCategory[]>(INITIAL_CATEGORIES);

  // Zero default user records — strictly empty until created by user
  const [artisans, setArtisans] = useState<Artisan[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reports, setReports] = useState<ReportedListing[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [showSplashReplay, setShowSplashReplay] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.lang) setLang(parsed.lang);
        if (parsed.role) setRole(parsed.role);
        if (typeof parsed.activeArtisanId === "string") setActiveArtisanId(parsed.activeArtisanId);
        if (typeof parsed.customerName === "string") setCustomerName(parsed.customerName);
        if (parsed.selectedLocation !== undefined) setSelectedLocation(parsed.selectedLocation);
        if (Array.isArray(parsed.artisans)) setArtisans(parsed.artisans);
        if (Array.isArray(parsed.products)) setProducts(parsed.products);
        if (Array.isArray(parsed.enquiries)) setEnquiries(parsed.enquiries);
        if (Array.isArray(parsed.reviews)) setReviews(parsed.reviews);
        if (Array.isArray(parsed.reports)) setReports(parsed.reports);
        if (Array.isArray(parsed.auditLogs)) setAuditLogs(parsed.auditLogs);
        if (Array.isArray(parsed.wishlistIds)) setWishlistIds(parsed.wishlistIds);
        if (Array.isArray(parsed.recentlyViewedIds)) setRecentlyViewedIds(parsed.recentlyViewedIds);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang,
          role,
          activeArtisanId,
          customerName,
          selectedLocation,
          artisans,
          products,
          enquiries,
          reviews,
          reports,
          auditLogs,
          wishlistIds,
          recentlyViewedIds,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [
    hydrated,
    lang,
    role,
    activeArtisanId,
    customerName,
    selectedLocation,
    artisans,
    products,
    enquiries,
    reviews,
    reports,
    auditLogs,
    wishlistIds,
    recentlyViewedIds,
  ]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const markViewed = (productId: string) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  };

  const registerArtisan = (
    input: Omit<Artisan, "id" | "verificationStatus" | "joinedAt">
  ): Artisan => {
    const newArtisan: Artisan = {
      ...input,
      id: `art-${Date.now()}`,
      verificationStatus: "pending",
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setArtisans((prev) => [newArtisan, ...prev]);
    setActiveArtisanId(newArtisan.id);
    setRole("artisan");
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action: "Artisan Registered (Pending)",
        targetType: "artisan",
        targetName: `${newArtisan.name} · ${newArtisan.businessName}`,
        note: `Registered from ${newArtisan.city}, ${newArtisan.district}.`,
        timestamp: nowStamp(),
      },
      ...prev,
    ]);
    return newArtisan;
  };

  const addProduct = (
    input: Omit<Product, "id" | "passportCode" | "scanCount" | "createdAt">
  ): Product => {
    const created: Product = {
      ...input,
      id: `prod-${Date.now()}`,
      passportCode: makePassportCode(),
      scanCount: 0,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setProducts((prev) => [created, ...prev]);
    return created;
  };

  const updateProductStatus = (productId: string, status: ProductStatus, adminNote?: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, status, adminNote: adminNote ?? p.adminNote } : p))
    );
    const target = products.find((p) => p.id === productId);
    if (target && adminNote !== undefined) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `Product marked ${status.replace("_", " ")}`,
          targetType: "product",
          targetName: `${target.passportCode} · ${target.titleEn}`,
          note: adminNote,
          timestamp: nowStamp(),
        },
        ...prev,
      ]);
    }
  };

  const updateProductStock = (productId: string, stockQty: number) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== productId) return p;
        const nextStatus: ProductStatus =
          stockQty === 0 && p.status === "published"
            ? "sold_out"
            : stockQty > 0 && p.status === "sold_out"
            ? "published"
            : p.status;
        return { ...p, stockQty: Math.max(0, stockQty), status: nextStatus };
      })
    );
  };

  const verifyProductProvenance = (productId: string, tier: ProvenanceTier, note: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, provenanceTier: tier, status: "published", adminNote: note } : p
      )
    );
    const target = products.find((p) => p.id === productId);
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `Provenance set to ${tier.replace("_", " ")}`,
          targetType: "product",
          targetName: `${target.passportCode} · ${target.titleEn}`,
          note,
          timestamp: nowStamp(),
        },
        ...prev,
      ]);
    }
  };

  const incrementScanCount = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, scanCount: p.scanCount + 1 } : p))
    );
  };

  const verifyArtisan = (
    artisanId: string,
    status: ArtisanVerificationStatus,
    note: string
  ) => {
    setArtisans((prev) =>
      prev.map((a) =>
        a.id === artisanId ? { ...a, verificationStatus: status, verificationNote: note } : a
      )
    );
    const target = artisans.find((a) => a.id === artisanId);
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          action: `Artisan ${status.replace("_", " ")}`,
          targetType: "artisan",
          targetName: `${target.name} · ${target.businessName}`,
          note,
          timestamp: nowStamp(),
        },
        ...prev,
      ]);
    }
  };

  const sendEnquiry = (
    productId: string,
    senderName: string,
    customerCity: string,
    text: string
  ): Enquiry => {
    const product = products.find((p) => p.id === productId);
    const newEnq: Enquiry = {
      id: `enq-${Date.now()}`,
      productId,
      artisanId: product?.artisanId || "",
      customerName: senderName.trim(),
      customerCity: customerCity.trim(),
      status: "open",
      updatedAt: new Date().toISOString(),
      messages: [
        {
          id: `m-${Date.now()}`,
          sender: "customer",
          senderName: senderName.trim(),
          text,
          timestamp: nowStamp(),
        },
      ],
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    return newEnq;
  };

  const replyEnquiry = (
    enquiryId: string,
    sender: "customer" | "artisan",
    senderName: string,
    text: string
  ) => {
    setEnquiries((prev) =>
      prev.map((e) =>
        e.id === enquiryId
          ? {
              ...e,
              status: sender === "artisan" ? "replied" : "open",
              updatedAt: new Date().toISOString(),
              messages: [
                ...e.messages,
                {
                  id: `m-${Date.now()}`,
                  sender,
                  senderName,
                  text,
                  timestamp: nowStamp(),
                },
              ],
            }
          : e
      )
    );
  };

  const addReview = (productId: string, name: string, rating: number, comment: string) => {
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        productId,
        customerName: name.trim(),
        rating,
        comment,
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const reportListing = (productId: string, reason: string, reportedBy: string) => {
    setReports((prev) => [
      {
        id: `rep-${Date.now()}`,
        productId,
        reason,
        reportedBy,
        status: "open",
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const resolveReport = (
    reportId: string,
    resolution: "resolved" | "dismissed",
    note: string
  ) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: resolution } : r))
    );
    setAuditLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        action: `Report ${resolution}`,
        targetType: "report",
        targetName: reportId,
        note,
        timestamp: nowStamp(),
      },
      ...prev,
    ]);
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setArtisans([]);
    setProducts([]);
    setEnquiries([]);
    setReviews([]);
    setReports([]);
    setAuditLogs([]);
    setWishlistIds([]);
    setRecentlyViewedIds([]);
    setSelectedLocation(null);
    setCustomerName("");
    setActiveArtisanId("");
    setRole("guest");
  };

  return (
    <KarigarContext.Provider
      value={{
        lang,
        setLang,
        role,
        setRole,
        activeArtisanId,
        setActiveArtisanId,
        customerName,
        setCustomerName,
        selectedLocation,
        setSelectedLocation,
        categories,
        artisans,
        products,
        enquiries,
        reviews,
        reports,
        auditLogs,
        wishlistIds,
        recentlyViewedIds,
        showSplashReplay,
        triggerSplashReplay: () => setShowSplashReplay(true),
        clearSplashReplay: () => setShowSplashReplay(false),
        toggleWishlist,
        markViewed,
        registerArtisan,
        addProduct,
        updateProductStatus,
        updateProductStock,
        verifyProductProvenance,
        incrementScanCount,
        verifyArtisan,
        sendEnquiry,
        replyEnquiry,
        addReview,
        reportListing,
        resolveReport,
        resetDemoData,
      }}
    >
      {children}
    </KarigarContext.Provider>
  );
}

export function useKarigar() {
  const ctx = useContext(KarigarContext);
  if (!ctx) throw new Error("useKarigar must be used inside KarigarProvider");
  return ctx;
}
