"use client";

import React from "react";
import { sounds } from "./SoundManager";

interface OnboardingModalProps {
  onStart: () => void;
}

export default function OnboardingModal({ onStart }: OnboardingModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="wood-panel animate-modal-pop relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 md:p-8 text-amber-50 shadow-2xl flex flex-col border-4 border-amber-900 text-center">
        {/* Animated App Icon */}
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl border-3 border-amber-400 bg-gradient-to-tr from-amber-500 to-yellow-300 text-4xl shadow-xl animate-float mb-4">
          ☕
        </div>

        {/* Title & Tagline */}
        <div className="mb-2 inline-flex items-center gap-1.5 self-center rounded-full border border-amber-400/40 bg-amber-950/80 px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-300">
          <span>A Company-Restoration Game</span>
        </div>

        <h1 className="font-heading text-3xl md:text-4xl font-black text-amber-100 tracking-tight mb-2">
          CASH <span className="text-amber-400">&amp;</span> CRUMBS
        </h1>

        <p className="font-heading font-extrabold text-sm md:text-base text-amber-300 mb-4">
          &ldquo;Restore a company. Master its finances. Understand the stock market.&rdquo;
        </p>

        {/* Core Value Prop */}
        <div className="rounded-2xl border-2 border-amber-800 bg-amber-950/70 p-4 mb-5 text-xs md:text-sm leading-relaxed text-amber-100/95 space-y-2.5">
          <p>
            Run a business, make decisions, see how money moves, and learn the fundamentals behind investing — one challenge at a time.
          </p>
          <div className="rounded-xl bg-amber-900/60 p-2 font-bold text-amber-300 text-xs">
            ✨ Learn finance by running a business — not by memorising definitions.
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => {
            sounds.playPop();
            onStart();
          }}
          className="btn-gs-green font-heading text-lg font-black uppercase tracking-wider py-4 px-8 rounded-2xl shadow-2xl flex items-center justify-center gap-2.5 group transition-transform hover:scale-103"
        >
          <span>START YOUR FIRST DAY</span>
          <span className="text-2xl group-hover:translate-x-1 transition-transform">🚀</span>
        </button>

        {/* Educational Disclaimer */}
        <p className="mt-4 text-[11px] text-amber-300/60 font-medium">
          Educational simulation, not personalised investment advice. Understanding financial risk does not eliminate it.
        </p>
      </div>
    </div>
  );
}
