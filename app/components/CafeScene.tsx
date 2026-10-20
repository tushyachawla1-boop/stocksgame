"use client";

import React from "react";
import { DecorChoice, DECOR_OPTIONS } from "./DecorSelectorModal";
import { sounds } from "./SoundManager";

export type HotspotItem = {
  renovationName: string;
  level: number;
  icon: string;
  top: string;
  left: string;
};

const HOTSPOTS: HotspotItem[] = [
  { renovationName: "Repair tables", level: 1, icon: "🪑", top: "74%", left: "22%" },
  { renovationName: "Repair espresso machine", level: 2, icon: "☕", top: "42%", left: "76%" },
  { renovationName: "Restock counter", level: 3, icon: "🥐", top: "54%", left: "54%" },
  { renovationName: "Open patio", level: 4, icon: "🌿", top: "78%", left: "86%" },
  { renovationName: "Upgrade seating", level: 5, icon: "🛋️", top: "74%", left: "44%" },
  { renovationName: "Paint the storefront", level: 6, icon: "🎨", top: "22%", left: "50%" },
  { renovationName: "Install new machine", level: 7, icon: "⚙️", top: "42%", left: "90%" },
  { renovationName: "Unlock second location", level: 8, icon: "🏪", top: "30%", left: "14%" },
  { renovationName: "Add delivery counter", level: 9, icon: "🛵", top: "56%", left: "10%" },
  { renovationName: "Save the business", level: 10, icon: "🏆", top: "12%", left: "50%" },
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

  // Fallback to default decor option if completed but not explicitly selected
  const tableDecor = decorChoices["Repair tables"] || (isTablesDone ? DECOR_OPTIONS["Repair tables"][0] : undefined);
  const machineDecor = decorChoices["Repair espresso machine"] || (isMachineDone ? DECOR_OPTIONS["Repair espresso machine"][0] : undefined);
  const counterDecor = decorChoices["Restock counter"] || (isCounterDone ? DECOR_OPTIONS["Restock counter"][0] : undefined);
  const patioDecor = decorChoices["Open patio"] || (isPatioDone ? DECOR_OPTIONS["Open patio"][0] : undefined);
  const seatingDecor = decorChoices["Upgrade seating"] || (isSeatingDone ? DECOR_OPTIONS["Upgrade seating"][0] : undefined);
  const storefrontDecor = decorChoices["Paint the storefront"] || (isStorefrontDone ? DECOR_OPTIONS["Paint the storefront"][0] : undefined);
  const newMachineDecor = decorChoices["Install new machine"] || (isNewMachineDone ? DECOR_OPTIONS["Install new machine"][0] : undefined);
  const secondLocDecor = decorChoices["Unlock second location"] || (isSecondLocationDone ? DECOR_OPTIONS["Unlock second location"][0] : undefined);
  const deliveryDecor = decorChoices["Add delivery counter"] || (isDeliveryDone ? DECOR_OPTIONS["Add delivery counter"][0] : undefined);
  const victoryDecor = decorChoices["Save the business"] || (isVictoryDone ? DECOR_OPTIONS["Save the business"][0] : undefined);

  // Dynamic Storefront Wall Colors
  const wallBgColor = isStorefrontDone && storefrontDecor ? storefrontDecor.previewColor : "#e7e5e4";
  const wallAccentColor = isStorefrontDone && storefrontDecor ? storefrontDecor.accentColor : "#f59e0b";

  return (
    <div className="relative h-[540px] md:h-[600px] w-full overflow-hidden rounded-3xl border-4 border-amber-950 shadow-2xl select-none bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100">
      
      {/* 1. SKY & NATURAL ENVIRONMENT */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500 via-sky-300 to-amber-100">
        <div className="absolute top-3 left-[8%] opacity-80 animate-float text-4xl">☁️</div>
        <div className="absolute top-7 right-[18%] opacity-70 animate-float text-5xl" style={{ animationDelay: "1.2s" }}>☁️</div>
        <div className="absolute top-2 left-[55%] opacity-60 animate-float text-3xl" style={{ animationDelay: "2.4s" }}>☁️</div>
        <div className="absolute -top-10 -right-10 h-48 w-48 rounded-full bg-yellow-200/40 blur-2xl animate-pulse" />
      </div>

      {/* 2. GROUND LAWN & COBBLESTONE PATHWAY */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-b from-emerald-600 via-emerald-800 to-emerald-950 border-t-4 border-emerald-500">
        <div className="absolute top-2 left-[4%] text-emerald-300 text-xl">🌱🌿</div>
        <div className="absolute top-3 left-[30%] text-emerald-300 text-lg">🌱</div>
        <div className="absolute top-2 right-[20%] text-emerald-300 text-xl">🌿🌱</div>
        {/* Cobblestone walkway to the door */}
        <div className="absolute bottom-0 left-[38%] w-[12%] h-full bg-amber-900/30 border-x-2 border-amber-800/40 opacity-70 flex flex-col justify-around items-center">
          <div className="w-8 h-2.5 rounded-full bg-amber-800/40" />
          <div className="w-10 h-3 rounded-full bg-amber-800/40" />
          <div className="w-7 h-2 rounded-full bg-amber-800/40" />
        </div>
      </div>

      {/* 3. OUTDOOR PATIO DECK (Right Side - Level 4) */}
      <div className="absolute right-[2%] bottom-[5%] h-[34%] w-[25%] z-10 transition-all duration-500">
        {isPatioDone ? (
          <div
            className="h-full w-full rounded-2xl border-3 border-amber-900 p-2.5 shadow-2xl flex flex-col justify-between transition-all animate-modal-pop relative overflow-hidden"
            style={{ backgroundColor: patioDecor?.previewColor || "#15803d" }}
          >
            {/* Hanging String Lights */}
            <div className="flex justify-between text-yellow-200 text-xs tracking-widest opacity-90">
              <span>✨</span><span>✨</span><span>✨</span><span>✨</span>
            </div>

            {/* Header */}
            <div className="flex items-center justify-between text-amber-50">
              <span className="font-heading text-[11px] font-black drop-shadow tracking-wider">
                GARDEN PATIO
              </span>
              <span className="text-xl animate-bounce">{patioDecor?.icon || "🪴"}</span>
            </div>

            {/* Patio Furniture and Plants */}
            <div className="flex justify-around items-end my-1 text-2xl">
              <span className="hover:scale-125 transition-transform cursor-pointer">🪴</span>
              <div className="flex flex-col items-center">
                <span className="text-lg">☂️</span>
                <span className="text-base">🪑</span>
              </div>
              <span className="hover:scale-125 transition-transform cursor-pointer">🌸</span>
            </div>

            {/* Status Ribbon */}
            <div className="rounded-xl bg-black/50 p-1 text-center text-[9px] font-black text-amber-200 border border-amber-400/30 shadow">
              ✓ {patioDecor?.name || "Lush Garden Haven"}
            </div>
          </div>
        ) : (
          /* Broken Overgrown Patio */
          <div className="h-full w-full rounded-2xl border-3 border-dashed border-red-800/70 bg-red-950/30 p-2 shadow-inner flex flex-col justify-between items-center text-center backdrop-blur-xs">
            <div className="flex items-center gap-1 text-[9px] font-black uppercase text-red-300 bg-red-900/60 px-2 py-0.5 rounded-full">
              <span>🔒 PATIO CLOSED</span>
            </div>
            <div className="my-auto flex flex-col items-center">
              <span className="text-2xl opacity-70">🥀</span>
              <span className="text-[10px] font-bold text-red-200/90 leading-tight mt-1">
                Overgrown Weeds &amp; Mud
              </span>
            </div>
            <div className="text-[8px] font-bold text-amber-300/80 bg-black/40 px-2 py-0.5 rounded-md">
              Unlock at Level 4
            </div>
          </div>
        )}
      </div>

      {/* 4. MAIN CAFÉ BUILDING FACADE & INTERIOR */}
      <div
        className="absolute left-[4%] right-[24%] top-[12%] bottom-[6%] rounded-3xl border-6 transition-all duration-700 shadow-2xl overflow-hidden flex flex-col"
        style={{
          backgroundColor: wallBgColor,
          borderColor: isStorefrontDone ? "#3f2714" : "#292524",
        }}
      >
        
        {/* ROOF AWNING & SIGNBOARD (Level 6) */}
        <div
          className="relative h-18 border-b-4 flex items-center justify-center transition-all shadow-md shrink-0"
          style={{
            backgroundColor: isStorefrontDone ? wallBgColor : "#3e322a",
            borderColor: "#292524",
          }}
        >
          {/* Awning Stripes */}
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 24px, ${wallAccentColor} 24px, ${wallAccentColor} 48px)`,
            }}
          />

          {/* Scalloped Awning Fringe */}
          <div className="absolute -bottom-2 inset-x-0 flex justify-around overflow-hidden z-10 pointer-events-none">
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                className="w-4 h-3 rounded-b-full shadow"
                style={{ backgroundColor: isStorefrontDone ? wallAccentColor : "#543d2b" }}
              />
            ))}
          </div>

          {/* Café Name Sign */}
          <div
            className={`relative rounded-2xl border-3 px-5 py-2 shadow-2xl flex items-center gap-2.5 transition-all z-20 ${
              isStorefrontDone ? "scale-102 ring-2 ring-yellow-300" : ""
            }`}
            style={{
              backgroundColor: wallAccentColor,
              borderColor: isStorefrontDone ? "#ffffff" : "#78350f",
              color: "#1c1917",
            }}
          >
            <span className="text-2xl animate-float">☕</span>
            <div className="text-center">
              <span className="font-heading font-black tracking-widest text-xs md:text-base uppercase drop-shadow-sm block leading-tight">
                {isStorefrontDone && storefrontDecor ? storefrontDecor.name : "SHARMA'S CAFÉ & ROASTERY"}
              </span>
              <span className="text-[9px] font-extrabold tracking-wider opacity-80 block uppercase">
                {isStorefrontDone ? "✨ Grand Restored Facade" : "⚠️ Needs Storefront Repaint"}
              </span>
            </div>
            {isVictoryDone && <span className="text-2xl animate-bounce">🏆</span>}
          </div>
        </div>

        {/* INTERIOR ROOM FLOORING & WALLPAPER */}
        <div className="relative flex-1 bg-amber-50 p-3 shadow-inner overflow-hidden flex flex-col justify-between">
          {/* Parquet Floor Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(180,83,9,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(180,83,9,0.08)_1px,transparent_1px)] bg-[size:28px_28px]" />

          {/* TOP SECTION: Second Location, Delivery Hatch & Main Door */}
          <div className="relative z-10 flex items-start justify-between h-[36%] gap-2 mb-1">
            
            {/* 1. Branch #2 Door (Level 8) */}
            <div className="h-full w-[20%] rounded-t-xl border-3 border-amber-900 bg-sky-100 shadow-md flex flex-col items-center justify-between p-1 overflow-hidden">
              {isSecondLocationDone ? (
                <div
                  className="h-full w-full rounded-t-lg p-1 text-center flex flex-col justify-between animate-modal-pop shadow-inner"
                  style={{ backgroundColor: secondLocDecor?.previewColor || "#4338ca", color: "#ffffff" }}
                >
                  <div className="text-[8px] font-black uppercase tracking-tighter">BRANCH #2</div>
                  <div className="text-2xl my-auto animate-float">{secondLocDecor?.icon || "🏢"}</div>
                  <div className="text-[8px] font-bold truncate bg-black/40 rounded px-1">{secondLocDecor?.name || "Tech Kiosk"}</div>
                </div>
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center text-center p-1 border-2 border-dashed border-amber-800/40 rounded-t-lg bg-amber-900/10">
                  <span className="text-lg opacity-40">🚪</span>
                  <span className="text-[8px] font-extrabold text-amber-900/60 leading-tight">Branch #2 Expansion</span>
                </div>
              )}
            </div>

            {/* 2. Express Delivery Window (Level 9) */}
            {isDeliveryDone ? (
              <div
                className="h-[88%] w-[18%] rounded-xl border-3 border-amber-900 p-1 shadow-lg flex flex-col items-center justify-between animate-modal-pop text-white"
                style={{ backgroundColor: deliveryDecor?.previewColor || "#b91c1c" }}
              >
                <div className="text-[8px] font-black uppercase tracking-tighter">EXPRESS HATCH</div>
                <div className="text-2xl animate-bounce">{deliveryDecor?.icon || "🛵"}</div>
                <div className="text-[8px] font-bold text-center leading-tight truncate bg-black/40 rounded w-full">
                  {deliveryDecor?.name || "Fast Dispatch"}
                </div>
              </div>
            ) : (
              <div className="h-[80%] w-[16%] rounded-xl border-2 border-dashed border-amber-800/40 bg-amber-900/10 flex flex-col items-center justify-center text-center p-1">
                <span className="text-base opacity-40">🛵</span>
                <span className="text-[7px] font-bold text-amber-900/50">Delivery Window</span>
              </div>
            )}

            {/* 3. Center Welcome Entrance */}
            <div className="h-full w-[16%] rounded-t-2xl border-4 border-b-0 border-amber-950 bg-amber-100 shadow-md flex flex-col items-center justify-between p-1 relative">
              <div className="text-[8px] font-black text-amber-950 uppercase tracking-tighter">WELCOME</div>
              <div className="text-xl">🚪</div>
              <div className="h-3 w-1 rounded-full bg-amber-950 self-end mr-1 mb-2" />
            </div>

            {/* 4. Wall Clock & Menu Board */}
            <div className="h-[85%] w-[32%] rounded-xl border-2 border-amber-900 bg-amber-950/80 p-1.5 shadow flex items-center justify-between text-amber-100">
              <div className="flex flex-col text-[8px] font-bold text-amber-300">
                <span>☕ Espresso ₹120</span>
                <span>🥐 Croissant ₹150</span>
                <span>🥤 Cold Brew ₹180</span>
              </div>
              <span className="text-xl animate-pulse">🕰️</span>
            </div>
          </div>

          {/* BOTTOM SECTION: DINING AREA (LEFT) + BARISTA BAR (RIGHT) */}
          <div className="relative z-10 flex items-stretch justify-between h-[60%] gap-3">
            
            {/* LEFT: DINING TABLES & LOUNGE (Levels 1 & 5) */}
            <div className="w-[50%] flex items-stretch gap-2">
              
              {/* MAIN DINING TABLES (Level 1) */}
              {isTablesDone ? (
                <div
                  className="flex-1 rounded-2xl border-3 border-amber-950 p-2.5 shadow-xl flex flex-col justify-between transition-all text-white relative overflow-hidden animate-modal-pop"
                  style={{ backgroundColor: tableDecor?.previewColor || "#854d0e" }}
                >
                  {/* Subtle Wood/Marble Texture Overlay */}
                  <div className="absolute inset-0 bg-white/10 opacity-30 pointer-events-none" />

                  {/* Header & Style Name */}
                  <div className="flex items-center justify-between relative z-10">
                    <span className="font-heading text-[11px] font-black drop-shadow tracking-tight">
                      {tableDecor?.name || "Warm Oak Tables"}
                    </span>
                    <span className="text-base animate-bounce">{tableDecor?.icon || "🪑"}</span>
                  </div>

                  {/* Table Scene: Steaming Coffee, Croissants, and Happy Patrons */}
                  <div className="relative z-10 flex justify-around items-center my-1 bg-black/25 rounded-xl py-1.5 px-1 border border-white/10">
                    <div className="flex flex-col items-center">
                      <span className="text-sm">☕</span>
                      <span className="text-[7px] font-bold text-yellow-200">♨️ Fresh</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-base animate-float">🧑‍💼</span>
                      <span className="text-[7px] font-bold text-emerald-200">Happy!</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-sm">🥐</span>
                      <span className="text-[7px] font-bold text-yellow-200">Flaky</span>
                    </div>
                    <div className="flex flex-col items-center hidden sm:flex">
                      <span className="text-base animate-float" style={{ animationDelay: "0.8s" }}>👩‍💻</span>
                      <span className="text-[7px] font-bold text-sky-200">Seated</span>
                    </div>
                  </div>

                  {/* Verified Restored Ribbon */}
                  <div className="relative z-10 rounded-lg bg-emerald-950/80 border border-emerald-400/50 px-2 py-0.5 text-center text-[9px] font-black text-emerald-200 shadow">
                    ✨ FULLY SEATED &amp; SERVED ✓
                  </div>
                </div>
              ) : (
                /* BROKEN TABLES (Initial Unrestored State) */
                <div className="flex-1 rounded-2xl border-3 border-dashed border-red-800 bg-red-950/25 p-2 shadow-inner flex flex-col justify-between items-center text-center relative overflow-hidden backdrop-blur-xs">
                  <div className="w-full bg-red-900/70 border border-red-700/80 rounded-md py-0.5 text-[8px] font-black text-red-200 tracking-wider uppercase animate-pulse">
                    ⚠️ HAZARD: BROKEN TABLES
                  </div>

                  <div className="my-auto flex flex-col items-center">
                    <span className="text-3xl filter grayscale opacity-60">🪑💥</span>
                    <span className="text-[10px] font-black text-red-300 mt-1">
                      Cracked Wood &amp; Dust
                    </span>
                    <span className="text-[8px] text-amber-200/70 font-semibold">
                      0 Seats • Needs Day 1 Repair
                    </span>
                  </div>

                  <button
                    onClick={() => onOpenPuzzleByRenovation("Repair tables")}
                    className="w-full btn-gs-green py-1 rounded-lg text-[9px] font-black uppercase tracking-wider shadow"
                  >
                    REPAIR TABLES →
                  </button>
                </div>
              )}

              {/* VIP SOFA LOUNGE (Level 5) */}
              {isSeatingDone ? (
                <div
                  className="w-[45%] rounded-2xl border-3 border-amber-950 p-2 shadow-xl flex flex-col justify-between transition-all text-white animate-modal-pop relative overflow-hidden"
                  style={{ backgroundColor: seatingDecor?.previewColor || "#6b21a8" }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-[10px] font-black truncate">{seatingDecor?.name || "Plush Sofa"}</span>
                    <span className="text-base">{seatingDecor?.icon || "🛋️"}</span>
                  </div>
                  <div className="my-auto flex items-center justify-center gap-1">
                    <span className="text-2xl animate-float">🛋️</span>
                    <span className="text-lg">🧑‍🎨</span>
                  </div>
                  <div className="rounded-md bg-white/20 text-center text-[8px] font-bold py-0.5">
                    Plush Lounge ✓
                  </div>
                </div>
              ) : (
                <div className="w-[38%] rounded-2xl border-2 border-dashed border-amber-800/40 bg-amber-950/20 p-1.5 flex flex-col justify-between items-center text-center">
                  <span className="text-[7px] font-bold text-amber-900/60 uppercase">Lounge Area</span>
                  <span className="text-xl opacity-40">🪑💤</span>
                  <span className="text-[7px] text-amber-900/50">Level 5</span>
                </div>
              )}
            </div>

            {/* RIGHT: BARISTA ESPRESSO BAR & BAKERY COUNTER (Levels 2, 3, 7) */}
            <div className="w-[48%] rounded-2xl border-3 border-amber-950 bg-amber-950/20 p-2 flex flex-col justify-between shadow-lg">
              
              {/* TOP: ESPRESSO BAR MACHINES (Levels 2 & 7) */}
              <div className="flex items-stretch justify-around h-[50%] gap-2">
                
                {/* 1. Primary Espresso Machine (Level 2) */}
                {isMachineDone ? (
                  <div
                    className="flex-1 rounded-xl border-3 border-amber-950 p-1.5 shadow-md flex flex-col justify-between text-white animate-modal-pop relative overflow-hidden"
                    style={{ backgroundColor: machineDecor?.previewColor || "#991b1b" }}
                  >
                    <div className="flex items-center justify-between text-[8px] font-black uppercase text-amber-200">
                      <span>ESPRESSO BAR</span>
                      <span>♨️</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 my-auto">
                      <span className="text-2xl drop-shadow animate-pulse">☕</span>
                      <span className="text-lg">🫘</span>
                    </div>
                    <div className="text-[8px] font-bold truncate text-center bg-black/40 rounded px-1">
                      {machineDecor?.name || "Ruby Roaster"} ✓
                    </div>
                  </div>
                ) : (
                  /* Broken Espresso Machine */
                  <div className="flex-1 rounded-xl border-2 border-dashed border-red-800 bg-red-950/30 p-1 text-center text-[8px] font-bold text-red-200 flex flex-col items-center justify-between">
                    <span className="text-[7px] font-black uppercase text-red-300">⚠️ BROKEN MACHINE</span>
                    <span className="text-2xl opacity-60">⚙️💨</span>
                    <span className="text-[7px] text-red-300/80">Leaking Boiler</span>
                  </div>
                )}

                {/* 2. Pro Nitro Machine (Level 7) */}
                {isNewMachineDone ? (
                  <div
                    className="w-[42%] rounded-xl border-3 border-amber-950 p-1.5 shadow-md flex flex-col items-center justify-between text-white animate-modal-pop"
                    style={{ backgroundColor: newMachineDecor?.previewColor || "#0284c7" }}
                  >
                    <div className="text-[7px] font-black uppercase text-amber-200">NITRO TAP</div>
                    <div className="text-xl animate-float">{newMachineDecor?.icon || "⚡"}</div>
                    <div className="text-[7px] font-bold truncate max-w-full text-center bg-black/30 rounded px-1">
                      {newMachineDecor?.name || "Nitro"}
                    </div>
                  </div>
                ) : (
                  <div className="w-[30%] rounded-xl border-2 border-dashed border-amber-800/40 bg-amber-950/20 p-1 flex flex-col items-center justify-center text-center">
                    <span className="text-base opacity-30">⚡</span>
                    <span className="text-[6px] text-amber-900/50">Level 7</span>
                  </div>
                )}
              </div>

              {/* BOTTOM: BAKERY PASTRY DISPLAY COUNTER (Level 3) */}
              <div className="h-[46%] rounded-xl border-3 border-amber-950 bg-amber-900 p-1.5 shadow-lg flex items-center justify-between text-amber-50 relative overflow-hidden">
                <div className="font-heading font-black text-[10px] leading-tight flex flex-col">
                  <span>BARISTA COUNTER</span>
                  <span className="text-[8px] text-amber-300 font-medium">Order Here</span>
                </div>

                {isCounterDone ? (
                  <div
                    className="h-full px-2 rounded-lg border-2 border-amber-300 shadow flex items-center gap-1.5 text-white animate-modal-pop"
                    style={{ backgroundColor: counterDecor?.previewColor || "#b45309" }}
                  >
                    <span className="text-lg animate-bounce">{counterDecor?.icon || "🥐"}</span>
                    <div className="flex flex-col">
                      <span className="text-[8px] font-black text-amber-200">FRESH BAKERY</span>
                      <span className="text-[7px] font-bold text-amber-100 truncate">{counterDecor?.name || "Pastry Case"}</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-[8px] font-bold text-red-200 bg-red-950/80 px-2 py-1 rounded border border-red-700/80">
                    <span>🕸️</span>
                    <span>Empty Display</span>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* 5. VICTORY CELEBRATION TROPHY BANNER (Level 10) */}
        {isVictoryDone && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full border-3 border-yellow-400 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-1 font-heading font-black text-xs text-amber-950 shadow-2xl flex items-center gap-2 animate-bounce z-40">
            <span className="text-lg">{victoryDecor?.icon || "🏆"}</span>
            <span>{victoryDecor?.name || "CAFÉ SAVED & RESTORED TO GLORY!"}</span>
          </div>
        )}

      </div>

      {/* 5. INTERACTIVE HOTSPOT PINS */}
      {HOTSPOTS.map((spot) => {
        const isCompleted = completed.includes(spot.renovationName);

        return (
          <div
            key={spot.renovationName}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-30"
            style={{ top: spot.top, left: spot.left }}
          >
            {isCompleted ? (
              /* Completed Star Pin Badge */
              <div
                title={`${spot.renovationName} - Restored! Click to edit style.`}
                className="group relative flex h-9 w-9 items-center justify-center rounded-full border-3 border-yellow-200 bg-gradient-to-tr from-amber-500 to-yellow-400 font-bold text-amber-950 shadow-[0_0_12px_rgba(250,204,21,0.8)] transition-transform hover:scale-130 cursor-pointer"
                onClick={() => {
                  sounds.playPop();
                  onOpenPuzzleByRenovation(spot.renovationName);
                }}
              >
                <span className="text-base">⭐</span>
                <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-600 text-[9px] font-black text-white border border-white">
                  ✓
                </span>
              </div>
            ) : (
              /* Active Pulsing Hotspot Button */
              <button
                onClick={() => {
                  sounds.playPop();
                  onOpenPuzzleByRenovation(spot.renovationName);
                }}
                className="group relative flex flex-col items-center cursor-pointer"
              >
                {/* Tooltip */}
                <div className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border-2 border-amber-400 bg-amber-950 px-2 py-0.5 text-[10px] font-bold text-amber-200 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  Day {spot.level}: {spot.renovationName}
                </div>

                <div className="animate-hotspot flex h-11 w-11 items-center justify-center rounded-full border-3 border-amber-200 bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 shadow-[0_0_18px_rgba(245,158,11,1)] transition-transform group-hover:scale-125">
                  <span className="text-xl">{spot.icon}</span>
                </div>

                <div className="mt-0.5 rounded-full border border-amber-900 bg-amber-950 px-1.5 py-0.2 font-heading text-[9px] font-black text-amber-300 shadow">
                  L{spot.level}
                </div>
              </button>
            )}
          </div>
        );
      })}

      {/* 6. TOP RESTORATION PROGRESS BADGE */}
      <div className="absolute top-3 left-3 z-20 rounded-full border-2 border-amber-700 bg-amber-950/90 px-3.5 py-1 shadow-lg backdrop-blur-sm flex items-center gap-2 text-xs font-bold text-amber-200">
        <span className="text-base">🏛️</span>
        <span>
          Café Status:{" "}
          <strong className="text-amber-400">
            {completed.length === 0
              ? "Day 1 (Closed & Needs Repair)"
              : completed.length < 4
              ? `Restoring (${completed.length}/10 Transformed)`
              : completed.length < 10
              ? `Bustling Hub (${completed.length}/10)`
              : "Thriving Empire! 🏆"}
          </strong>
        </span>
      </div>

    </div>
  );
}
