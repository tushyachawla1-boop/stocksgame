"use client";

import React from "react";
import { sounds } from "./SoundManager";
import { DecorChoice } from "./DecorSelectorModal";

export type PuzzleInfo = {
  title: string;
  level: number;
  renovation: string;
  story: string;
};

interface TaskJournalModalProps {
  completed: string[];
  decorChoices: Record<string, DecorChoice>;
  puzzles: PuzzleInfo[];
  stars: number;
  onClose: () => void;
  onStartPuzzle: (puzzle: PuzzleInfo) => void;
  onReset: () => void;
}

export default function TaskJournalModal({
  completed,
  decorChoices,
  puzzles,
  stars,
  onClose,
  onStartPuzzle,
  onReset,
}: TaskJournalModalProps) {
  // Two taps, so progress is not wiped by accident
  const [confirmReset, setConfirmReset] = React.useState(false);
  const progressPct = Math.min(100, Math.round((completed.length / 10) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="wood-panel animate-modal-pop relative max-h-[90dvh] w-full max-w-2xl overflow-hidden rounded-3xl p-6 md:p-8 text-amber-50 shadow-2xl flex flex-col">
        
        {/* Notebook Spiral Header */}
        <div className="flex items-center justify-between border-b-2 border-amber-900/80 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-amber-500 bg-amber-400 text-2xl shadow">
              📖
            </div>
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-black text-amber-100">
                Sharma&apos;s Renovation Journal
              </h2>
              <p className="text-xs text-amber-200/80 font-medium">
                Restore the café to financial &amp; visual brilliance!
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

        {/* Café Restoration Progress Bar */}
        <div className="rounded-2xl border-2 border-amber-800 bg-amber-950/80 p-4 mb-5">
          <div className="flex items-center justify-between font-heading font-bold text-sm text-amber-200 mb-2">
            <span>Café Restoration Progress</span>
            <span className="text-amber-400 font-extrabold">{progressPct}% Restored</span>
          </div>
          <div className="relative h-5 w-full overflow-hidden rounded-full border-2 border-amber-900 bg-amber-950 shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-400 to-green-500 transition-all duration-500 shimmer-effect"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-amber-300/80">
            <span>{completed.length} of 10 Renovations Completed</span>
            <span className="flex items-center gap-1 font-bold text-amber-300">
              ⭐ {stars} Insight Stars Available
            </span>
          </div>
        </div>

        {/* Scrollable Tasks List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {puzzles.map((p) => {
            const isDone = completed.includes(p.renovation);
            const decor = decorChoices[p.renovation];

            return (
              <div
                key={p.renovation}
                className={`flex items-center justify-between rounded-2xl border-3 p-4 transition-all ${
                  isDone
                    ? "border-amber-900/60 bg-amber-950/40 text-amber-300/70"
                    : "border-amber-700 bg-amber-900/70 text-amber-100 shadow-md hover:border-amber-500 hover:bg-amber-900"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl font-bold shadow ${
                      isDone
                        ? "bg-emerald-900/60 border border-emerald-600 text-emerald-300"
                        : "bg-amber-800 border border-amber-500 text-amber-100"
                    }`}
                  >
                    {isDone ? (decor?.icon || "✓") : `L${p.level}`}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-heading font-extrabold text-base md:text-lg">
                        {p.renovation}
                      </span>
                      {isDone && (
                        <span className="rounded-full bg-emerald-900/80 px-2 py-0.5 text-[10px] font-black uppercase text-emerald-300 border border-emerald-600">
                          {decor?.name || "Completed"}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-amber-200/80 line-clamp-1">
                      Level {p.level}: {p.title}
                    </p>
                  </div>
                </div>

                <div>
                  {isDone ? (
                    <div className="flex items-center gap-1 rounded-full bg-emerald-950/80 border border-emerald-700 px-3 py-1.5 text-xs font-bold text-emerald-300">
                      <span>✓ Done</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        sounds.playPop();
                        onStartPuzzle(p);
                      }}
                      className="btn-gs-gold font-heading px-4 py-2 text-sm font-extrabold rounded-xl flex items-center gap-1.5 shadow"
                    >
                      <span>SOLVE</span>
                      <span>🧩</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer note */}
        <div className="mt-4 pt-3 border-t border-amber-900/80 text-center text-xs text-amber-300/70">
          💡 Solve financial puzzles to earn Insight Stars and rebuild Sharma&apos;s Café!
        </div>

        <button
          onClick={() => (confirmReset ? onReset() : setConfirmReset(true))}
          className={`mt-3 w-full shrink-0 rounded-xl border-2 py-3 text-sm font-bold ${confirmReset ? "border-red-500 bg-red-900 text-white" : "border-amber-800 bg-amber-950 text-amber-200"}`}
        >
          {confirmReset ? "Tap again to erase all progress" : "Reset progress"}
        </button>

      </div>
    </div>
  );
}
