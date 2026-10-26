"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import LandingHero from "./components/LandingHero";
import DaadiDialogue from "./components/DaadiDialogue";
import DecisionCards from "./components/DecisionCards";
import GameExperience from "./components/GameExperience";
import { sounds } from "./components/SoundManager";

export default function Home() {
  const [inGame, setInGame] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const daadiSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Check if user came with ?play=true
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("play") === "true") {
        setInGame(true);
      }
      setMuted(sounds.isMuted());
    }
  }, []);

  function handleEnterGame() {
    sounds.playPop();
    setInGame(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleBackToLanding() {
    sounds.playPop();
    setInGame(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleScrollToDaadi() {
    if (daadiSectionRef.current) {
      daadiSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }

  function toggleAudio() {
    const isNowMuted = sounds.toggleMute();
    setMuted(isNowMuted);
  }

  // If in game mode, render the full functional game experience!
  if (inGame) {
    return <GameExperience onBackToLanding={handleBackToLanding} />;
  }

  return (
    <div className="min-h-screen bg-[#2c1a0e] text-[#F7F0E3] font-sans-cafe selection:bg-[#E7B965] selection:text-[#38251E] flex flex-col justify-between">
      
      {/* 1. TOP NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 bg-[#38251E]/90 backdrop-blur-md border-b border-[#C87955]/30 px-4 md:px-8 py-3.5 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Brand Logo & Tagline */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 md:h-11 md:w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#C87955] to-[#E7B965] text-xl shadow-md group-hover:scale-105 transition-transform">
              ☕
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif-editorial text-xl md:text-2xl font-black text-[#F7F0E3] tracking-tight">
                  EXPOSURE
                </span>
                <span className="hidden sm:inline-block rounded-full bg-[#E7B965]/20 text-[#E7B965] border border-[#E7B965]/40 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  Money Café
                </span>
              </div>
              <p className="text-[10px] md:text-xs text-[#F7F0E3]/70 font-medium hidden sm:block">
                Your friendly neighbourhood financial literacy experience
              </p>
            </div>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#F7F0E3]/85">
            <button
              onClick={handleScrollToDaadi}
              className="hover:text-[#E7B965] transition-colors"
            >
              Meet Daadi
            </button>
            <a
              href="#everyday-decisions"
              className="hover:text-[#E7B965] transition-colors"
            >
              Real Trade-Offs
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#E7B965] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#your-table"
              className="hover:text-[#E7B965] transition-colors"
            >
              The Café
            </a>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleAudio}
              title={muted ? "Unmute Audio" : "Mute Audio"}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C87955]/40 bg-[#38251E] text-amber-200 hover:bg-[#4a2e22] text-sm transition-colors"
            >
              {muted ? "🔇" : "🔊"}
            </button>

            {/* Direct Play CTA */}
            <button
              onClick={handleEnterGame}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:from-[#A85B38] hover:to-[#894425] text-white font-serif-editorial text-sm font-bold shadow-md hover:scale-103 transition-all flex items-center gap-2 border border-[#E7B965]/40"
            >
              <span>Play Game</span>
              <span>🎮</span>
            </button>
          </div>

        </div>
      </header>

      {/* 2. SECTION A: CINEMATIC HERO */}
      <LandingHero
        onEnterCafe={handleEnterGame}
        onLetDaadiExplain={handleScrollToDaadi}
      />

      {/* 3. SECTION A.2: DAADI EXPLAINS THE GAME (Interactive Conversation) */}
      <section
        ref={daadiSectionRef}
        id="meet-daadi"
        className="py-12 md:py-16 px-4 md:px-8 bg-gradient-to-b from-[#2c1a0e] via-[#38251E] to-[#2c1a0e]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E7B965]">
              Pull Up A Chair
            </span>
            <h2 className="font-serif-editorial text-3xl md:text-4xl font-black text-[#F7F0E3]">
              Let Daadi Walk You In
            </h2>
            <p className="text-sm md:text-base text-[#F7F0E3]/80">
              No PowerPoint slides, no complex formulas. Just an honest cup of cutting chai and lessons that stick for a lifetime.
            </p>
          </div>

          <DaadiDialogue onEnterGame={handleEnterGame} />
        </div>
      </section>

      {/* 4. SECTION B: "LIFE IS FULL OF MONEY DECISIONS" (Interactive Mini-Dilemma Cards) */}
      <section
        id="everyday-decisions"
        className="py-14 md:py-20 px-4 md:px-8 bg-[#23150b] border-y border-[#C87955]/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87955]">
              Everyday Indian Dilemmas
            </span>
            <h2 className="font-serif-editorial text-3xl md:text-5xl font-black text-[#F7F0E3]">
              &ldquo;Life is full of money decisions.&rdquo;
            </h2>
            <p className="text-sm md:text-base text-[#F7F0E3]/80 leading-relaxed font-sans-cafe">
              Before you make choices with your hard-earned salary, test your instincts here. Pick an option below to reveal the real trade-off:
            </p>
          </div>

          <DecisionCards />
        </div>
      </section>

      {/* 5. SECTION C: "LEARN BY PLAYING, NOT MEMORISING" (Philosophy Pillars) */}
      <section
        id="how-it-works"
        className="py-14 md:py-20 px-4 md:px-8 bg-[#2c1a0e]"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2.5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E7B965]">
              The Exposure Philosophy
            </span>
            <h2 className="font-serif-editorial text-3xl md:text-5xl font-black text-[#F7F0E3]">
              Learn by playing, not memorising.
            </h2>
            <p className="text-sm md:text-base text-[#F7F0E3]/80 leading-relaxed">
              Why do finance courses fail? Because they teach you formulas instead of training your intuition. In Exposure, you learn the way real entrepreneurs do:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Pillar 1 */}
            <div className="rounded-3xl bg-[#38251E] border-2 border-[#C87955]/30 p-6 md:p-7 shadow-lg flex flex-col justify-between hover:border-[#C87955] transition-colors">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C87955]/20 text-[#E7B965] text-2xl mb-4">
                  1️⃣
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#F7F0E3] mb-2">
                  Make a decision.
                </h3>
                <p className="text-xs md:text-sm text-[#F7F0E3]/80 leading-relaxed font-sans-cafe">
                  Face realistic situations that mirror everyday business and life choices — from supplier cash discounts to sudden equipment breakdowns.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#C87955]/20 text-[11px] font-bold text-[#E7B965]">
                Real trade-offs • Zero fluff
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="rounded-3xl bg-[#38251E] border-2 border-[#C87955]/30 p-6 md:p-7 shadow-lg flex flex-col justify-between hover:border-[#C87955] transition-colors">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#89977B]/20 text-[#89977B] text-2xl mb-4">
                  2️⃣
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#F7F0E3] mb-2">
                  See what happens.
                </h3>
                <p className="text-xs md:text-sm text-[#F7F0E3]/80 leading-relaxed font-sans-cafe">
                  Watch your choices instantly update your live Company Books ledger. If you spend all your cash before rent day, you see the consequences immediately.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#C87955]/20 text-[11px] font-bold text-[#89977B]">
                Live balance sheet feedback
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="rounded-3xl bg-[#38251E] border-2 border-[#C87955]/30 p-6 md:p-7 shadow-lg flex flex-col justify-between hover:border-[#C87955] transition-colors">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E7B965]/20 text-[#E7B965] text-2xl mb-4">
                  3️⃣
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#F7F0E3] mb-2">
                  Get better with practice.
                </h3>
                <p className="text-xs md:text-sm text-[#F7F0E3]/80 leading-relaxed font-sans-cafe">
                  Transform a crumbling café into a thriving empire over 10 days. By the end, you intuitively understand why Profit ≠ Cash in the Bank.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#C87955]/20 text-[11px] font-bold text-[#E7B965]">
                Muscle memory for your wallet
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTION D: "YOUR TABLE IS READY" (Grand Invitation to Play) */}
      <section
        id="your-table"
        className="py-16 md:py-24 px-4 md:px-8 bg-gradient-to-t from-[#1d1109] via-[#38251E] to-[#2c1a0e] relative overflow-hidden"
      >
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E7B965]/40 bg-[#38251E] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#E7B965]">
            <span>☕ YOUR TABLE IS READY</span>
          </div>

          <h2 className="font-serif-editorial text-4xl sm:text-5xl md:text-6xl font-black text-[#F7F0E3] tracking-tight leading-tight">
            &ldquo;Your money story starts here.&rdquo;
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-[#F7F0E3]/90 max-w-2xl mx-auto leading-relaxed font-sans-cafe">
            Pull up a chair. Make a few decisions. Learn something useful. And maybe discover that you&apos;re much better with money than you thought.
          </p>

          {/* 10 In-Game Day Preview Pills */}
          <div className="pt-2 pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C87955] block mb-3">
              10 Levels of Hands-on Business Finance
            </span>
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
              {[
                "Day 1: Stocking Pantry",
                "Day 2: Pricing Cappuccinos",
                "Day 3: Supplier Discounts",
                "Day 4: Tech Park Catering",
                "Day 5: Expiring Pastries",
                "Day 6: Collecting Invoices",
                "Day 7: Machine Upgrade",
                "Day 8: Rainy Day Fixed Rent",
                "Day 9: Daily Break-Even",
                "Day 10: Profit vs. Cash Audit",
              ].map((pill, i) => (
                <span
                  key={i}
                  className="rounded-full bg-[#1d1109]/80 border border-[#C87955]/30 px-3 py-1 text-[11px] font-semibold text-[#F7F0E3]/90"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Final Call to Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleEnterGame}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:from-[#A85B38] hover:to-[#894425] text-white font-serif-editorial text-xl font-bold shadow-[0_12px_30px_rgba(200,121,85,0.5)] hover:scale-105 transition-all flex items-center justify-center gap-3 border-2 border-[#E7B965]/50"
            >
              <span>Enter Exposure</span>
              <span className="text-2xl">☕</span>
            </button>
          </div>

          <p className="text-xs text-[#E7B965] font-sans-cafe font-medium">
            100% free to play • No login required • Runs in your browser
          </p>

        </div>
      </section>

      {/* 7. SECTION E: A WARM FOOTER */}
      <footer className="bg-[#1a0f08] border-t border-[#38251E] px-4 md:px-8 py-10 text-[#F7F0E3]/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand & Mission */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">☕</span>
              <span className="font-serif-editorial text-2xl font-black text-[#F7F0E3]">
                EXPOSURE
              </span>
            </div>
            <p className="font-serif-editorial italic text-base text-[#E7B965]">
              &ldquo;Come in, beta. Let&apos;s talk about money.&rdquo;
            </p>
            <p className="text-xs text-[#F7F0E3]/70 font-sans-cafe max-w-md leading-relaxed">
              Exposure is an interactive financial literacy game disguised as a cozy Indian café. We believe learning to manage money shouldn&apos;t feel like a lecture — it should feel like sitting down with family over a steaming glass of chai.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#C87955]">
              Navigation
            </span>
            <ul className="space-y-1.5 text-xs text-[#F7F0E3]/80">
              <li>
                <button onClick={handleEnterGame} className="hover:text-[#E7B965] transition-colors">
                  Enter the Café (Play Game)
                </button>
              </li>
              <li>
                <button onClick={handleScrollToDaadi} className="hover:text-[#E7B965] transition-colors">
                  Meet Daadi
                </button>
              </li>
              <li>
                <a href="#everyday-decisions" className="hover:text-[#E7B965] transition-colors">
                  Everyday Money Dilemmas
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#E7B965] transition-colors">
                  How Exposure Works
                </a>
              </li>
              <li>
                <Link href="/play" className="hover:text-[#E7B965] transition-colors">
                  Direct Game URL (/play)
                </Link>
              </li>
            </ul>
          </div>

          {/* Educational Note */}
          <div className="md:col-span-3 space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#89977B]">
              Learning Guarantee
            </span>
            <p className="text-xs text-[#F7F0E3]/70 leading-relaxed font-sans-cafe">
              Crafted for anyone who ever wondered where their paycheck disappeared. No sponsored financial products, no jargon, no bad advice.
            </p>
            <div className="pt-2 text-[10px] text-[#F7F0E3]/40">
              © 2026 Exposure. Made with love, chai, and good hisaab-kitaab.
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
