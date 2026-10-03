"use client";

import React from "react";
import { DecorChoice } from "./DecorSelectorModal";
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

  // Selected Decor Objects
  const storefrontDecor = decorChoices["Paint the storefront"];
  const tableDecor = decorChoices["Repair tables"];
  const machineDecor = decorChoices["Repair espresso machine"];
  const counterDecor = decorChoices["Restock counter"];
  const patioDecor = decorChoices["Open patio"];
  const seatingDecor = decorChoices["Upgrade seating"];
  const newMachineDecor = decorChoices["Install new machine"];
  const secondLocDecor = decorChoices["Unlock second location"];
  const deliveryDecor = decorChoices["Add delivery counter"];
  const victoryDecor = decorChoices["Save the business"];

  // Dynamic Storefront Wall Colors
  const wallBgColor = isStorefrontDone && storefrontDecor ? storefrontDecor.previewColor : "#e7e5e4";
  const wallAccentColor = isStorefrontDone && storefrontDecor ? storefrontDecor.accentColor : "#f59e0b";

  return (
    <div className="relative h-[500px] md:h-[560px] w-full overflow-hidden rounded-3xl border-4 border-amber-900 shadow-2xl select-none bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-100">
      
      {/* Sky & Sun Rays */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-500 via-sky-300 to-amber-100">
        <div className="absolute top-3 left-[8%] opacity-80 animate-float text-4xl">☁️</div>
        <div className="absolute top-7 right-[18%] opacity-70 animate-float text-5xl" style={{ animationDelay: "1.2s" }}>☁️</div>
        <div className="absolute top-2 left-[55%] opacity-60 animate-float text-3xl" style={{ animationDelay: "2.4s" }}>☁️</div>
        <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-yellow-200/40 blur-2xl animate-pulse" />
      </div>

      {/* Ground & Grass Lawn */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-b from-emerald-600 via-emerald-800 to-emerald-950 border-t-4 border-emerald-500">
        <div className="absolute top-2 left-[4%] text-emerald-400 text-xl">🌱🌿</div>
        <div className="absolute top-3 left-[30%] text-emerald-400 text-lg">🌱</div>
        <div className="absolute top-2 right-[20%] text-emerald-400 text-xl">🌿🌱</div>
      </div>

      {/* OUTDOOR PATIO DECK (Right Side) */}
      {isPatioDone && (
        <div
          className="absolute right-[3%] bottom-[5%] h-[32%] w-[24%] rounded-2xl border-3 border-amber-900 p-2 shadow-2xl flex flex-col justify-between transition-all animate-modal-pop"
          style={{ backgroundColor: patioDecor?.previewColor || "#15803d" }}
        >
          <div className="flex items-center justify-between text-amber-50">
            <span className="font-heading text-xs font-black drop-shadow">GARDEN PATIO</span>
            <span className="text-xl">{patioDecor?.icon || "🪴"}</span>
          </div>
          <div className="rounded-xl bg-amber-950/60 p-1.5 text-center text-[10px] font-bold text-amber-200">
            {patioDecor?.name || "Lush Plant Haven"}
          </div>
          <div className="flex justify-around text-2xl">
            <span>🪴</span>
            <span>🪑</span>
            <span>🪴</span>
          </div>
        </div>
      )}

      {/* MAIN CAFÉ BUILDING FACADE */}
      <div
        className="absolute left-[5%] right-[22%] top-[13%] bottom-[6%] rounded-2xl border-6 transition-all duration-700 shadow-2xl overflow-hidden"
        style={{
          backgroundColor: wallBgColor,
          borderColor: isStorefrontDone ? "#3f2714" : "#292524",
        }}
      >
        
        {/* ROOF AWNING & SIGNBOARD */}
        <div
          className="absolute inset-x-0 top-0 h-16 border-b-4 flex items-center justify-center transition-all shadow-md"
          style={{
            backgroundColor: isStorefrontDone ? wallBgColor : "#44403c",
            borderColor: "#292524",
          }}
        >
          {/* Awning Stripes */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 24px, ${wallAccentColor} 24px, ${wallAccentColor} 48px)`,
            }}
          />

          {/* Café Name Sign */}
          <div
            className="relative rounded-xl border-3 px-5 py-1.5 shadow-xl flex items-center gap-2 transition-all"
            style={{
              backgroundColor: wallAccentColor,
              borderColor: "#ffffff",
              color: "#1c1917",
            }}
          >
            <span className="text-xl">☕</span>
            <span className="font-heading font-black tracking-widest text-xs md:text-base uppercase drop-shadow-sm">
              {isStorefrontDone && storefrontDecor ? storefrontDecor.name : "SHARMA'S CAFÉ & ROASTERY"}
            </span>
            {isVictoryDone && <span className="text-xl">🏆</span>}
          </div>
        </div>

        {/* INTERIOR ROOM FLOORING */}
        <div className="absolute inset-x-0 bottom-0 top-16 bg-amber-100 p-3 shadow-inner">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(180,83,9,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(180,83,9,0.08)_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>

        {/* 1. SECOND LOCATION ENTRANCE DOOR (Left Top) */}
        <div className="absolute left-[3%] top-[22%] h-[38%] w-[16%] rounded-t-xl border-3 border-amber-900 bg-sky-100 shadow-md flex flex-col items-center justify-between p-1">
          {isSecondLocationDone ? (
            <div
              className="h-full w-full rounded-t-lg border-2 p-1 text-center flex flex-col justify-between animate-modal-pop"
              style={{ backgroundColor: secondLocDecor?.previewColor || "#4338ca", color: "#ffffff" }}
            >
              <div className="text-[9px] font-black uppercase tracking-tighter">BRANCH #2</div>
              <div className="text-2xl my-auto">{secondLocDecor?.icon || "🏢"}</div>
              <div className="text-[8px] font-bold truncate">{secondLocDecor?.name || "Tech Kiosk"}</div>
            </div>
          ) : (
            <div className="text-[9px] font-extrabold text-amber-900 text-center mt-2">
              DOOR TO BRANCH #2
            </div>
          )}
        </div>

        {/* 2. EXPRESS DELIVERY COUNTER (Left Wall Hatch) */}
        {isDeliveryDone && (
          <div
            className="absolute left-[20%] top-[22%] h-[32%] w-[14%] rounded-xl border-3 border-amber-900 p-1 shadow-lg flex flex-col items-center justify-between animate-modal-pop text-white"
            style={{ backgroundColor: deliveryDecor?.previewColor || "#b91c1c" }}
          >
            <div className="text-[8px] font-black uppercase tracking-tighter">EXPRESS HATCH</div>
            <div className="text-2xl">{deliveryDecor?.icon || "🛵"}</div>
            <div className="text-[8px] font-bold text-center leading-tight truncate">
              {deliveryDecor?.name || "Bike Hatch"}
            </div>
          </div>
        )}

        {/* 3. CENTER MAIN ENTRANCE DOOR */}
        <div className="absolute left-[36%] top-[22%] h-[50%] w-[12%] rounded-t-xl border-4 border-b-0 border-amber-900 bg-amber-50 shadow-md flex flex-col items-center justify-between p-1">
          <div className="text-[9px] font-black text-amber-950 uppercase tracking-tighter">WELCOME</div>
          <div className="h-4 w-1.5 rounded-full bg-amber-900 self-end mr-1 mb-4" />
        </div>

        {/* 4. DINING TABLES & CHAIRS (Bottom Left Interior) */}
        <div className="absolute left-[3%] bottom-[4%] h-[40%] w-[38%] flex items-center justify-between gap-2">
          {/* Main Dining Tables */}
          {isTablesDone ? (
            <div
              className="h-full flex-1 rounded-2xl border-3 border-amber-950 p-2 shadow-lg flex flex-col justify-between transition-all text-white"
              style={{ backgroundColor: tableDecor?.previewColor || "#854d0e" }}
            >
              <div className="flex items-center justify-between">
                <span className="font-heading text-[10px] font-black">{tableDecor?.name || "Oak Tables"}</span>
                <span className="text-lg">{tableDecor?.icon || "🪑"}</span>
              </div>
              <div className="flex justify-around items-center text-xl my-1">
                <span>☕</span>
                <span>🥐</span>
                <span>☕</span>
              </div>
              <div className="rounded-lg bg-black/40 px-1.5 py-0.5 text-center text-[9px] font-bold text-amber-200">
                Seated &amp; Served ✓
              </div>
            </div>
          ) : (
            <div className="h-full flex-1 rounded-2xl border-2 border-dashed border-amber-800 bg-amber-900/10 p-2 text-[10px] font-bold text-amber-900 flex items-center justify-center text-center">
              🪑 Broken Tables Area
            </div>
          )}

          {/* Upgraded Sofa Lounge */}
          {isSeatingDone && (
            <div
              className="h-full w-[45%] rounded-2xl border-3 border-amber-950 p-2 shadow-lg flex flex-col justify-between transition-all text-white animate-modal-pop"
              style={{ backgroundColor: seatingDecor?.previewColor || "#6b21a8" }}
            >
              <div className="text-lg text-center">{seatingDecor?.icon || "🛋️"}</div>
              <div className="font-heading text-[9px] font-black text-center leading-tight">
                {seatingDecor?.name || "Royal Velvet"}
              </div>
              <div className="rounded-md bg-white/20 text-center text-[8px] font-bold">
                Plush Lounge
              </div>
            </div>
          )}
        </div>

        {/* 5. RIGHT BARISTA COUNTER & ESPRESSO BAR */}
        <div className="absolute right-[3%] top-[22%] bottom-[4%] w-[42%] rounded-2xl border-3 border-amber-900/60 bg-amber-950/10 p-2.5 flex flex-col justify-between">
          
          {/* Top Shelf / Machines */}
          <div className="flex items-center justify-around h-[50%]">
            
            {/* Espresso Machine */}
            {isMachineDone ? (
              <div
                className="h-full flex-1 rounded-xl border-3 border-amber-950 p-1.5 shadow-md flex flex-col items-center justify-between text-white animate-modal-pop"
                style={{ backgroundColor: machineDecor?.previewColor || "#991b1b" }}
              >
                <div className="text-[8px] font-black uppercase text-amber-200">ESPRESSO BAR</div>
                <div className="text-2xl drop-shadow animate-pulse">☕</div>
                <div className="text-[8px] font-bold truncate max-w-full text-center">
                  {machineDecor?.name || "Ruby Roaster"}
                </div>
              </div>
            ) : (
              <div className="h-full flex-1 rounded-xl border-2 border-dashed border-amber-800 bg-amber-900/10 p-1 text-center text-[9px] font-bold text-amber-900 flex flex-col items-center justify-center">
                <span>⚙️ Broken Machine</span>
              </div>
            )}

            {/* Pro Roaster Upgrade Machine */}
            {isNewMachineDone && (
              <div
                className="h-full w-[45%] ml-2 rounded-xl border-3 border-amber-950 p-1.5 shadow-md flex flex-col items-center justify-between text-white animate-modal-pop"
                style={{ backgroundColor: newMachineDecor?.previewColor || "#0284c7" }}
              >
                <div className="text-[8px] font-black uppercase text-amber-200">PRO ROASTER</div>
                <div className="text-2xl">{newMachineDecor?.icon || "⚡"}</div>
                <div className="text-[8px] font-bold truncate max-w-full text-center">
                  {newMachineDecor?.name || "Nitro Tap"}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Barista Counter & Pastry Case */}
          <div className="h-[42%] rounded-xl border-3 border-amber-900 bg-amber-800 p-2 shadow-lg flex items-center justify-between text-amber-50">
            <div className="font-heading font-black text-xs">BARISTA COUNTER</div>

            {isCounterDone ? (
              <div
                className="h-full px-2.5 rounded-lg border-2 border-amber-300 shadow flex items-center gap-1 text-white animate-modal-pop"
                style={{ backgroundColor: counterDecor?.previewColor || "#b45309" }}
              >
                <span className="text-xl">{counterDecor?.icon || "🥐"}</span>
                <span className="text-[9px] font-bold">{counterDecor?.name || "Bakery Case"}</span>
              </div>
            ) : (
              <span className="text-[9px] font-semibold text-amber-300/70 italic">Empty Display</span>
            )}
          </div>

        </div>

        {/* 6. VICTORY TROPHY BANNER ABOVE ROOF */}
        {isVictoryDone && (
          <div className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full border-3 border-yellow-400 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-1 font-heading font-black text-xs text-amber-950 shadow-2xl flex items-center gap-1.5 animate-bounce z-20">
            <span className="text-lg">{victoryDecor?.icon || "🏆"}</span>
            <span>{victoryDecor?.name || "CAFÉ SAVED & THRIVING!"}</span>
          </div>
        )}

      </div>

      {/* INTERACTIVE HOTSPOT PINS */}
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
                title={`${spot.renovationName} - Restored! Click to edit.`}
                className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-amber-300 bg-amber-400 font-bold text-amber-950 shadow-lg transition-transform hover:scale-125 cursor-pointer"
                onClick={() => {
                  sounds.playPop();
                  onOpenPuzzleByRenovation(spot.renovationName);
                }}
              >
                <span className="text-sm">⭐</span>
                <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-600 text-[8px] font-black text-white">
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
                <div className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-lg border-2 border-amber-500 bg-amber-950 px-2 py-0.5 text-[10px] font-bold text-amber-200 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  L{spot.level}: {spot.renovationName}
                </div>

                <div className="animate-hotspot flex h-11 w-11 items-center justify-center rounded-full border-3 border-amber-200 bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.9)] transition-transform group-hover:scale-125">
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

      {/* Status HUD Badge */}
      <div className="absolute top-3 left-3 z-20 rounded-full border-2 border-amber-700 bg-amber-950/90 px-3.5 py-1 shadow-lg backdrop-blur-sm flex items-center gap-1.5 text-xs font-bold text-amber-200">
        <span className="text-base">🏛️</span>
        <span>
          Status:{" "}
          <strong className="text-amber-400">
            {progress < 40 ? "Needs Repair" : progress < 80 ? "Restoring" : "Thriving Empire!"}
          </strong>
        </span>
      </div>

    </div>
  );
}
