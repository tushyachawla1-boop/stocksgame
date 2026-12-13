"use client";

import React, { useState, useRef, useEffect } from "react";
import { DecorChoice, DECOR_OPTIONS } from "./DecorSelectorModal";
import { sounds } from "./SoundManager";

export type HotspotItem = {
  renovationName: string;
  level: number;
  icon: string;
  top: string;
  left: string;
  label: string;
};

const HOTSPOTS: HotspotItem[] = [
  { renovationName: "Repair tables", level: 1, icon: "🪑", top: "72%", left: "22%", label: "Tables & Seating" },
  { renovationName: "Repair espresso machine", level: 2, icon: "☕", top: "45%", left: "36%", label: "Espresso Bar" },
  { renovationName: "Restock counter", level: 3, icon: "🥐", top: "62%", left: "58%", label: "Bakery Showcase" },
  { renovationName: "Open patio", level: 4, icon: "🌿", top: "54%", left: "86%", label: "Garden Patio" },
  { renovationName: "Upgrade seating", level: 5, icon: "🛋️", top: "86%", left: "46%", label: "Lounge Seating" },
  { renovationName: "Paint the storefront", level: 6, icon: "🎨", top: "14%", left: "52%", label: "Lighting & Facade" },
  { renovationName: "Install new machine", level: 7, icon: "⚙️", top: "26%", left: "46%", label: "Back Shelves" },
  { renovationName: "Unlock second location", level: 8, icon: "🏪", top: "34%", left: "32%", label: "Branch #2 Arch" },
  { renovationName: "Add delivery counter", level: 9, icon: "🛵", top: "58%", left: "44%", label: "Order Hatch" },
  { renovationName: "Save the business", level: 10, icon: "🏆", top: "8%", left: "50%", label: "Grand Trophy" },
];

interface CafeSceneProps {
  completed: string[];
  decorChoices: Record<string, DecorChoice>;
  progress: number;
  onOpenPuzzleByRenovation: (renovationName: string) => void;
}

