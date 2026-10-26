"use client";

import React, { useState } from "react";
import { sounds } from "./SoundManager";

interface DecisionScenario {
  id: string;
  tag: string;
  icon: string;
  title: string;
  prompt: string;
  choices: {
    label: string;
    text: string;
    verdictType: "ideal" | "risky" | "extreme";
    daadiSays: string;
    tradeoffNote: string;
  }[];
}

const SCENARIOS: DecisionScenario[] = [
  {
    id: "pocket_money",
    tag: "Pocket Money & Bonuses",
    icon: "🧧",
    title: "The ₹2,000 Surprise",
    prompt: "A festive envelope from relatives brings you ₹2,000 cash. What is your immediate instinct?",
    choices: [
      {
        label: "A",
        text: "Spend all ₹2,000 tonight on fancy dinner and takeout coffee.",
        verdictType: "risky",
        daadiSays: "Arre beta, celebration is good, but spending 100% on day one means you're broke by Monday morning!",
        tradeoffNote: "Zero emergency buffer created. Instant dopamine today, regret by the weekend."
      },
      {
        label: "B",
        text: "Save ₹1,000 in your Gullak (50%) and spend ₹1,000 guilt-free on fun.",
        verdictType: "ideal",
        daadiSays: "Shabash! The 50/50 rule keeps your heart happy and your piggy bank growing.",
        tradeoffNote: "You enjoy your treat without feeling deprived, while automatically stacking a savings reserve."
      },
      {
        label: "C",
        text: "Lock away every single rupee and refuse to even buy a chai.",
        verdictType: "extreme",
        daadiSays: "Too much kanjoosi! Money is a tool to live life, not a museum piece to stare at.",
        tradeoffNote: "Extreme deprivation often leads to an aggressive rebound shopping binge later."
      }
    ]
  },
  {
    id: "broken_screen",
    tag: "Emergency Buffer",
    icon: "📱",
    title: "The Cracked Phone Screen",
    prompt: "Your phone slips and the glass cracks. Rent of ₹12,000 is due in 4 days. What do you do?",
    choices: [
      {
        label: "A",
        text: "Buy the latest flagship phone on a 24% interest credit card EMI.",
        verdictType: "risky",
        daadiSays: "Hai ram! Buying a luxury gadget on high-interest debt right before rent day is asking for disaster.",
        tradeoffNote: "Leaves you short on rent, plus interest fees will drain your salary for the next 12 months."
      },
      {
        label: "B",
        text: "Get the glass replaced locally for ₹1,800 to protect your rent cash.",
        verdictType: "ideal",
        daadiSays: "Wah, smart child! The phone works just fine, and your landlord stays happy.",
        tradeoffNote: "Solves the functional problem while preserving 90% of your liquidity for essential living bills."
      },
      {
        label: "C",
        text: "Ignore it completely and risk glass splinters in your fingers during calls.",
        verdictType: "extreme",
        daadiSays: "Beta, small problems left alone become big medical bills. Don't be silly!",
        tradeoffNote: "False economy: a damaged display eventually destroys the touch sensor, doubling repair costs."
      }
    ]
  },
  {
    id: "group_trip",
    tag: "Social Spending",
    icon: "🏖️",
    title: "The Surprise Goa Trip",
    prompt: "College friends plan a last-minute weekend trip costing ₹15,000. You have ₹8,000 in savings.",
    choices: [
      {
        label: "A",
        text: "Borrow ₹7,000 from a personal loan app because FOMO is too real.",
        verdictType: "risky",
        daadiSays: "Never borrow money to drink mocktails, beta. Friends won't pay your interest fees!",
        tradeoffNote: "Taking high-interest loans for temporary peer approval triggers a vicious debt cycle."
      },
      {
        label: "B",
        text: "Be honest with friends and suggest a budget local road trip or plan for next quarter.",
        verdictType: "ideal",
        daadiSays: "Real friends respect financial honesty. You can always plan ahead and travel with zero guilt.",
        tradeoffNote: "Protects your net worth while filtering out fake peer pressure in your social circle."
      },
      {
        label: "C",
        text: "Ghost everyone, block their numbers, and swear never to see friends again.",
        verdictType: "extreme",
        daadiSays: "Arre arre, why so dramatic? You can say no to an expense without saying no to friendship!",
        tradeoffNote: "Financial boundaries should build self-respect, not total social isolation."
      }
    ]
  },
  {
    id: "sale_trap",
    tag: "Impulse Psychology",
    icon: "🛍️",
    title: "The 60% Flash Sale",
    prompt: "An online store announces '60% OFF!' on luxury sneakers. Original ₹10,000, now ₹4,000.",
    choices: [
      {
        label: "A",
        text: "Buy immediately! You just 'saved ₹6,000' so you're actually richer!",
        verdictType: "risky",
        daadiSays: "Math error, beta! You didn't save ₹6,000. You gave away ₹4,000 of your hard-earned cash for shoes you didn't even want 5 minutes ago.",
        tradeoffNote: "The marketing trap: discounts only save money if you were genuinely already planning to buy the item."
      },
      {
        label: "B",
        text: "Apply the 48-hour cooling rule: sleep on it and see if you still need them on Sunday.",
        verdictType: "ideal",
        daadiSays: "Gold standard rule! 9 times out of 10, the urge vanishes by morning tea.",
        tradeoffNote: "Breaks the emotional impulse loop and gives your rational brain time to evaluate real utility."
      },
      {
        label: "C",
        text: "Buy two pairs just to take advantage of the maximum possible discount.",
        verdictType: "extreme",
        daadiSays: "Bhagwan bachaye! Buying double of what you don't need is double the foolishness.",
        tradeoffNote: "Turns a ₹4,000 impulse into an ₹8,000 working capital drain."
      }
    ]
  }
];

