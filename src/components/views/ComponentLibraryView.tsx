"use client";

import { useState } from "react";
import { Palette, Copy, Check, Sparkles, Layers, Type } from "lucide-react";

export default function ComponentLibraryView() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const colors = [
    { name: "Primary Accent", hex: "#3B82F6", class: "bg-blue-500", text: "text-white" },
    { name: "Primary Hover", hex: "#2563EB", class: "bg-blue-600", text: "text-white" },
    { name: "Success Emerald", hex: "#10B981", class: "bg-emerald-500", text: "text-white" },
    { name: "Alert Red", hex: "#EF4444", class: "bg-red-500", text: "text-white" },
    { name: "Warning Amber", hex: "#F59E0B", class: "bg-amber-500", text: "text-white" },
    { name: "Neutral Surface", hex: "#F9FAFB", class: "bg-gray-100", text: "text-text-main" },
    { name: "Text Main", hex: "#111827", class: "bg-gray-900", text: "text-white" },
    { name: "Text Muted", hex: "#6B7280", class: "bg-gray-500", text: "text-white" },
  ];

  const handleCopy = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 2000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-text-main">MediVault Component Library</h2>
        <p className="text-xs text-text-muted mt-1">
          Exact design system specification extracted from Figma (Colors, Typography, UI Buttons, Badges)
        </p>
      </div>

      {/* Color Palette Tokens */}
      <div className="card-bento space-y-4">
        <div className="flex justify-between items-center border-b border-border-subtle pb-3">
          <h3 className="font-bold text-base text-text-main flex items-center gap-2">
            <Palette className="w-5 h-5 text-blue-600" />
            Color Swatches (Click to copy hex)
          </h3>
          {copiedHex && (
            <span className="text-xs bg-emerald-100 text-emerald-800 px-3 py-0.5 rounded-full font-bold">
              Copied {copiedHex}!
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {colors.map((c) => (
            <div
              key={c.name}
              onClick={() => handleCopy(c.hex)}
              className="group cursor-pointer space-y-1.5 p-2 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <div
                className={`h-16 rounded-xl ${c.class} shadow-inner flex items-end justify-end p-2 group-hover:scale-105 transition-transform`}
              >
                <Copy className="w-4 h-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <p className="text-xs font-bold text-text-main">{c.name}</p>
                <p className="text-[11px] text-text-muted font-mono">{c.hex}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Scale */}
      <div className="card-bento space-y-4">
        <h3 className="font-bold text-base text-text-main flex items-center gap-2 border-b border-border-subtle pb-3">
          <Type className="w-5 h-5 text-purple-600" />
          Typography Scale (`Inter` Font Family)
        </h3>

        <div className="space-y-4">
          <div className="border-b border-border-subtle pb-3">
            <span className="text-[11px] text-text-muted uppercase font-bold tracking-wider">
              Display Bold (30px)
            </span>
            <p className="text-3xl font-bold text-text-main">MediVault Clinical EHR</p>
          </div>

          <div className="border-b border-border-subtle pb-3">
            <span className="text-[11px] text-text-muted uppercase font-bold tracking-wider">
              Section Header (20px)
            </span>
            <p className="text-xl font-bold text-text-main">Patient Health Directory</p>
          </div>

          <div>
            <span className="text-[11px] text-text-muted uppercase font-bold tracking-wider">
              Body Regular (14px)
            </span>
            <p className="text-sm text-text-muted">
              Electronic Health Records (EHR) require clear legibility, precision, and quick clinical data entry for medical professionals.
            </p>
          </div>
        </div>
      </div>

      {/* Buttons Showcase */}
      <div className="card-bento space-y-4">
        <h3 className="font-bold text-base text-text-main flex items-center gap-2 border-b border-border-subtle pb-3">
          <Layers className="w-5 h-5 text-emerald-600" />
          Button Component Variants
        </h3>

        <div className="flex flex-wrap gap-4 items-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">
            Primary Action
          </button>
          <button className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">
            Success Button
          </button>
          <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm">
            Urgent / Danger
          </button>
          <button className="bg-white border border-border-subtle text-text-main hover:bg-gray-50 px-4 py-2 rounded-xl text-xs font-semibold">
            Secondary Outline
          </button>
          <button className="bg-blue-50 text-blue-700 hover:bg-blue-100 px-4 py-2 rounded-xl text-xs font-semibold">
            Ghost Variant
          </button>
        </div>
      </div>
    </div>
  );
}
