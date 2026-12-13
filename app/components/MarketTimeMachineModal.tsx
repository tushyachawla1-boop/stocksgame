"use client";

import React, { useState } from "react";
import { sounds } from "./SoundManager";

interface MarketTimeMachineModalProps {
  onClose: () => void;
}

export default function MarketTimeMachineModal({ onClose }: MarketTimeMachineModalProps) {
  const [selectedYear, setSelectedYear] = useState<number>(1999);
  const [investedStock, setInvestedStock] = useState<string | null>(null);
  const [resultMessage, setResultMessage] = useState<string | null>(null);

  const scenarios: Record<number, { title: string; headline: string; valuation: string; earnings: string; reality: string }> = {
    1997: {
      title: "The Dawn of E-Commerce",
      headline: "Startups add '.com' to their name and stock prices surge 300% overnight.",
      valuation: "Market Cap: $1.2B | Revenue: $4M | Net Profit: -$8M",
      earnings: "Companies boast about 'eyeballs' and 'clicks' instead of free cash flow.",
      reality: "Investors assume scale will solve unit economics eventually.",
    },
    1999: {
      title: "Peak Euphoria & Speculation",
      headline: "Pets.com spends $2M on a Super Bowl ad while losing $1.50 for every $1 of supplies sold.",
      valuation: "Market Cap: $5.8B | Revenue: $18M | Net Cash Burn: -$32M/yr",
      earnings: "Negative gross margins: Selling products below cost to buy customer growth.",
      reality: "When investors ask for real profits, founders argue: 'This is the new economy—old accounting doesn't apply!'",
    },
    2001: {
      title: "The Reckoning & Cash Depletion",
      headline: "The Fed raises rates, capital dries up, and companies without real cash flows face bankruptcy.",
      valuation: "Market Cap: $45M (-98% crash) | Cash Remaining: 3 weeks",
      earnings: "Unprofitable businesses can only survive as long as someone else funds the burn.",
      reality: "The companies that survived (like Amazon) had real positive unit economics and cash discipline.",
    },
  };

  const currentScenario = scenarios[selectedYear];

  function testDecision(choice: "eyeballs" | "cashflows") {
    sounds.playPop();
    if (choice === "cashflows") {
      sounds.playStarChime();
      setInvestedStock("cashflows");
      setResultMessage("🏆 Sound Principle! Companies with resilient free cash flows, pricing power, and positive unit economics survived and thrived. Market hype fluctuates, but cash flow is king.");
    } else {
      sounds.playErrorTone();
      setInvestedStock("eyeballs");
      setResultMessage("⚠️ Valuation Crash! Relying purely on speculative user growth without unit economics led to 95%+ equity wipeouts once venture capital stopped subsidizing the burn.");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="wood-panel animate-modal-pop relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 md:p-8 text-amber-50 shadow-2xl flex flex-col border-4 border-purple-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-purple-800/80 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-purple-400 bg-purple-500 text-2xl shadow">
              🕰️
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-wider text-purple-300">
                Bonus Interactive Simulation • Stage 5
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-black text-purple-100">
                Market Time Machine
              </h2>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-purple-800 bg-purple-950 text-xl text-purple-200 hover:bg-purple-900 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Year Selector Tabs */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {[1997, 1999, 2001].map((yr) => (
            <button
              key={yr}
              onClick={() => {
                sounds.playPop();
                setSelectedYear(yr);
                setResultMessage(null);
                setInvestedStock(null);
              }}
              className={`rounded-xl py-2 px-3 font-heading font-extrabold text-sm transition-all border-2 ${
                selectedYear === yr
                  ? "bg-purple-600 text-white border-purple-300 shadow-md scale-102"
                  : "bg-purple-950/50 text-purple-200/70 border-purple-900/60 hover:bg-purple-900/50"
              }`}
            >
              📅 {yr}
            </button>
          ))}
        </div>

        {/* Active Scenario Card */}
        <div className="rounded-2xl border-2 border-purple-800 bg-purple-950/70 p-4 mb-4">
          <div className="text-xs font-black uppercase tracking-wider text-purple-300 mb-1">
            Historical Event: The Dot-Com Era
          </div>
          <h3 className="font-heading text-xl font-black text-purple-100 mb-2">
            {currentScenario.title}
          </h3>
          <p className="text-sm leading-relaxed text-purple-100 mb-3 bg-purple-900/40 p-3 rounded-xl border border-purple-800/60 font-medium">
            &ldquo;{currentScenario.headline}&rdquo;
          </p>

          <div className="space-y-1.5 text-xs text-purple-200/90 font-medium">
            <div>📊 <strong className="text-purple-100">Reported Metrics:</strong> {currentScenario.valuation}</div>
            <div>💡 <strong className="text-purple-100">Market Narrative:</strong> {currentScenario.earnings}</div>
            <div>⚖️ <strong className="text-purple-100">Business Reality:</strong> {currentScenario.reality}</div>
          </div>
        </div>

        {/* Interactive Dilemma */}
        <div className="rounded-2xl border border-purple-700/60 bg-black/40 p-4 mb-4">
          <div className="font-heading font-bold text-sm text-purple-200 mb-3">
            What is your core investment thesis for this era?
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={() => testDecision("eyeballs")}
              className={`rounded-xl border-2 p-3 text-left font-semibold text-xs transition-all ${
                investedStock === "eyeballs"
                  ? "border-red-500 bg-red-950 text-red-100"
                  : "border-purple-800/80 bg-purple-950/50 text-purple-100 hover:border-purple-400"
              }`}
            >
              <div className="font-bold text-sm mb-1">🚀 Option A: Prioritize Hype</div>
              <span>Back companies with viral traffic and clicks regardless of negative unit economics.</span>
            </button>

            <button
              onClick={() => testDecision("cashflows")}
              className={`rounded-xl border-2 p-3 text-left font-semibold text-xs transition-all ${
                investedStock === "cashflows"
                  ? "border-emerald-500 bg-emerald-950 text-emerald-100"
                  : "border-purple-800/80 bg-purple-950/50 text-purple-100 hover:border-purple-400"
              }`}
            >
              <div className="font-bold text-sm mb-1">🪙 Option B: Insist on Cash Flow</div>
              <span>Require demonstrable gross margins, sustainable working capital, and positive unit economics.</span>
            </button>
          </div>

          {resultMessage && (
            <div className={`mt-3.5 rounded-xl border-2 p-3 text-xs leading-relaxed animate-modal-pop ${
              investedStock === "cashflows" ? "border-emerald-600 bg-emerald-950/90 text-emerald-100" : "border-red-600 bg-red-950/90 text-red-100"
            }`}>
              {resultMessage}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-purple-900/80 pt-3 text-[11px] text-purple-300/70 text-center font-medium">
          Educational simulation, not trading advice. Understanding fundamental valuation does not eliminate market risk.
        </div>
      </div>
    </div>
  );
}
