"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, Printer } from "lucide-react";

export function QrCodeCanvas({
  value,
  size = 180,
  label,
  showActions = false,
}: {
  value: string;
  size?: number;
  label?: string;
  showActions?: boolean;
}) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(value, {
      width: size * 2,
      margin: 2,
      color: {
        dark: "#1C1917",
        light: "#FAF7F1",
      },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (active) setDataUrl(url);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [value, size]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${label || "karigarsetu-qr"}.png`;
    a.click();
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className="p-2 bg-ivory border border-ink/25 rounded-sm"
        style={{ width: size + 16, height: size + 16 }}
      >
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={`QR Code for ${label || value}`}
            width={size}
            height={size}
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full bg-sand/50 animate-pulse" />
        )}
      </div>

      {showActions && (
        <div className="mt-3 flex flex-wrap gap-2 justify-center">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 border border-ink/30 bg-ivory hover:border-ink text-ink transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 bg-ink text-ivory hover:bg-terracotta transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Hang-Tag
          </button>
        </div>
      )}
    </div>
  );
}