export default function CafeScene({
  completed,
  decorChoices,
  progress,
  onOpenPuzzleByRenovation,
}: CafeSceneProps) {
  const [peekBroken, setPeekBroken] = useState(false);

  // Completion Flags
  const isTablesDone = completed.includes("Repair tables");
  const isMachineDone = completed.includes("Repair espresso machine");
  const isCounterDone = completed.includes("Restock counter");
  const isPatioDone = completed.includes("Open patio");
  const isSeatingDone = completed.includes("Upgrade seating");
  const isStorefrontDone = completed.includes("Paint the storefront");
  const isNewMachineDone = completed.includes("Install new machine");
  const isSecondLocationDone = completed.includes("Unlock second location");
  const isDeliveryDone = completed.includes("Add delivery counter");
  const isVictoryDone = completed.includes("Save the business");

  // Custom decor choices
  const tableDecor = decorChoices["Repair tables"] || (isTablesDone ? DECOR_OPTIONS["Repair tables"][0] : undefined);
  const machineDecor = decorChoices["Repair espresso machine"] || (isMachineDone ? DECOR_OPTIONS["Repair espresso machine"][0] : undefined);
  const counterDecor = decorChoices["Restock counter"] || (isCounterDone ? DECOR_OPTIONS["Restock counter"][0] : undefined);
  const patioDecor = decorChoices["Open patio"] || (isPatioDone ? DECOR_OPTIONS["Open patio"][0] : undefined);

  // Find next active renovation to highlight with a bouncing priority halo
  const nextHotspot = HOTSPOTS.find((h) => !completed.includes(h.renovationName)) || HOTSPOTS[0];

  // On phones, pan the café so the next task is in view
  const stageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const x = (parseFloat(nextHotspot.left) / 100) * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left: x, behavior: "smooth" });
  }, [nextHotspot.left]);

  return (
    <div className="relative w-full h-full md:h-auto md:aspect-[16/9] md:min-h-[560px] rounded-3xl overflow-hidden border-4 border-amber-950 shadow-2xl select-none bg-stone-900 group">
      
      {/* Swipeable stage: keeps the artwork's own shape so hotspots stay on their objects on narrow screens */}
      <div ref={stageRef} className="absolute inset-0 overflow-x-auto overflow-y-hidden overscroll-x-contain">
      <div className="relative h-full min-w-full aspect-[1376/768]">

      {/* 1. BASE LAYER: RUN-DOWN / BROKEN CAFÉ */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/cafe_broken.jpg"
        alt="Run-down Café Interior"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
      />

      {/* 2. DYNAMIC RESTORATION OVERLAYS (Only shown when NOT peeking broken state) */}
      {!peekBroken && (
        <>
          {/* LEVEL 1: RESTORED TABLES & SEATING */}
          {isTablesDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(0% 32%, 39% 32%, 46% 100%, 0% 100%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Restored Tables"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 2: RESTORED ESPRESSO MACHINE & BARISTA */}
          {isMachineDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(24% 28%, 49% 28%, 49% 68%, 24% 68%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Restored Espresso Machine"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 3: RESTORED BAKERY SHOWCASE */}
          {isCounterDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(44% 38%, 73% 38%, 73% 86%, 44% 86%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Restored Pastry Showcase"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 4: RESTORED SUNLIT GARDEN PATIO */}
          {isPatioDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(68% 4%, 100% 4%, 100% 100%, 68% 100%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Restored Garden Patio"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 5: UPGRADED FOREGROUND SEATING */}
          {isSeatingDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(5% 62%, 55% 62%, 55% 100%, 5% 100%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Upgraded Seating"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 6: STRING LIGHTS & COFFERED CEILING */}
          {isStorefrontDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(0% 0%, 70% 0%, 70% 36%, 0% 36%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Restored Ceiling & Lights"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 7: BACK COFFEE SHELVES */}
          {isNewMachineDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(40% 12%, 67% 12%, 67% 42%, 40% 42%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Back Shelves"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 8: SECOND LOCATION ARCH */}
          {isSecondLocationDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(27% 16%, 42% 16%, 42% 44%, 27% 44%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Second Branch"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 9: DELIVERY HATCH */}
          {isDeliveryDone && (
            <div
              className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-700 animate-modal-pop"
              style={{
                clipPath: "polygon(34% 45%, 49% 45%, 49% 82%, 34% 82%)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Delivery Hatch"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* LEVEL 10: 100% UNRESTRICTED GRAND VICTORY */}
          {isVictoryDone && (
            <div className="absolute inset-0 w-full h-full pointer-events-none transition-all duration-1000 animate-modal-pop">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cafe_restored.jpg"
                alt="Fully Restored Thriving Café"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </>
      )}

      {/* 3. VISUAL STATUS CALLOUTS OVER RESTORED AREAS */}
      {!peekBroken && (
        <div className="absolute inset-0 pointer-events-none">
          {isTablesDone && (
            <div className="absolute top-[35%] left-[6%] rounded-full bg-emerald-950/85 border border-emerald-400 px-2.5 py-0.5 text-[9px] font-black uppercase text-emerald-200 shadow-xl flex items-center gap-1 animate-modal-pop">
              <span>✓</span>
              <span>{tableDecor?.name || "Tables Restored"}</span>
            </div>
          )}

          {isMachineDone && (
            <div className="absolute top-[28%] left-[32%] rounded-full bg-emerald-950/85 border border-emerald-400 px-2.5 py-0.5 text-[9px] font-black uppercase text-emerald-200 shadow-xl flex items-center gap-1 animate-modal-pop">
              <span>✓</span>
              <span>{machineDecor?.name || "Espresso Machine Active"}</span>
            </div>
          )}

          {isCounterDone && (
            <div className="absolute top-[40%] left-[54%] rounded-full bg-emerald-950/85 border border-emerald-400 px-2.5 py-0.5 text-[9px] font-black uppercase text-emerald-200 shadow-xl flex items-center gap-1 animate-modal-pop">
              <span>✓</span>
              <span>{counterDecor?.name || "Fresh Pastries Stocked"}</span>
            </div>
          )}

          {isPatioDone && (
            <div className="absolute top-[12%] right-[8%] rounded-full bg-emerald-950/85 border border-emerald-400 px-2.5 py-0.5 text-[9px] font-black uppercase text-emerald-200 shadow-xl flex items-center gap-1 animate-modal-pop">
              <span>✓</span>
              <span>{patioDecor?.name || "Sunlit Patio Open"}</span>
            </div>
          )}
        </div>
      )}

      {/* 4. TASTEFUL INTERACTIVE HOTSPOTS */}
      {HOTSPOTS.map((spot) => {
        const isCompleted = completed.includes(spot.renovationName);
        const isNextTarget = !isCompleted && spot.level === nextHotspot.level;

        return (
          <div
            key={spot.renovationName}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto"
            style={{ top: spot.top, left: spot.left }}
          >
            {isCompleted ? (
              /* Tasteful Golden Star Badge for Completed Areas */
              <button
                onClick={() => {
                  sounds.playPop();
                  onOpenPuzzleByRenovation(spot.renovationName);
                }}
                title={`${spot.renovationName}: Restored! Click to change style.`}
                className="group flex h-8 w-8 items-center justify-center rounded-full border-2 border-yellow-200 bg-gradient-to-tr from-amber-500 to-yellow-400 font-bold text-amber-950 shadow-[0_0_12px_rgba(250,204,21,0.8)] transition-transform hover:scale-130 cursor-pointer"
              >
                <span className="text-sm">⭐</span>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-600 text-[8px] font-black text-white border border-white">
                  ✓
                </span>
              </button>
            ) : isNextTarget ? (
              /* PRIMARY NEXT ACTION: Bouncing Attention-Grabbing Pin */
              <button
                onClick={() => {
                  sounds.playPop();
                  onOpenPuzzleByRenovation(spot.renovationName);
                }}
                className="group relative flex flex-col items-center cursor-pointer animate-bounce"
              >
                {/* Floating Tooltip Pill */}
                <div className="whitespace-nowrap rounded-xl border-2 border-yellow-300 bg-amber-950/95 px-2.5 py-1 text-[11px] font-black text-yellow-300 shadow-2xl mb-1 flex items-center gap-1.5 ring-2 ring-yellow-400/50">
                  <span className="animate-spin text-xs">✨</span>
                  <span>REPAIR: {spot.label}</span>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border-3 border-yellow-200 bg-gradient-to-tr from-yellow-400 via-amber-500 to-orange-500 shadow-[0_0_24px_rgba(250,204,21,1)] transition-transform group-hover:scale-125 ring-4 ring-yellow-400/40">
                  <span className="text-2xl">{spot.icon}</span>
                </div>

                <div className="mt-1 rounded-full border border-amber-900 bg-amber-950 px-2 py-0.5 font-heading text-[10px] font-black text-amber-300 shadow">
                  Day {spot.level}
                </div>
              </button>
            ) : null /* Do NOT render cluttered extra pins for future locked levels */}
          </div>
        );
      })}

      </div>
      </div>

      {/* 5. TOP HUD: RESTORATION PROGRESS & BEFORE/AFTER PEEK SWITCH */}
      <div className="absolute top-3 inset-x-3 z-30 flex items-center justify-between pointer-events-none">
        {/* Café Status Badge */}
        <div className="pointer-events-auto rounded-full border-2 border-amber-700 bg-amber-950/90 px-3.5 py-1.5 shadow-xl backdrop-blur-md flex items-center gap-2 text-xs font-bold text-amber-200">
          <span className="text-base">🏛️</span>
          <span>
            Sharma&apos;s Café:{" "}
            <strong className="text-amber-300">
              {completed.length === 0
                ? "Run-Down & Abandoned (Day 1)"
                : completed.length < 4
                ? `Transforming (${completed.length}/10 Restored)`
                : completed.length < 10
                ? `Bustling Hub (${completed.length}/10)`
                : "Thriving Flagship Empire! 🏆"}
            </strong>
          </span>
        </div>

        {/* Before / After Comparison Toggle Button */}
        {completed.length > 0 && (
          <button
            onMouseDown={() => setPeekBroken(true)}
            onMouseUp={() => setPeekBroken(false)}
            onTouchStart={() => setPeekBroken(true)}
            onTouchEnd={() => setPeekBroken(false)}
            className="pointer-events-auto btn-gs-gold px-3 py-1.5 rounded-xl font-heading font-black text-[11px] flex items-center gap-1.5 shadow-xl text-amber-950 transition-transform active:scale-95"
            title="Press and hold to view the abandoned café before your decisions"
          >
            <span>{peekBroken ? "👁️ Showing Abandoned Café" : "👁️ Hold to View 'Before' State"}</span>
          </button>
        )}
      </div>

      {/* 6. GRAND VICTORY BANNER AT 100% */}
      {isVictoryDone && !peekBroken && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-max max-w-[92%] z-40 rounded-full border-3 border-yellow-300 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-400 px-6 py-2 font-heading font-black text-sm text-amber-950 shadow-2xl flex items-center gap-2 animate-bounce">
          <span className="text-2xl">🏆</span>
          <span>SHARMA&apos;S CAFÉ IS FULLY SAVED &amp; THRIVING!</span>
          <span className="text-2xl">✨</span>
        </div>
      )}

    </div>
  );
}
