"use client";

import React from "react";

export type BusinessMetrics = {
  cash: number;
  inventory: number;
  receivables: number;
  payables: number;
  profit: number;
  stars: number;
};

interface CompanyBooksPanelProps {
  metrics: BusinessMetrics;
  recentDelta: Partial<Record<keyof BusinessMetrics, number>> | null;
  onOpenLedgerHelp?: () => void;
}

function formatINR(val: number): string {
  const isNeg = val < 0;
  const abs = Math.abs(Math.round(val));
  return `${isNeg ? "-" : ""}₹${abs.toLocaleString("en-IN")}`;
}

export default function CompanyBooksPanel({
  metrics,
  recentDelta,
  onOpenLedgerHelp,
}: CompanyBooksPanelProps) {
  const cards = [
    {
      key: "cash" as const,
      label: "Cash in Bank",
      hint: "Usable liquid cash",
      value: metrics.cash,
      icon: "🪙",
      colorClass: "text-emerald-300",
      bgClass: "bg-emerald-950/40 border-emerald-800/60",
      delta: recentDelta?.cash,
    },
    {
      key: "inventory" as const,
      label: "Inventory (Stock)",
      hint: "Beans, milk & goods on shelves",
      value: metrics.inventory,
      icon: "📦",
      colorClass: "text-amber-300",
      bgClass: "bg-amber-950/40 border-amber-800/60",
      delta: recentDelta?.inventory,
    },
    {
      key: "receivables" as const,
      label: "Accounts Receivable",
      hint: "Money customers owe us",
      value: metrics.receivables,
      icon: "📥",
      colorClass: "text-sky-300",
      bgClass: "bg-sky-950/40 border-sky-800/60",
      delta: recentDelta?.receivables,
    },
    {
      key: "payables" as const,
      label: "Accounts Payable",
      hint: "Money owed to suppliers",
      value: metrics.payables,
      icon: "📤",
      colorClass: "text-rose-300",
      bgClass: "bg-rose-950/40 border-rose-800/60",
      delta: recentDelta?.payables,
    },
    {
      key: "profit" as const,
      label: "Cumulative Net Profit",
      hint: "Accounting profit (Earned)",
      value: metrics.profit,
      icon: "📈",
      colorClass: metrics.profit >= 0 ? "text-purple-300" : "text-red-400",
      bgClass: "bg-purple-950/40 border-purple-800/60",
      delta: recentDelta?.profit,
    },
  ];

  return (
    <div className="wood-panel rounded-3xl p-4 md:p-5 shadow-2xl border-3 border-amber-900 text-amber-50">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-900/60 pb-3 mb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-400 text-lg shadow border border-amber-200">
            📑
          </span>
          <div>
            <h2 className="font-heading text-lg md:text-xl font-black text-amber-100 flex items-center gap-2">
              <span>Company Books</span>
              <span className="text-[10px] font-bold tracking-widest uppercase rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5">
                Live Ledger
              </span>
            </h2>
            <p className="text-[11px] text-amber-300/80 font-medium">
              Every business choice directly updates your balance sheet
            </p>
          </div>
        </div>

        {/* Insight Tag */}
        <div className="rounded-xl border border-amber-500/40 bg-amber-950/80 px-3 py-1 text-right">
          <span className="text-[10px] font-bold text-amber-300 uppercase block">Working Capital</span>
          <span className="font-heading text-sm font-black text-amber-100">
            {formatINR(metrics.cash + metrics.inventory + metrics.receivables - metrics.payables)}
          </span>
        </div>
      </div>

      {/* Active Transaction Applied Banner */}
      {recentDelta && Object.values(recentDelta).some((v) => typeof v === "number" && v !== 0) && (
        <div className="mb-3.5 rounded-2xl border-2 border-yellow-400/80 bg-gradient-to-r from-amber-950 via-emerald-950 to-amber-950 p-2.5 px-4 text-xs font-black text-yellow-200 flex flex-wrap items-center justify-between gap-2 shadow-[0_0_20px_rgba(250,204,21,0.3)] animate-modal-pop">
          <div className="flex items-center gap-2">
            <span className="text-base animate-bounce">⚡</span>
            <span>
              LEDGER UPDATED:{" "}
              {Object.entries(recentDelta)
                .filter(([_, v]) => typeof v === "number" && v !== 0)
                .map(([k, v]) => `${k.toUpperCase()} ${v! > 0 ? "+" : ""}${formatINR(v!)}`)
                .join("  |  ")}
            </span>
          </div>
          <span className="text-[10px] font-black uppercase tracking-wider bg-yellow-400/20 text-yellow-300 px-2.5 py-0.5 rounded-full border border-yellow-400/40">
            Live Changes Saved ✓
          </span>
        </div>
      )}

      {/* Grid of 5 Real Financial Accounts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 md:gap-3">
        {cards.map((card) => {
          const hasDelta = typeof card.delta === "number" && card.delta !== 0;
          return (
            <div
              key={card.key}
              className={`relative rounded-2xl border-2 p-3 flex flex-col justify-between transition-all duration-300 ${card.bgClass} ${
                hasDelta ? "ring-2 ring-amber-300 scale-102 shadow-[0_0_15px_rgba(251,191,36,0.3)] animate-pulse" : ""
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between text-xs text-amber-200/90 font-bold mb-1">
                <span className="truncate pr-1 text-[11px]">{card.label}</span>
                <span className="text-base">{card.icon}</span>
              </div>

              {/* Main Value */}
              <div className="my-1">
                <div className={`font-heading text-lg md:text-xl font-black tracking-tight ${card.colorClass}`}>
                  {formatINR(card.value)}
                </div>
              </div>

              {/* Delta indicator pill if just modified */}
              {hasDelta ? (
                <div className={`mt-1 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-black self-start ${
                  card.delta! > 0 ? "bg-emerald-500/30 text-emerald-200 border border-emerald-400/50" : "bg-rose-500/30 text-rose-200 border border-rose-400/50"
                }`}>
                  <span>{card.delta! > 0 ? "▲ +" : "▼ "}</span>
                  <span>{formatINR(card.delta!)}</span>
                </div>
              ) : (
                <div className="text-[9px] text-amber-300/70 truncate leading-tight">
                  {card.hint}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Core Principle Banner */}
      <div className="mt-3.5 flex items-start gap-2.5 rounded-2xl border border-amber-700/60 bg-amber-950/70 p-3 text-xs leading-relaxed text-amber-200">
        <span className="text-base shrink-0 mt-0.5">💡</span>
        <div>
          <strong className="text-amber-100 font-bold">Rule of Financial Health: </strong>
          <span>Profit is an accounting measure of value created; Cash is actual liquidity in the bank. A sale on credit increases profit immediately, but cash only arrives when the invoice is collected!</span>
        </div>
      </div>
    </div>
  );
}
