"use client";

import React, { useState } from "react";
import { MapPin, Navigation, Search, X } from "lucide-react";
import { useKarigar } from "./KarigarContext";
import { UP_LOCATIONS, findDistrictCoords } from "@/lib/up-data";
import { t } from "@/lib/i18n";

export function LocationPicker({ compact = false }: { compact?: boolean }) {
  const { lang, selectedLocation, setSelectedLocation } = useKarigar();
  const [pinInput, setPinInput] = useState("");
  const [gpsNotice, setGpsNotice] = useState("");

  const handleUseGps = () => {
    setGpsNotice("");
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsNotice(
        lang === "en"
          ? "Browser location unavailable — please enter a PIN or choose a district."
          : "ब्राउज़र लोकेशन उपलब्ध नहीं है — पिन कोड या ज़िला चुनें।"
      );
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedLocation({
          label: lang === "en" ? "Current Location (GPS)" : "वर्तमान स्थान (जीपीएस)",
          district: "",
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setGpsNotice(
          lang === "en"
            ? "Location permission declined — choose a UP district or enter a PIN below."
            : "लोकेशन अनुमति नहीं मिली — नीचे ज़िला या पिन कोड चुनें।"
        );
      },
      { timeout: 5000 }
    );
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const match = findDistrictCoords(pinInput);
    if (match) {
      setSelectedLocation({
        label: `${match.city}, ${match.district} (${match.pinCode})`,
        district: match.district,
        lat: match.lat,
        lng: match.lng,
        pinCode: match.pinCode,
      });
      setGpsNotice("");
    } else {
      setGpsNotice(
        lang === "en"
          ? "Enter a valid UP district PIN code or pick a district from the list."
          : "कृपया मान्य यूपी पिन कोड दर्ज करें या सूची से ज़िला चुनें।"
      );
    }
  };

  return (
    <div
      className={`${
        compact ? "bg-ivory border border-ink/35 p-4 shadow-[2px_2px_0_rgba(36,29,23,0.08)]" : "vintage-frame plate-corners p-6 md:p-7"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2.5 border-b border-dashed border-ink/20">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-terracotta" />
          <h3 className="font-serif text-lg font-bold text-ink">
            {t(lang, "discoverNearYou")}
          </h3>
        </div>
        {selectedLocation ? (
          <button
            type="button"
            onClick={() => setSelectedLocation(null)}
            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-terracotta hover:underline"
          >
            <X className="w-3.5 h-3.5" />
            {selectedLocation.label} · Clear
          </button>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-sepia">
            {lang === "en" ? "Optional · Private" : "वैकल्पिक · निजी"}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
        <button
          type="button"
          onClick={handleUseGps}
          className="btn-archive w-full py-2.5"
        >
          <Navigation className="w-3.5 h-3.5 text-terracotta" />
          {t(lang, "useGps")}
        </button>

        <form onSubmit={handlePinSubmit} className="flex">
          <input
            type="text"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder={lang === "en" ? "Enter PIN code..." : "पिन कोड दर्ज करें..."}
            maxLength={6}
            className="ledger-input font-mono text-xs border-r-0"
          />
          <button
            type="submit"
            className="px-3.5 bg-ink text-cream border border-ink hover:bg-terracotta transition-colors"
            aria-label="Search PIN code"
          >
            <Search className="w-3.5 h-3.5" />
          </button>
        </form>

        <select
          value={selectedLocation?.district || ""}
          onChange={(e) => {
            const val = e.target.value;
            if (!val) {
              setSelectedLocation(null);
              return;
            }
            const found = UP_LOCATIONS.find((l) => l.district === val);
            if (found) {
              setSelectedLocation({
                label: `${found.city}, Uttar Pradesh`,
                district: found.district,
                lat: found.lat,
                lng: found.lng,
                pinCode: found.pinCode,
              });
              setGpsNotice("");
            }
          }}
          className="ledger-input text-xs cursor-pointer"
        >
          <option value="">{t(lang, "allUP")}</option>
          {UP_LOCATIONS.map((loc) => (
            <option key={loc.district} value={loc.district}>
              {loc.district} — {loc.region}
            </option>
          ))}
        </select>
      </div>

      {gpsNotice && (
        <p className="mt-3 text-xs italic font-serif text-terracotta">{gpsNotice}</p>
      )}
    </div>
  );
}
