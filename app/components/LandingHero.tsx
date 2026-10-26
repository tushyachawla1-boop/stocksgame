"use client";

import React from "react";
import Image from "next/image";
import { sounds } from "./SoundManager";

interface LandingHeroProps {
  onEnterCafe: () => void;
  onLetDaadiExplain: () => void;
}

export default function LandingHero({
  onEnterCafe,
  onLetDaadiExplain,
}: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Headlines & Story Framing */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#C87955]/40 bg-[#F7F0E3] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#38251E] shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#C87955] animate-ping" />
              <span>YOUR FRIENDLY NEIGHBOURHOOD MONEY CAFÉ</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-black text-[#F7F0E3] leading-[1.1] tracking-tight">
              &ldquo;Arre beta, let&apos;s talk about{" "}
              <span className="text-[#E7B965] underline decoration-[#C87955]/60 underline-offset-8">
                money.
              </span>
              &rdquo;
            </h1>

            {/* Supporting Copy */}
            <p className="font-sans-cafe text-base sm:text-lg md:text-xl text-[#F7F0E3]/90 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Life doesn&apos;t come with a money manual. So we built a café where you can learn to save, spend, budget, and make smarter financial decisions —{" "}
              <strong className="text-[#E7B965] font-semibold">by playing games.</strong>
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => {
                  sounds.playPop();
                  onEnterCafe();
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:from-[#A85B38] hover:to-[#894425] text-white font-serif-editorial text-lg font-bold shadow-[0_8px_24px_rgba(200,121,85,0.45)] hover:scale-103 transition-all flex items-center justify-center gap-3 border-2 border-[#E7B965]/40"
              >
                <span>Enter the Café</span>
                <span className="text-xl">☕</span>
              </button>

              <button
                onClick={() => {
                  sounds.playPop();
                  onLetDaadiExplain();
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-[#F7F0E3] hover:bg-[#FAF4EB] text-[#38251E] font-serif-editorial text-base font-bold shadow-md hover:scale-102 transition-all flex items-center justify-center gap-2 border-2 border-[#38251E]"
              >
                <span>Let Daadi Explain</span>
                <span className="text-lg">👵🏽</span>
              </button>
            </div>

            {/* Supporting Whisper Line */}
            <p className="text-xs text-[#E7B965] font-sans-cafe font-medium tracking-wide flex items-center justify-center lg:justify-start gap-2">
              <span>☕</span>
              <span>No boring lectures. Just real-life money decisions.</span>
            </p>
          </div>

          {/* Right Column: Cinematic Illustration of Daadi */}
          <div className="lg:col-span-6 relative flex justify-center">
            {/* Atmosphere glow & wooden backdrop */}
            <div className="relative w-full max-w-[540px] aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden border-4 border-[#E7B965]/60 shadow-[0_24px_50px_rgba(0,0,0,0.6)] bg-[#38251E] group">
              
              <Image
                src="/daadi_hero_cafe.jpg"
                alt="Daadi welcoming you to Exposure financial literacy café"
                fill
                priority
                className="object-cover object-center group-hover:scale-102 transition-transform duration-700"
              />

              {/* Warm Golden Hour Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d1109]/80 via-transparent to-transparent pointer-events-none" />

              {/* Chai Steam Animation Indicator */}
              <div className="absolute bottom-14 left-1/4 pointer-events-none flex flex-col items-center">
                <span className="text-white text-lg opacity-40 animate-steam">~</span>
                <span className="text-white text-sm opacity-50 animate-steam" style={{ animationDelay: "1s" }}>~</span>
              </div>

              {/* Floating Pill: Chai & Charcha */}
              <div className="absolute top-4 left-4 bg-[#F7F0E3]/95 backdrop-blur-md rounded-2xl px-3.5 py-1.5 border border-[#38251E]/20 shadow-lg flex items-center gap-2">
                <span className="text-sm">☕</span>
                <span className="font-serif-editorial text-xs font-bold text-[#38251E]">
                  Chai &amp; Charcha
                </span>
              </div>

              {/* Floating Pill: Gullak Savings */}
              <div className="absolute bottom-4 right-4 bg-[#38251E]/95 backdrop-blur-md rounded-2xl px-3.5 py-1.5 border border-[#E7B965]/40 shadow-lg flex items-center gap-2 text-[#F7F0E3]">
                <span className="text-sm">🪙</span>
                <span className="font-serif-editorial text-xs font-bold text-[#E7B965]">
                  Learn by Playing
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
