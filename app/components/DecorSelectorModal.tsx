"use client";

import React, { useState } from "react";
import { sounds } from "./SoundManager";

export type DecorChoice = {
  id: string;
  name: string;
  previewColor: string;
  accentColor: string;
  icon: string;
  description: string;
};

export const DECOR_OPTIONS: Record<string, DecorChoice[]> = {
  "Repair tables": [
    { id: "rustic_wood", name: "Warm Oak Tables", previewColor: "#854d0e", accentColor: "#fef08a", icon: "🪑", description: "Cozy, traditional solid oak tables." },
    { id: "modern_marble", name: "Marble Bistro", previewColor: "#475569", accentColor: "#e2e8f0", icon: "☕", description: "Sleek, polished white marble tops." },
    { id: "pastel_boho", name: "Pastel Teal Sets", previewColor: "#0f766e", accentColor: "#99f6e4", icon: "🌿", description: "Vibrant boho chic pastel seating." },
  ],
  "Repair espresso machine": [
    { id: "retro_red", name: "Vintage Ruby Roaster", previewColor: "#991b1b", accentColor: "#fca5a5", icon: "☕", description: "Classic Italian 1950s glossy red machine." },
    { id: "chrome_silver", name: "Pro Chrome Machine", previewColor: "#334155", accentColor: "#cbd5e1", icon: "⚙️", description: "Heavy-duty industrial stainless steel." },
    { id: "brass_gold", name: "Royal Gold Espresso", previewColor: "#a16207", accentColor: "#fef08a", icon: "👑", description: "Luxurious handcrafted brass finish." },
  ],
  "Restock counter": [
    { id: "bakery_glass", name: "Artisanal Pastry Case", previewColor: "#b45309", accentColor: "#fde68a", icon: "🥐", description: "Fresh croissants, muffins & cakes." },
    { id: "gourmet_beans", name: "Single-Origin Beans", previewColor: "#78350f", accentColor: "#fed7aa", icon: "🫘", description: "Jars of premium roasted Ethiopian beans." },
    { id: "snack_haven", name: "Gourmet Snack Bar", previewColor: "#047857", accentColor: "#a7f3d0", icon: "🍪", description: "Artisan cookies and savory bites." },
  ],
  "Open patio": [
    { id: "lush_garden", name: "Lush Plant Haven", previewColor: "#15803d", accentColor: "#bbf7d0", icon: "🪴", description: "Filled with monstera, palms and vines." },
    { id: "fairy_lights", name: "Fairy Light Terrace", previewColor: "#854d0e", accentColor: "#fef08a", icon: "✨", description: "Romantic string lights and wooden deck." },
    { id: "sun_umbrella", name: "Sunny Umbrella Patio", previewColor: "#0369a1", accentColor: "#bae6fd", icon: "☂️", description: "Bright umbrellas with cozy sun chairs." },
  ],
  "Upgrade seating": [
    { id: "velvet_sofa", name: "Royal Velvet Sofas", previewColor: "#6b21a8", accentColor: "#e9d5ff", icon: "🛋️", description: "Deep plush purple velvet lounges." },
    { id: "leather_booth", name: "Vintage Leather Booths", previewColor: "#7c2d12", accentColor: "#fed7aa", icon: "🪑", description: "Classic Chesterfield tufted leather." },
    { id: "scandi_chairs", name: "Nordic Minimalist", previewColor: "#1e293b", accentColor: "#f1f5f9", icon: "🪵", description: "Clean blonde wood & linen cushions." },
  ],
  "Paint the storefront": [
    { id: "emerald_gold", name: "Emerald & Gold Sign", previewColor: "#065f46", accentColor: "#fde68a", icon: "🎨", description: "Rich deep green with gold foil lettering." },
    { id: "royal_navy", name: "Royal Navy Facade", previewColor: "#1e3a8a", accentColor: "#93c5fd", icon: "🏪", description: "Elegant dark navy with white trim." },
    { id: "terracotta_warm", name: "Tuscan Terracotta", previewColor: "#9a3412", accentColor: "#ffedd5", icon: "☀️", description: "Warm Mediterranean sunbaked terracotta." },
  ],
  "Install new machine": [
    { id: "super_auto", name: "Digital Touch Espresso", previewColor: "#0284c7", accentColor: "#e0f2fe", icon: "⚡", description: "Dual boiler high-capacity digital machine." },
    { id: "roaster_combo", name: "In-House Coffee Roaster", previewColor: "#9a3412", accentColor: "#ffedd5", icon: "🔥", description: "Roast signature beans right in store." },
    { id: "cold_brew_tap", name: "Nitro Cold Brew Tap", previewColor: "#334155", accentColor: "#cbd5e1", icon: "🍺", description: "Draft nitro cold brew on tap." },
  ],
  "Unlock second location": [
    { id: "tech_park", name: "Tech Park Kiosk", previewColor: "#4338ca", accentColor: "#c7d2fe", icon: "🏢", description: "High-volume commuter coffee hub." },
    { id: "beachfront", name: "Beachside Roastery", previewColor: "#0d9488", accentColor: "#99f6e4", icon: "🏖️", description: "Relaxed coastal café with ocean views." },
    { id: "heritage", name: "Heritage Square Store", previewColor: "#b45309", accentColor: "#fde68a", icon: "🏛️", description: "Charming historic district landmark." },
  ],
  "Add delivery counter": [
    { id: "express_hatch", name: "Express Bike Hatch", previewColor: "#b91c1c", accentColor: "#fca5a5", icon: "🛵", description: "Fast dispatch window for delivery riders." },
    { id: "smart_locker", name: "Heated Pick-Up Lockers", previewColor: "#0369a1", accentColor: "#bae6fd", icon: "📦", description: "Contactless thermal customer lockers." },
    { id: "drive_thru", name: "Drive-Thru Lane", previewColor: "#15803d", accentColor: "#bbf7d0", icon: "🚗", description: "Quick grab-and-go ordering window." },
  ],
  "Save the business": [
    { id: "grand_trophy", name: "Golden Café Award", previewColor: "#a16207", accentColor: "#fef08a", icon: "🏆", description: "The city's #1 Financial Success Café!" },
    { id: "franchise_hq", name: "Franchise Headquarters", previewColor: "#6b21a8", accentColor: "#e9d5ff", icon: "🌟", description: "The flagship store of a thriving empire!" },
    { id: "community_hub", name: "Community Cultural Center", previewColor: "#047857", accentColor: "#a7f3d0", icon: "💖", description: "A beloved neighborhood sanctuary." },
  ],
};

