"use client";

import React from "react";
import { sounds } from "./SoundManager";

interface ProgressionMapModalProps {
  currentLevel: number;
  completedCount: number;
  onClose: () => void;
  onOpenMarketTimeMachine: () => void;
}

export default function ProgressionMapModal({
  currentLevel,
  completedCount,
  onClose,
  onOpenMarketTimeMachine,
}: ProgressionMapModalProps) {
  const stages = [
    {
      stage: 1,
      title: "Run the Business",
      status: "active" as const,
      tag: "Currently Playing",
      icon: "🏪",
      concepts: "Assets, liabilities, inventory, receivables, payables & working capital",
      levels: "Levels 1 – 3",
      description: "Learn how cash actually moves when suppliers deliver stock on credit and customers buy with delayed invoices.",
    },
    {
      stage: 2,
      title: "Understand the Numbers",
      status: completedCount >= 3 ? ("active" as const) : ("locked" as const),
      tag: completedCount >= 3 ? "Unlocked" : "Next Milestone",
      icon: "📊",
      concepts: "Revenue recognition, COGS, operating expenses & cash flow vs accrual profit",
      levels: "Levels 4 – 6",
      description: "Master the difference between making a paper profit and having cash to survive unexpected droughts.",
    },
    {
      stage: 3,
      title: "Evaluate a Company",
      status: "locked" as const,
      tag: "Upcoming",
      icon: "🔍",
      concepts: "Gross margins, break-even unit volume, debt leverage & solvency ratios",
      levels: "Levels 7 – 9",
      description: "Determine whether an expanding business is genuinely creating economic value or simply masking structural cash burns.",
    },
    {
      stage: 4,
      title: "Understand Stocks & Valuation",
      status: "locked" as const,
      tag: "Capstone Stage",
      icon: "📈",
      concepts: "Shares outstanding, Market Cap, EPS, P/E ratio, book value & discount rates",
      levels: "Level 10",
      description: "Bridge the gap between company operations and stock prices: why public markets price future cash flows.",
    },
    {
      stage: 5,
      title: "Market Time Machine",
      status: "special" as const,
      tag: "Bonus Interactive World",
      icon: "🕰️",
      concepts: "The Dot-Com Bubble (1997–2002): Market euphoria vs fundamental cash flow reality",
      levels: "Interactive History",
      description: "Step into history and see what happens when stock prices disconnect from business economics.",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="wood-panel animate-modal-pop relative max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-3xl p-5 md:p-8 text-amber-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b-2 border-amber-900/80 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-amber-500 bg-amber-400 text-2xl shadow">
              🗺️
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-black text-amber-100">
                Learning Journey &amp; Roadmap
              </h2>
              <p className="text-xs text-amber-200/80 font-medium">
                Learn finance by running a business — not by memorising definitions.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-amber-800 bg-amber-950 text-xl text-amber-200 hover:bg-amber-900 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Scrollable Stage Cards */}
        <div className="flex-1 overflow-y-auto space-y-3.5 pr-1">
          {stages.map((stg) => {
            const isActive = stg.status === "active";
            const isSpecial = stg.status === "special";

            return (
              <div
                key={stg.stage}
                className={`rounded-2xl border-3 p-4 transition-all relative overflow-hidden ${
                  isActive
                    ? "border-emerald-500 bg-emerald-950/70 text-emerald-50 shadow-lg ring-1 ring-emerald-400/50"
                    : isSpecial
                    ? "border-purple-500 bg-purple-950/70 text-purple-100 shadow-lg hover:border-purple-400"
                    : "border-amber-900/60 bg-amber-950/40 text-amber-200/60 opacity-80"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{stg.icon}</span>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                        Stage {stg.stage} • {stg.levels}
                      </div>
                      <h3 className="font-heading text-lg font-black text-amber-100">
                        {stg.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${
                      isActive
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/50 animate-pulse"
                        : isSpecial
                        ? "bg-purple-500/30 text-purple-200 border-purple-400/60"
                        : "bg-amber-900/30 text-amber-300/60 border-amber-800/40"
                    }`}
                  >
                    {stg.tag}
                  </span>
                </div>

                <p className="text-xs leading-relaxed mb-2 text-amber-100/90 font-medium">
                  {stg.description}
                </p>

                <div className="rounded-xl bg-black/30 px-3 py-1.5 text-[11px] font-bold text-amber-300 flex items-center justify-between">
                  <span className="truncate pr-2">Key Concepts: {stg.concepts}</span>
                  {isSpecial && (
                    <button
                      onClick={() => {
                        sounds.playPop();
                        onClose();
                        onOpenMarketTimeMachine();
                      }}
                      className="shrink-0 btn-gs-gold px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider"
                    >
                      Explore Era →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Disclaimer */}
        <div className="mt-4 border-t border-amber-900/80 pt-3 text-[11px] text-amber-300/70 text-center font-medium">
          ⚖️ Educational simulation, not personalised investment advice. Understanding financial risk does not eliminate it.
        </div>
      </div>
    </div>
  );
}
