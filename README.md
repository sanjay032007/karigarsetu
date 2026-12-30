# KarigarSetu — Our Craft, Our Pride

A vintage, heritage-editorial direct artisan-to-customer digital marketplace for the traditional crafts of **Uttar Pradesh**, built with **Next.js 15, React, TypeScript, Tailwind CSS, and QR Product Passports**.

## Key Features
- **Uttar Pradesh Doodle Loading Screen** using the uploaded Kashi/UP heritage illustration on seamless handmade *Kagzi* parchment (`#F2ECE1`), skippable and replayable from the header or footer.
- **Full Bilingual Support (English + हिंदी)** toggle across navigation, craft categories, product specifications, location discovery, and dashboards.
- **Customer Marketplace & Location Discovery**: Browse 5 core ODOP crafts (*Chikankari, Banarasi Silk, Moradabad Brassware, Firozabad Glassware, Khurja Pottery*) plus 5 GI-tagged preview crafts (*Kannauj Attar, Saharanpur Wood Carving, Azamgarh Black Pottery, Bhadohi Carpets, Chitrakoot Wooden Toys*), with optional GPS / PIN code / UP district proximity sorting.
- **QR Product Passport (`/product/[code]`)**: Real scannable QR code generation (`qrcode`), downloadable PNG, printable vintage hang-tag layout, and honest 3-tier provenance stamps (`Artisan Declared`, `Evidence Supplied`, `Platform Verified`).
- **Artisan Portal (`/artisan`)**: Seller overview, 5-step guided product upload wizard, stock/status controls, QR Passport studio, live enquiry inbox, and new artisan registration.
- **Admin Portal (`/admin`)**: Artisan verification queue, product review & provenance verification (`Platform Verified`), reported listing moderation, and transparent audit log.
- **Customer Dashboard (`/account`)**: Display name, wishlist, threaded enquiry replies, and recently viewed products.
- **Production Supabase Schema**: Complete PostgreSQL + PostGIS + RLS schema included in `supabase/schema.sql`.

## Run Locally
```bash
npm install
npm run dev
```
Then open `http://localhost:3000`.