interface DecorSelectorModalProps {
  renovationName: string;
  onSelectDecor: (renovationName: string, decorChoice: DecorChoice) => void;
}

export default function DecorSelectorModal({ renovationName, onSelectDecor }: DecorSelectorModalProps) {
  const options = DECOR_OPTIONS[renovationName] || [
    { id: "default_1", name: "Classic Design", previewColor: "#854d0e", accentColor: "#fde68a", icon: "✨", description: "Standard renovation style." },
    { id: "default_2", name: "Modern Design", previewColor: "#1e293b", accentColor: "#cbd5e1", icon: "🌟", description: "Sleek contemporary look." },
    { id: "default_3", name: "Luxury Design", previewColor: "#6b21a8", accentColor: "#e9d5ff", icon: "👑", description: "Premium gold accented finish." },
  ];

  const [selectedIdx, setSelectedIdx] = useState<number>(0);

  function handleConfirm() {
    sounds.playFanfare();
    onSelectDecor(renovationName, options[selectedIdx]);
  }

  const currentOption = options[selectedIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="wood-panel animate-modal-pop w-full max-w-xl max-h-[92dvh] overflow-y-auto rounded-3xl p-6 md:p-8 text-amber-50">
        
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-amber-500/50 bg-amber-950/80 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-amber-300 shadow">
            <span>✨ Renovation Unlocked!</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-amber-100 mt-2">
            Choose Style for {renovationName}
          </h2>
          <p className="text-sm text-amber-200/80 mt-1">
            Customize your café&apos;s look! Pick your favorite design style.
          </p>
        </div>

        {/* 3 Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {options.map((option, idx) => {
            const isSelected = selectedIdx === idx;
            return (
              <button
                key={option.id}
                onClick={() => {
                  sounds.playPop();
                  setSelectedIdx(idx);
                }}
                className={`group relative flex flex-col items-center justify-between rounded-2xl border-4 p-4 text-center transition-all ${
                  isSelected
                    ? "border-amber-400 bg-amber-900/90 shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-[1.03]"
                    : "border-amber-900/60 bg-amber-950/40 hover:border-amber-600 hover:bg-amber-950/70"
                }`}
              >
                {/* Checkmark badge */}
                {isSelected && (
                  <div className="absolute -top-3 -right-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-amber-900 bg-amber-400 font-black text-amber-950 text-sm shadow">
                    ✓
                  </div>
                )}

                <div
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-amber-200/40 text-3xl shadow-inner mb-3"
                  style={{ backgroundColor: option.previewColor }}
                >
                  {option.icon}
                </div>

                <div className="font-heading font-bold text-sm text-amber-100 mb-1">
                  {option.name}
                </div>

                <div className="text-xs text-amber-200/70 leading-tight">
                  {option.description}
                </div>
              </button>
            );
          })}
        </div>

        {/* Large Preview Card */}
        <div className="rounded-2xl border-2 border-amber-800 bg-amber-950/60 p-4 mb-6 text-center flex items-center justify-center gap-4">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-4xl shadow"
            style={{ backgroundColor: currentOption.previewColor }}
          >
            {currentOption.icon}
          </div>
          <div className="text-left">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Selected Style
            </div>
            <div className="font-heading font-extrabold text-lg text-amber-100">
              {currentOption.name}
            </div>
            <div className="text-xs text-amber-200/80">
              {currentOption.description}
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <button
          onClick={handleConfirm}
          className="btn-gs-green font-heading w-full py-4 text-xl font-black uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2"
        >
          <span>APPLY DECORATION</span>
          <span className="text-2xl">✨</span>
        </button>

      </div>
    </div>
  );
}
