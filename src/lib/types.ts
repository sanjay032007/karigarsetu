export type Language = "en" | "hi";

export type UserRole = "guest" | "customer" | "artisan" | "admin";

export type ProductStatus =
  | "draft"
  | "pending_review"
  | "published"
  | "rejected"
  | "paused"
  | "sold_out";

export type ProvenanceTier =
  | "artisan_declared"
  | "evidence_supplied"
  | "platform_verified";

export type ArtisanVerificationStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "more_info_requested";

export interface UPLocation {
  district: string;
  city: string;
  pinCode: string;
  lat: number;
  lng: number;
  region: "Awadh" | "Purvanchal" | "Western UP" | "Braj" | "Rohilkhand" | "Bundelkhand";
}

export interface CraftCategory {
  id: string;
  slug: string;
  nameEn: string;
  nameHi: string;
  district: string;
  descriptionEn: string;
  descriptionHi: string;
  giTagged: boolean;
  image: string;
  isCore: boolean;
}

export interface Artisan {
  id: string;
  name: string;
  businessName: string;
  craftCategoryId: string;
  district: string;
  city: string;
  pinCode: string;
  experienceYears: number;
  cooperative?: string;
  storyEn: string;
  storyHi: string;
  verificationStatus: ArtisanVerificationStatus;
  verificationNote?: string;
  whatsappOptIn: boolean;
  whatsappNumber?: string;
  joinedAt: string;
}

export interface Product {
  id: string;
  passportCode: string;
  artisanId: string;
  categoryId: string;
  titleEn: string;
  titleHi: string;
  descriptionEn: string;
  descriptionHi: string;
  priceInr: number;
  stockQty: number;
  sizeOrDimension: string;
  materialsEn: string;
  materialsHi: string;
  manufacturingMethodEn: string;
  manufacturingMethodHi: string;
  craftDeclaration: "handcrafted" | "machine_assisted";
  originDistrict: string;
  originState: string;
  status: ProductStatus;
  provenanceTier: ProvenanceTier;
  daysToCraft: number;
  supportingDocSubmitted: boolean;
  supportingDocNote?: string;
  images: string[];
  featured: boolean;
  scanCount: number;
  adminNote?: string;
  createdAt: string;
}

export interface EnquiryMessage {
  id: string;
  sender: "customer" | "artisan";
  senderName: string;
  text: string;
  timestamp: string;
}

export interface Enquiry {
  id: string;
  productId: string;
  artisanId: string;
  customerName: string;
  customerCity: string;
  status: "open" | "replied" | "closed";
  messages: EnquiryMessage[];
  updatedAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  targetType: "artisan" | "product" | "report";
  targetName: string;
  note: string;
  timestamp: string;
}

export interface ReportedListing {
  id: string;
  productId: string;
  reason: string;
  reportedBy: string;
  status: "open" | "resolved" | "dismissed";
  createdAt: string;
}
