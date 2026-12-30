import type { Metadata } from "next";
import "./globals.css";
import { KarigarProvider } from "@/components/KarigarContext";
import { SplashLoader } from "@/components/SplashLoader";

export const metadata: Metadata = {
  title: "KarigarSetu — Our Craft, Our Pride | Uttar Pradesh Artisan Marketplace",
  description:
    "Direct artisan-to-customer digital marketplace for traditional crafts of Uttar Pradesh with QR Product Passports and location-based discovery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@400;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans paper-texture min-h-screen text-ink antialiased">
        <KarigarProvider>
          <SplashLoader />
          {children}
        </KarigarProvider>
      </body>
    </html>
  );
}
