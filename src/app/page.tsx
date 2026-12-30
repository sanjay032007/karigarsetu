"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { EditorialShowcase } from "@/components/EditorialShowcase";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col paper-texture">
      <Navbar />
      <main className="flex-1">
        <EditorialShowcase />
      </main>
      <Footer />
    </div>
  );
}