export default function DecisionCards() {
  const [selectedChoices, setSelectedChoices] = useState<Record<string, number>>({});

  function handleSelect(scenarioId: string, choiceIdx: number) {
    sounds.playPop();
    setSelectedChoices((prev) => ({ ...prev, [scenarioId]: choiceIdx }));
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SCENARIOS.map((scenario) => {
          const selectedIdx = selectedChoices[scenario.id];
          const hasSelection = typeof selectedIdx === "number";
          const chosen = hasSelection ? scenario.choices[selectedIdx] : null;

          return (
            <div
              key={scenario.id}
              className="rounded-3xl bg-[#F7F0E3] border-3 border-[#38251E]/30 p-5 md:p-6 shadow-md transition-all hover:border-[#C87955]/60 hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38251E]/10 px-3 py-1 text-xs font-bold text-[#38251E]">
                    <span>{scenario.icon}</span>
                    <span>{scenario.tag}</span>
                  </span>
                  <span className="text-[11px] font-bold text-[#89977B]">
                    Try it out
                  </span>
                </div>

                {/* Scenario Title & Prompt */}
                <h3 className="font-serif-editorial text-xl font-bold text-[#38251E] mb-1.5">
                  {scenario.title}
                </h3>
                <p className="text-xs md:text-sm text-[#29231F]/80 leading-relaxed font-sans-cafe mb-4">
                  {scenario.prompt}
                </p>

                {/* Choices */}
                <div className="space-y-2 mb-4">
                  {scenario.choices.map((choice, idx) => {
                    const isPicked = selectedIdx === idx;
                    let badgeColor = "border-[#38251E]/20 bg-white/70 hover:bg-white hover:border-[#C87955]";
                    if (isPicked) {
                      if (choice.verdictType === "ideal") badgeColor = "border-emerald-700 bg-emerald-50 text-emerald-900";
                      else if (choice.verdictType === "risky") badgeColor = "border-amber-700 bg-amber-50 text-amber-900";
                      else badgeColor = "border-rose-700 bg-rose-50 text-rose-900";
                    }

                    return (
                      <button
                        key={choice.label}
                        onClick={() => handleSelect(scenario.id, idx)}
                        className={`w-full text-left p-3 rounded-2xl border-2 transition-all flex items-start gap-3 text-xs md:text-sm font-sans-cafe ${badgeColor}`}
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#38251E] text-white font-bold text-xs mt-0.5">
                          {choice.label}
                        </span>
                        <span className="leading-snug text-[#29231F] font-medium">
                          {choice.text}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Reveal Daadi's Feedback Panel */}
              {chosen && (
                <div
                  className={`mt-2 p-4 rounded-2xl border-2 animate-modal-pop ${
                    chosen.verdictType === "ideal"
                      ? "bg-emerald-100/70 border-emerald-600 text-emerald-950"
                      : chosen.verdictType === "risky"
                      ? "bg-amber-100/70 border-amber-600 text-amber-950"
                      : "bg-rose-100/70 border-rose-600 text-rose-950"
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1.5 font-serif-editorial font-bold text-sm">
                    <span>
                      {chosen.verdictType === "ideal" ? "⭐ Daadi Approves:" : chosen.verdictType === "risky" ? "⚠️ Daadi Cautions:" : "🤔 Daadi Chuckles:"}
                    </span>
                  </div>
                  <p className="font-serif-editorial text-sm md:text-base italic leading-snug mb-2">
                    &ldquo;{chosen.daadiSays}&rdquo;
                  </p>
                  <div className="pt-2 border-t border-black/10 text-[11px] font-sans-cafe leading-snug font-medium opacity-90">
                    <strong>Financial Trade-off:</strong> {chosen.tradeoffNote}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
