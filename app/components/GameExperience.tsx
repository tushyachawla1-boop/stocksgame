"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import CafeScene from "./CafeScene";
import MrSharmaAvatar, { Expression } from "./MrSharmaAvatar";
import DecorSelectorModal, { DecorChoice, DECOR_OPTIONS } from "./DecorSelectorModal";
import TaskJournalModal from "./TaskJournalModal";
import ConfettiEffect from "./ConfettiEffect";
import { sounds } from "./SoundManager";
import CompanyBooksPanel, { BusinessMetrics } from "./CompanyBooksPanel";
import ProgressionMapModal from "./ProgressionMapModal";
import MarketTimeMachineModal from "./MarketTimeMachineModal";
import OnboardingModal from "./OnboardingModal";

export type Puzzle = {
  title: string;
  level: number;
  stage: number;
  conceptTag: string;
  story: string;
  question: string;
  options: { label: string; text: string; correct?: boolean; feedback: string }[];
  reward: Partial<Record<keyof BusinessMetrics, number>>;
  renovation: string;
};

export const PUZZLES: Puzzle[] = [
  // --- LEVEL 1: DAY 1 - STOCKING THE PANTRY ---
  {
    title: "Stocking the Pantry",
    level: 1,
    stage: 1,
    conceptTag: "Cash Cushion vs. Stock",
    story: "Welcome to Sharma's Café! We have ₹40,000 cash in the bank and empty coffee shelves. Our roaster offers three starter packages to kick off our opening week:",
    question: "Which starter bean order is the safest move for Day 1?",
    options: [
      {
        label: "A",
        text: "Buy 1 bulk bag for ₹5,000 cash — preserve ₹35,000 liquid cushion while testing customer tastes.",
        correct: true,
        feedback: "Genius! In a new café, keeping cash cushion while testing demand is much safer than over-buying. You swapped ₹5,000 cash for ₹5,000 inventory—your total wealth is completely safe!"
      },
      {
        label: "B",
        text: "Buy 4 bulk bags for ₹18,000 cash — grab an upfront ₹2,000 discount before bean prices rise.",
        feedback: "Tempting discount, but risky! Tying up nearly half your cash before knowing customer taste leaves you vulnerable if unexpected repairs arise."
      },
      {
        label: "C",
        text: "Buy 8 bulk bags for ₹35,000 cash — pack all shelves completely to impress walk-in customers.",
        feedback: "Dangerous trap! You'd have only ₹5,000 cash left in the bank to pay rent or staff. A full shelf cannot pay tomorrow's electricity bills."
      }
    ],
    reward: { cash: -5000, inventory: 5000 },
    renovation: "Repair tables"
  },

  // --- LEVEL 2: DAY 2 - PRICING FOR PROFIT ---
  {
    title: "Pricing the Signature Cappuccino",
    level: 2,
    stage: 1,
    conceptTag: "Price & Profit Margin",
    story: "Opening rush! Customers are lining up. Each cappuccino uses ₹30 worth of roasted beans and milk from inventory. How should we price each cup?",
    question: "Which pricing choice gives us the strongest profit to pay rent and wages?",
    options: [
      {
        label: "A",
        text: "Price at ₹40 per cup (₹10 profit) to undercut every café on the street and maximize volume.",
        feedback: "The race to the bottom! At only ₹10 profit per cup, you would need to brew 1,200 cups just to cover basic monthly shop rent."
      },
      {
        label: "B",
        text: "Price at ₹120 per cup (₹90 profit) to build a healthy margin for daily expenses and café upgrades.",
        correct: true,
        feedback: "Spot on! An ₹90 contribution margin per cup gives you the cash flow to pay rent, reward your staff, and reinvest into upgrading your café!"
      },
      {
        label: "C",
        text: "Price at ₹280 per cup (₹250 profit) to position Sharma's Café as an exclusive luxury lounge.",
        feedback: "Too steep! While ₹250 profit sounds appealing, exorbitant prices scare away regular neighborhood commuters."
      }
    ],
    reward: { cash: 12000, inventory: -3000, profit: 9000 },
    renovation: "Repair espresso machine"
  },

  // --- LEVEL 3: DAY 3 - SUPPLIER TERMS & DISCOUNTS ---
  {
    title: "The Dairy Supplier Invoice",
    level: 3,
    stage: 1,
    conceptTag: "Early Payment Discount",
    story: "Our dairy distributor delivers ₹10,000 of fresh milk and butter. We have ₹47,000 in bank cash. The distributor offers three invoice settlement choices:",
    question: "Which payment choice makes the most financial sense today?",
    options: [
      {
        label: "A",
        text: "Pay ₹9,500 cash today to secure a ₹500 instant cash discount and carry zero debt.",
        correct: true,
        feedback: "Smart cash management! With plenty of cash buffer (₹47,000), taking the ₹500 discount is guaranteed savings. You earn ₹500 profit and owe nothing!"
      },
      {
        label: "B",
        text: "Pay ₹10,000 in 30 days so we can keep all ₹47,000 cash sitting in our account this month.",
        feedback: "Delaying is only helpful if cash is tight. When you have a solid ₹47,000 surplus, passing up a guaranteed ₹500 discount wastes free money."
      },
      {
        label: "C",
        text: "Split the payment: pay ₹5,000 today and ₹5,000 in 30 days to partially delay cash outflow.",
        feedback: "Splitting loses the entire ₹500 discount without providing any real cash advantage when your bank balance is already healthy."
      }
    ],
    reward: { cash: -9500, inventory: 10000, profit: 500 },
    renovation: "Restock counter"
  },

  // --- LEVEL 4: DAY 4 - THE CORPORATE CATERING DEAL ---
  {
    title: "The Tech Park Catering Deal",
    level: 4,
    stage: 1,
    conceptTag: "Cash Sales vs. Invoicing",
    story: "A software studio next door orders ₹15,000 of coffee & pastries for their team. The ingredients cost us ₹6,000. They can only pay via official 30-day corporate bank transfer.",
    question: "How should Sharma's Café handle this corporate proposal?",
    options: [
      {
        label: "A",
        text: "Decline the order — only accept counter orders that pay cash or UPI immediately upon pickup.",
        feedback: "Too rigid! B2B corporate catering is the most lucrative revenue stream in the neighborhood. Turning them away hands high-margin repeat business to competitors."
      },
      {
        label: "B",
        text: "Demand a 50% cash advance of ₹7,500 upfront and cancel the catering if they insist on standard billing.",
        feedback: "Corporate accounting departments rarely issue informal cash advances. Demanding this will cause them to switch to a competitor who understands corporate invoicing."
      },
      {
        label: "C",
        text: "Fulfill the ₹15,000 order — record ₹9,000 profit today and track the ₹15,000 as Accounts Receivable.",
        correct: true,
        feedback: "Masterful business move! You earn ₹9,000 profit by delivering great service. The ₹15,000 isn't bank cash yet, but it's a legally binding asset (Receivable) coming in 30 days!"
      }
    ],
    reward: { receivables: 15000, inventory: -6000, profit: 9000 },
    renovation: "Open patio"
  },

  // --- LEVEL 5: DAY 5 - PERISHABLE INVENTORY TRAP ---
  {
    title: "Expiring Strawberry Pastries",
    level: 5,
    stage: 1,
    conceptTag: "Perishable Stock & Clearance",
    story: "We have ₹6,000 worth of artisanal strawberry tarts in the showcase that expire in 48 hours. Foot traffic has slowed due to afternoon rain.",
    question: "What is the best way to recover our invested money?",
    options: [
      {
        label: "A",
        text: "Keep full retail price at ₹10,000 and wait, hoping evening dessert shoppers buy them all.",
        feedback: "Perishable gamble! If they expire unsold in 48 hours, they turn into total waste worth ₹0. Hope is not a sound inventory strategy."
      },
      {
        label: "B",
        text: "Run a 'Rainy Day Special' at ₹6,000 to recover 100% of our ingredient cost in liquid cash.",
        correct: true,
        feedback: "Masterful inventory management! Recovering your ₹6,000 cash before spoilage keeps your working capital liquid and attracts happy customers who will return!"
      },
      {
        label: "C",
        text: "Freeze the tarts for 30 days and sell them next month as fresh pastries to protect full markup.",
        feedback: "Defrosting fresh pastries ruins taste and reputation. Disappointed guests will leave negative reviews that harm long-term sales."
      }
    ],
    reward: { cash: 6000, inventory: -6000 },
    renovation: "Upgrade seating"
  },

  // --- LEVEL 6: DAY 6 - COLLECTING RECEIVABLES ---
  {
    title: "Collecting the Corporate Invoice",
    level: 6,
    stage: 2,
    conceptTag: "Receivables Collection",
    story: "Day 30 is here! The software studio's ₹15,000 catering invoice is now due. We need funds to pay upcoming bakery supplies. How should we proceed?",
    question: "Which action converts this ₹15,000 receivable into bank cash most efficiently?",
    options: [
      {
        label: "A",
        text: "Send an automated invoice reminder with our instant bank QR code to collect the full ₹15,000.",
        correct: true,
        feedback: "Prompt and professional! Active receivables management speeds up cash flow without sacrificing a single rupee. The ₹15,000 lands straight in our bank account!"
      },
      {
        label: "B",
        text: "Offer an extra ₹2,000 discount if they pay today, accepting ₹13,000 just to avoid waiting.",
        feedback: "Unnecessary surrender! The invoice is already due today. Giving up ₹2,000 of your hard-earned profit without first asking for payment gives away 13% of your revenue for free."
      },
      {
        label: "C",
        text: "Hire an outside recovery agency for a ₹3,000 fee to demand immediate payment from the company.",
        feedback: "Way too aggressive! They are a friendly local corporate client on standard 30-day payment terms. Sending debt collectors damages high-value relationships."
      }
    ],
    reward: { cash: 15000, receivables: -15000 },
    renovation: "Paint the storefront"
  },

  // --- LEVEL 7: DAY 7 - EQUIPMENT CAPEX VS. CASH BUFFER ---
  {
    title: "The Espresso Machine Upgrade",
    level: 7,
    stage: 2,
    conceptTag: "Equipment CapEx & Runway",
    story: "An equipment vendor offers an Italian commercial espresso machine for ₹25,000 cash. Our bank balance is ₹28,000, and our monthly shop rent of ₹12,000 is due in 3 days.",
    question: "Should we purchase the espresso machine right now?",
    options: [
      {
        label: "A",
        text: "Buy it immediately for ₹25,000 — high-end coffee equipment always drives faster growth than paying rent.",
        feedback: "Fatal cash crisis! Spending ₹25,000 leaves only ₹3,000 in your account. You will default on your ₹12,000 rent in 3 days and risk eviction!"
      },
      {
        label: "B",
        text: "Put down a ₹15,000 deposit and promise to pay the remaining ₹10,000 next week after rent.",
        feedback: "Still too risky! Paying ₹15,000 leaves only ₹13,000. After paying ₹12,000 rent, you are left with just ₹1,000 with a ₹10,000 debt hanging over you."
      },
      {
        label: "C",
        text: "Hold off until next month — spending ₹25,000 leaves only ₹3,000, causing an immediate rent default.",
        correct: true,
        feedback: "Superb financial discipline! A business can be profitable on paper, but a badly timed capital expense (CapEx) that empties your bank right before rent can shut you down overnight!"
      }
    ],
    reward: { cash: 0, profit: 0 },
    renovation: "Install new machine"
  },

  // --- LEVEL 8: DAY 8 - FIXED OVERHEAD VS VARIABLE COSTS ---
  {
    title: "The Rainy Week Dilemma",
    level: 8,
    stage: 3,
    conceptTag: "Fixed Overhead vs. Volume",
    story: "Our monthly café rent and power is fixed at ₹12,000 regardless of sales. Each cup costs ₹35 in milk & beans and sells for ₹120 (₹85 margin). A rainy week slows foot traffic.",
    question: "How should we think about our ₹12,000 fixed overhead when sales slow down?",
    options: [
      {
        label: "A",
        text: "Fixed rent drops automatically whenever customer foot traffic decreases during monsoon season.",
        feedback: "Unfortunately landlords don't adjust rent for rain! Fixed overhead must be paid in full regardless of weather or customer count."
      },
      {
        label: "B",
        text: "Fixed costs stay ₹12,000 regardless, so running promotions to boost cup volume lowers our fixed cost per cup.",
        correct: true,
        feedback: "Brilliant operating leverage insight! Because rent stays ₹12,000, selling 1,200 cups costs ₹10 rent per cup, while selling only 300 cups costs ₹40 rent per cup. Volume wins!"
      },
      {
        label: "C",
        text: "Ingredient costs stay ₹12,000 fixed every month even if we brew 200 cups or 2,000 cups.",
        feedback: "Ingredients are variable costs, not fixed. If you brew 200 cups you use ₹7,000 in ingredients; if you brew 2,000 cups you use ₹70,000."
      }
    ],
    reward: { cash: -12000, profit: -12000 },
    renovation: "Unlock second location"
  },

  // --- LEVEL 9: DAY 9 - BREAK-EVEN ANALYSIS ---
  {
    title: "The Daily Break-Even Target",
    level: 9,
    stage: 3,
    conceptTag: "Daily Break-Even Target",
    story: "Our daily café overhead (rent, electricity, barista wages) is ₹1,600. Every cup of coffee sells for ₹110 with ₹30 in beans & milk, generating ₹80 in gross profit per cup.",
    question: "How many cups must we sell each day just to break even (cover our ₹1,600 daily expenses)?",
    options: [
      {
        label: "A",
        text: "20 cups per day (20 cups × ₹80 gross profit = ₹1,600 to cover all daily overhead).",
        correct: true,
        feedback: "Exact financial math! Break-even = Fixed Expenses (₹1,600) ÷ Profit per Cup (₹80) = 20 cups. Once you brew cup #21, you enter pure daily profit!"
      },
      {
        label: "B",
        text: "40 cups per day (40 cups × ₹80 gross profit = ₹3,200, generating ₹1,600 excess profit).",
        feedback: "40 cups generates ₹3,200 gross margin, which creates a wonderful ₹1,600 net profit! But the minimum threshold to break even is 20 cups."
      },
      {
        label: "C",
        text: "15 cups per day (15 cups × ₹110 total revenue = ₹1,650, disregarding ingredient costs).",
        feedback: "Watch out for the revenue trap! 15 cups brings ₹1,650 in revenue, but ingredients cost ₹450, leaving only ₹1,200—which is ₹400 short of paying daily bills."
      }
    ],
    reward: { cash: 15000, profit: 15000 },
    renovation: "Add delivery counter"
  },

  // --- LEVEL 10: DAY 10 - THE TURNAROUND AUDIT ---
  {
    title: "The Grand Profit Audit",
    level: 10,
    stage: 4,
    conceptTag: "Profit vs. Cash in Bank",
    story: "End of the quarter! Mr. Sharma's books show ₹25,000 in Net Profit, yet the café bank account only has ₹15,000 in liquid cash. A local shopkeeper asks how this can happen.",
    question: "What explains why Sharma's Café has ₹25,000 Profit but only ₹15,000 Cash in the bank?",
    options: [
      {
        label: "A",
        text: "The bank deducted a ₹10,000 secret accounting penalty for earning more profit than expected.",
        feedback: "Banks charge standard transaction fees, but they don't seize profits. The gap is caused by the timing of business operations."
      },
      {
        label: "B",
        text: "₹10,000 of profit is tied up in unsold shelf inventory and pending client invoices not yet collected.",
        correct: true,
        feedback: "You have mastered business finance! Accrual profit measures the value your café created, but cash measures spendable bank money. Understanding working capital is what separates master entrepreneurs from amateurs!"
      },
      {
        label: "C",
        text: "Cash and net profit are legally required to match, so our accountant made a ₹10,000 bookkeeping error.",
        feedback: "The biggest misconception in business! Cash and profit almost never match because inventory purchases and customer payment terms happen at different times."
      }
    ],
    reward: { cash: 15000, payables: -5000, profit: 10000 },
    renovation: "Save the business"
  }
];

export function formatINR(val: number): string {
  const isNeg = val < 0;
  const abs = Math.abs(Math.round(val));
  return `${isNeg ? "-" : ""}₹${abs.toLocaleString("en-IN")}`;
}

export const DEFAULT_METRICS: BusinessMetrics = {
  cash: 40000,
  inventory: 10000,
  receivables: 0,
  payables: 0,
  profit: 0,
  stars: 0,
};

interface GameExperienceProps {
  onBackToLanding?: () => void;
  onReplayPrologue?: () => void;
}

export default function GameExperience({ onBackToLanding, onReplayPrologue }: GameExperienceProps) {
  const [metrics, setMetrics] = useState<BusinessMetrics>(DEFAULT_METRICS);
  const [completed, setCompleted] = useState<string[]>([]);
  const [decorChoices, setDecorChoices] = useState<Record<string, DecorChoice>>({});
  const [recentDelta, setRecentDelta] = useState<Partial<Record<keyof BusinessMetrics, number>> | null>(null);

  // Modals state
  const [current, setCurrent] = useState<Puzzle | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showDecorSelector, setShowDecorSelector] = useState<string | null>(null);
  const [showJournal, setShowJournal] = useState<boolean>(false);
  const [showProgressionMap, setShowProgressionMap] = useState<boolean>(false);
  const [showMarketTimeMachine, setShowMarketTimeMachine] = useState<boolean>(false);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);

  const [showBooks, setShowBooks] = useState<boolean>(false);

  // Phone back button / back swipe closes the open sheet instead of leaving the game
  const sheetOpen = Boolean(current || showJournal || showProgressionMap || showMarketTimeMachine || showBooks);
  useEffect(() => {
    if (!sheetOpen) return;
    if (!window.history.state?.sheet) window.history.pushState({ ...window.history.state, sheet: true }, "");
    const close = () => {
      setCurrent(null);
      setShowJournal(false);
      setShowProgressionMap(false);
      setShowMarketTimeMachine(false);
      setShowBooks(false);
    };
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, [sheetOpen]);

  // FX & Audio
  const [confettiActive, setConfettiActive] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  // Load saved progress on mount
  useEffect(() => {
    try {
      const savedMetrics = localStorage.getItem("cash_crumbs_metrics_v4");
      const savedCompleted = localStorage.getItem("cash_crumbs_completed_v4");
      const savedDecor = localStorage.getItem("cash_crumbs_decor_v4");
      const onboardingSeen = localStorage.getItem("cash_crumbs_onboarding_v4");

      if (savedMetrics) {
        const parsed = JSON.parse(savedMetrics);
        setMetrics({
          cash: typeof parsed.cash === "number" ? parsed.cash : DEFAULT_METRICS.cash,
          inventory: typeof parsed.inventory === "number" ? parsed.inventory : DEFAULT_METRICS.inventory,
          receivables: typeof parsed.receivables === "number" ? parsed.receivables : DEFAULT_METRICS.receivables,
          payables: typeof parsed.payables === "number" ? parsed.payables : DEFAULT_METRICS.payables,
          profit: typeof parsed.profit === "number" ? parsed.profit : DEFAULT_METRICS.profit,
          stars: typeof parsed.stars === "number" ? parsed.stars : DEFAULT_METRICS.stars,
        });
      }
      if (savedCompleted) setCompleted(JSON.parse(savedCompleted));
      if (savedDecor) setDecorChoices(JSON.parse(savedDecor));
      setMuted(sounds.isMuted());

      if (!onboardingSeen) {
        setShowOnboarding(true);
      }
    } catch {
      // Fallback
    }
  }, []);

  // Save updates to localStorage
  useEffect(() => {
    try {
      localStorage.setItem("cash_crumbs_metrics_v4", JSON.stringify(metrics));
      localStorage.setItem("cash_crumbs_completed_v4", JSON.stringify(completed));
      localStorage.setItem("cash_crumbs_decor_v4", JSON.stringify(decorChoices));
    } catch {
      // ignore
    }
  }, [metrics, completed, decorChoices]);

  const nextPuzzle = PUZZLES.find((p) => !completed.includes(p.renovation)) ?? PUZZLES[PUZZLES.length - 1];
  const progressPct = Math.min(100, Math.round((completed.length / PUZZLES.length) * 100));

  function openPuzzle(puzzle = nextPuzzle) {
    sounds.playPop();
    setCurrent(puzzle);
    setFeedback(null);
    setSelected(null);
  }

  function openPuzzleByRenovationName(name: string) {
    const puzzle = PUZZLES.find((p) => p.renovation === name);
    if (puzzle) {
      openPuzzle(puzzle);
    }
  }

  function handleStartFirstDay() {
    setShowOnboarding(false);
    try {
      localStorage.setItem("cash_crumbs_onboarding_v4", "true");
    } catch {
      // ignore
    }
    openPuzzle(PUZZLES[0]);
  }

  function choose(option: Puzzle["options"][number]) {
    setSelected(option.label);
    setFeedback(option.feedback);

    navigator.vibrate?.(option.correct ? 30 : [40, 60, 40]);

    if (option.correct && current) {
      sounds.playStarChime();
      sounds.playCoinSound();

      const alreadyCompleted = completed.includes(current.renovation);
      if (!alreadyCompleted) {
        const delta = current.reward;
        setRecentDelta(delta);

        setMetrics((m) => ({
          cash: Math.max(0, m.cash + (delta.cash ?? 0)),
          inventory: Math.max(0, m.inventory + (delta.inventory ?? 0)),
          receivables: Math.max(0, m.receivables + (delta.receivables ?? 0)),
          payables: Math.max(0, m.payables + (delta.payables ?? 0)),
          profit: m.profit + (delta.profit ?? 0),
          stars: m.stars + 1,
        }));

        setCompleted((items) => [...items, current.renovation]);

        const defaultStyle = DECOR_OPTIONS[current.renovation]?.[0];
        if (defaultStyle) {
          setDecorChoices((prev) => ({ ...prev, [current.renovation]: defaultStyle }));
        }
      }
    } else {
      sounds.playErrorTone();
    }
  }

  function handleContinueFromPuzzle() {
    if (current) {
      const renovationToDecorate = current.renovation;
      setCurrent(null);
      setFeedback(null);
      setSelected(null);
      setConfettiActive(true);
      setShowDecorSelector(renovationToDecorate);
    }
  }

  function handleSelectDecor(renovationName: string, decorChoice: DecorChoice) {
    setDecorChoices((prev) => ({ ...prev, [renovationName]: decorChoice }));
    setShowDecorSelector(null);
  }

  function resetGame() {
    sounds.playPop();
    setMetrics(DEFAULT_METRICS);
    setCompleted([]);
    setDecorChoices({});
    setRecentDelta(null);
    setCurrent(null);
    setFeedback(null);
    setSelected(null);
    setShowDecorSelector(null);
    setShowJournal(false);
    try {
      localStorage.removeItem("cash_crumbs_metrics_v4");
      localStorage.removeItem("cash_crumbs_completed_v4");
      localStorage.removeItem("cash_crumbs_decor_v4");
      localStorage.removeItem("cash_crumbs_onboarding_v4");
    } catch {
      // ignore
    }
  }

  function toggleAudio() {
    const isNowMuted = sounds.toggleMute();
    setMuted(isNowMuted);
  }

  return (
    <main className="h-[calc(100dvh-env(safe-area-inset-top))] overflow-hidden md:h-auto md:min-h-dvh md:overflow-visible px-2 pt-2 md:px-6 md:py-5 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Confetti celebration burst */}
      <ConfettiEffect active={confettiActive} onComplete={() => setConfettiActive(false)} />

      {/* TOP NAVIGATION LINK TO EXPOSURE LANDING / DAADI */}
      <div className="hidden md:flex items-center justify-between mb-2 px-1 gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          {onReplayPrologue && (
            <button
              onClick={onReplayPrologue}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:scale-102 border border-[#E7B965]/50 px-3 py-1.5 text-xs font-bold text-white transition-all shadow"
            >
              <span>👵🏽</span>
              <span>Replay Story Prologue</span>
            </button>
          )}

          {onBackToLanding ? (
            <button
              onClick={onBackToLanding}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-700/70 px-3.5 py-1.5 text-xs font-bold text-amber-200 transition-all shadow hover:scale-102"
            >
              <span>←</span>
              <span>Back to Café Entrance</span>
            </button>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-950/80 hover:bg-amber-900 border border-amber-700/70 px-3.5 py-1.5 text-xs font-bold text-amber-200 transition-all shadow hover:scale-102"
            >
              <span>←</span>
              <span>Back to Café Entrance</span>
            </Link>
          )}
        </div>

        <div className="flex items-center gap-2 text-[11px] font-semibold text-amber-300/80">
          <span className="hidden sm:inline">Playing at Sharma&apos;s Café</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>Day {Math.min(10, completed.length + 1)} of 10</span>
        </div>
      </div>

      {/* TOP HEADER & POSITIONING */}
      <header className="mb-2 md:mb-3 flex flex-wrap items-center justify-center md:justify-between gap-3 bg-amber-950/70 p-2 md:p-4 rounded-3xl border-2 border-amber-900/80 shadow-xl backdrop-blur-md">
        {/* Brand & Tagline */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setShowOnboarding(true)}
            title="View Game Intro & Positioning"
            className="flex h-12 w-12 items-center justify-center rounded-2xl border-3 border-amber-400 bg-gradient-to-tr from-amber-500 to-yellow-300 text-2xl shadow-lg hover:scale-105 transition-transform"
          >
            ☕
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-xl md:text-2xl font-black text-amber-100 tracking-tight">
                CASH <span className="text-amber-400">&amp;</span> CRUMBS
              </h1>
              <span className="hidden sm:inline-block rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider">
                Financial Simulation
              </span>
            </div>
            <p className="hidden sm:block text-[11px] md:text-xs text-amber-200/90 font-medium">
              Restore a company. Master its finances. Understand the stock market.
            </p>
          </div>
        </div>

        {/* Action Controls & HUD */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Stars Count Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950 font-heading">
            <span className="text-lg animate-star-burst">⭐</span>
            <span>Stars: <strong className="text-amber-800">{metrics.stars}</strong></span>
          </div>

          {/* Day / Level Indicator */}
          <div className="rounded-full border-2 border-amber-500 bg-amber-400 px-3.5 py-1.5 font-heading font-black text-amber-950 shadow text-xs">
            Day {Math.min(10, completed.length + 1)}/10
          </div>

          {/* Learning Roadmap Button */}
          <button
            onClick={() => {
              sounds.playPop();
              setShowProgressionMap(true);
            }}
            className="btn-gs-blue px-3 py-1.5 rounded-xl font-heading font-bold text-xs hidden md:flex items-center gap-1.5"
            title="View 5-Stage Learning Roadmap"
          >
            <span>🗺️</span>
            <span className="hidden sm:inline">Roadmap</span>
          </button>

          {/* Time Machine Quick Access Button */}
          <button
            onClick={() => {
              sounds.playPop();
              setShowMarketTimeMachine(true);
            }}
            className="btn-gs-gold px-3 py-1.5 rounded-xl font-heading font-black text-xs flex items-center gap-1.5 text-amber-950"
            title="Explore Historical Dot-Com Bubble (1997-2002)"
          >
            <span>🕰️</span>
            <span className="hidden md:inline">Time Machine</span>
          </button>

          {/* Audio Mute/Unmute */}
          <button
            onClick={toggleAudio}
            title={muted ? "Unmute Audio" : "Mute Audio"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-amber-700 bg-amber-950 text-amber-200 hover:bg-amber-900"
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      {/* PERSISTENT COMPANY BOOKS (BALANCE SHEET & WORKING CAPITAL) */}
      <section
        className={showBooks ? "fixed inset-0 z-50 flex items-end bg-black/70 md:static md:block md:bg-transparent md:mb-3" : "hidden md:block mb-3"}
        onClick={(e) => e.target === e.currentTarget && setShowBooks(false)}
      >
        <div className="w-full max-h-[85dvh] overflow-y-auto md:max-h-none md:overflow-visible">
        <CompanyBooksPanel
          metrics={metrics}
          recentDelta={recentDelta}
        />
          <button onClick={() => window.history.back()} className="md:hidden w-full bg-amber-950 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] font-bold text-amber-100">
            Close
          </button>
        </div>
      </section>

      {/* MAIN CAFÉ INTERACTIVE SCENE */}
      <section className="relative flex-1 min-h-0 md:flex-none md:my-1">
        <CafeScene
          completed={completed}
          decorChoices={decorChoices}
          progress={progressPct}
          onOpenPuzzleByRenovation={openPuzzleByRenovationName}
        />
      </section>

      {/* BOTTOM ACTION DOCK (Gardenscapes Game Loop) */}
      <footer className="hidden md:flex mt-3 items-center justify-between gap-2 bg-amber-950/95 md:bg-amber-950/70 p-3 rounded-3xl border-2 border-amber-900/80 shadow-xl backdrop-blur-md">
        {/* Bottom Left: Renovation Journal */}
        <button
          onClick={() => {
            sounds.playPop();
            setShowJournal(true);
          }}
          className="btn-gs-blue font-heading px-3 py-3 md:px-5 md:py-3.5 text-xs md:text-sm font-extrabold rounded-2xl flex items-center gap-2 shadow-lg group relative"
        >
          <span className="text-xl group-hover:scale-110 transition-transform">📖</span>
          <span className="sm:hidden">NOTEBOOK</span>
          <span className="hidden sm:inline">RENOVATION NOTEBOOK</span>
          {10 - completed.length > 0 && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 font-black text-white text-[10px] border-2 border-white animate-pulse">
              {10 - completed.length}
            </span>
          )}
        </button>

        {/* Center: Educational Positioning & Reset */}
        <div className="hidden lg:flex flex-col items-center text-center">
          <span className="text-[11px] font-bold text-amber-200">
            Learn finance by running a business — not by memorising definitions.
          </span>
          <button
            onClick={resetGame}
            className="text-[10px] text-amber-300/60 hover:text-amber-100 underline mt-0.5"
          >
            Reset Progress
          </button>
        </div>

        {/* Bottom Right: Gardenscapes Big Play Button */}
        <button
          onClick={() => openPuzzle()}
          className="btn-gs-green font-heading whitespace-nowrap min-w-0 px-3 py-3 md:px-8 md:py-3.5 text-xs md:text-lg font-black uppercase md:tracking-wider rounded-2xl flex items-center gap-2 md:gap-3 shadow-2xl group transition-transform hover:scale-103"
        >
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-bold text-emerald-100 md:tracking-widest opacity-90">
              DAY {nextPuzzle.level} • STAGE {nextPuzzle.stage}
            </span>
            <span className="text-white text-shadow font-black">
              {completed.length >= PUZZLES.length ? "SAVED! PLAY AGAIN" : "PLAY NEXT DAY"}
            </span>
          </div>
          <span className="text-2xl group-hover:scale-125 transition-transform">🧩</span>
        </button>
      </footer>

      {/* PHONE TAB BAR */}
      <nav className="md:hidden -mx-2 mt-2 grid grid-cols-4 items-end border-t-2 border-amber-900 bg-amber-950 px-1 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] text-[11px] font-bold text-amber-200">
        <button onClick={() => setShowJournal(true)} className="flex flex-col items-center py-1 active:scale-95">
          <span className="text-xl">📖</span>Notebook
        </button>
        <button onClick={() => setShowBooks(true)} className="flex flex-col items-center py-1 active:scale-95">
          <span className="text-xl">📑</span>Books
        </button>
        <button onClick={() => setShowProgressionMap(true)} className="flex flex-col items-center py-1 active:scale-95">
          <span className="text-xl">🗺️</span>Roadmap
        </button>
        <button onClick={() => openPuzzle()} className="btn-gs-green mb-1 flex flex-col items-center rounded-2xl py-1.5">
          <span className="text-xl">🧩</span>Play
        </button>
      </nav>

      {/* MODALS */}

      {/* 1. First-Entry Onboarding Modal */}
      {showOnboarding && (
        <OnboardingModal onStart={handleStartFirstDay} />
      )}

      {/* 2. Puzzle Dilemma Challenge Modal */}
      {current && (
        <PuzzleModal
          puzzle={current}
          feedback={feedback}
          selected={selected}
          recentDelta={recentDelta}
          isAlreadyCompleted={completed.includes(current.renovation)}
          onChoose={choose}
          onClose={() => setCurrent(null)}
          onContinue={handleContinueFromPuzzle}
        />
      )}

      {/* 3. Decor Selector Reward Modal */}
      {showDecorSelector && (
        <DecorSelectorModal
          renovationName={showDecorSelector}
          onSelectDecor={handleSelectDecor}
        />
      )}

      {/* 4. Task Journal Notebook Modal */}
      {showJournal && (
        <TaskJournalModal
          completed={completed}
          decorChoices={decorChoices}
          puzzles={PUZZLES}
          stars={metrics.stars}
          onReset={resetGame}
          onClose={() => setShowJournal(false)}
          onStartPuzzle={(puzzleInfo) => {
            setShowJournal(false);
            const found = PUZZLES.find((p) => p.renovation === puzzleInfo.renovation);
            if (found) openPuzzle(found);
          }}
        />
      )}

      {/* 5. 5-Stage Progression Roadmap Modal */}
      {showProgressionMap && (
        <ProgressionMapModal
          currentLevel={nextPuzzle.level}
          completedCount={completed.length}
          onClose={() => setShowProgressionMap(false)}
          onOpenMarketTimeMachine={() => {
            setShowProgressionMap(false);
            setShowMarketTimeMachine(true);
          }}
        />
      )}

      {/* 6. Dot-Com Bubble Market Time Machine Simulation Modal */}
      {showMarketTimeMachine && (
        <MarketTimeMachineModal
          onClose={() => setShowMarketTimeMachine(false)}
        />
      )}
    </main>
  );
}

function PuzzleModal({
  puzzle,
  feedback,
  selected,
  recentDelta,
  isAlreadyCompleted,
  onChoose,
  onClose,
  onContinue,
}: {
  puzzle: Puzzle;
  feedback: string | null;
  selected: string | null;
  recentDelta: Partial<Record<keyof BusinessMetrics, number>> | null;
  isAlreadyCompleted: boolean;
  onChoose: (option: Puzzle["options"][number]) => void;
  onClose: () => void;
  onContinue: () => void;
}) {
  // Bring the result and the Continue button into view after answering
  const footerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (feedback) footerRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [feedback, selected]);

  const [wasCompleted] = useState(isAlreadyCompleted);
  const selectedObj = puzzle.options.find((o) => o.label === selected);
  const success = Boolean(selectedObj?.correct);

  const sharmaExpression: Expression = !selected
    ? "thinking"
    : success
    ? "excited"
    : "worried";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 md:p-4 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="wood-panel animate-modal-pop max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 md:p-7 text-amber-50 shadow-2xl relative border-4 border-amber-900">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-amber-900/80 pb-3 mb-4">
          <div>
            <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-amber-500/50 bg-amber-950 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
              <span>Day {puzzle.level}</span>
              <span>•</span>
              <span>Stage {puzzle.stage}: {puzzle.conceptTag}</span>
            </div>
            <h2 className="font-heading text-xl md:text-2xl font-black text-amber-100 tracking-tight">
              {puzzle.title}
            </h2>
          </div>
          <button
            onClick={() => {
              sounds.playPop();
              onClose();
            }}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-800 bg-amber-950 text-lg text-amber-200 hover:bg-amber-900 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="space-y-4">
          {/* Mr. Sharma Story Speech Bubble */}
          <MrSharmaAvatar
            expression={sharmaExpression}
            size={80}
            speechBubble={puzzle.story}
            subtitle="Café Owner"
          />

          {/* Question Box */}
          <div className="rounded-2xl border-2 border-amber-800 bg-amber-950/70 p-4">
            <div className="font-heading text-sm md:text-base font-extrabold text-amber-100 mb-3">
              ❓ {puzzle.question}
            </div>

            {/* Answer Options */}
            <div className="space-y-2.5">
              {puzzle.options.map((option) => {
                const isSelected = selected === option.label;
                const isCorrect = Boolean(option.correct);

                let buttonClass =
                  "border-amber-900/80 bg-amber-950/50 text-amber-100 hover:border-amber-500 hover:bg-amber-900/80";

                if (isSelected && isCorrect) {
                  buttonClass =
                    "border-emerald-500 bg-emerald-950 text-emerald-100 shadow-[0_0_15px_rgba(16,185,129,0.4)]";
                } else if (isSelected && !isCorrect) {
                  buttonClass =
                    "border-red-600 bg-red-950 text-red-100 shadow-[0_0_15px_rgba(239,68,68,0.4)]";
                }

                return (
                  <button
                    key={option.label}
                    onClick={() => onChoose(option)}
                    className={`group w-full rounded-2xl border-3 p-3.5 text-left font-semibold transition-all flex items-start gap-3 ${buttonClass}`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-900 border border-amber-600 font-heading font-black text-amber-100 text-xs shadow mt-0.5">
                      {option.label}
                    </span>
                    <span className="text-xs md:text-sm leading-snug">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Immediate Educational Feedback Banner */}
          {feedback && (
            <div
              className={`rounded-2xl border-3 p-4 animate-modal-pop ${
                success
                  ? "border-emerald-600 bg-emerald-950/90 text-emerald-100"
                  : "border-red-700 bg-red-950/90 text-red-100"
              }`}
            >
              <div className="font-heading font-extrabold text-sm md:text-base mb-1 flex items-center gap-2">
                <span>{success ? "⭐ INSIGHT EARNED!" : "🤔 MR. SHARMA ADVISES:"}</span>
              </div>
              <p className="text-xs md:text-sm leading-relaxed">{feedback}</p>

              {success && (
                <div className="mt-3 pt-3 border-t border-emerald-800/80 space-y-2">
                  {/* Real Balance Sheet Movement Pill */}
                  <div className="rounded-xl bg-black/40 border border-emerald-500/40 p-2 flex flex-wrap items-center justify-between gap-1 text-[11px] font-bold text-amber-200">
                    <span className="text-emerald-300 font-black">⚡ BALANCE SHEET MOVEMENT:</span>
                    <div className="flex gap-2">
                      {puzzle.reward.cash ? <span className={puzzle.reward.cash > 0 ? "text-emerald-300" : "text-rose-300"}>Cash {puzzle.reward.cash > 0 ? "+" : ""}{formatINR(puzzle.reward.cash)}</span> : null}
                      {puzzle.reward.inventory ? <span className={puzzle.reward.inventory > 0 ? "text-amber-300" : "text-rose-300"}>Stock {puzzle.reward.inventory > 0 ? "+" : ""}{formatINR(puzzle.reward.inventory)}</span> : null}
                      {puzzle.reward.receivables ? <span className="text-sky-300">Receivables +{formatINR(puzzle.reward.receivables)}</span> : null}
                      {puzzle.reward.payables ? <span className={puzzle.reward.payables > 0 ? "text-rose-300" : "text-emerald-300"}>Payables {puzzle.reward.payables > 0 ? "+" : ""}{formatINR(puzzle.reward.payables)}</span> : null}
                      {puzzle.reward.profit ? <span className={puzzle.reward.profit > 0 ? "text-purple-300" : "text-red-300"}>Profit {puzzle.reward.profit > 0 ? "+" : ""}{formatINR(puzzle.reward.profit)}</span> : null}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-heading font-black uppercase tracking-wider text-emerald-300">
                    <div className="flex items-center gap-1.5">
                      <span>+1 INSIGHT STAR</span>
                      <span>•</span>
                      <span>{puzzle.renovation} RESTORED IN CAFÉ!</span>
                    </div>
                    {wasCompleted && (
                      <span className="text-[10px] text-amber-300 font-bold lowercase italic">
                        (Completed previously)
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Footer Controls */}
          <div ref={footerRef} className="flex items-center justify-between border-t border-amber-900/80 pt-3">
            <span className="text-[11px] text-amber-300/70 font-semibold hidden sm:inline">
              Learn finance by running a business — not by memorising definitions.
            </span>

            {feedback && success ? (
              <button
                onClick={onContinue}
                className="btn-gs-green font-heading px-5 py-2.5 text-sm md:text-base font-extrabold uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg ml-auto"
              >
                <span>CHOOSE DECORATION STYLE</span>
                <span>✨</span>
              </button>
            ) : (
              <button
                onClick={onClose}
                className="btn-gs-blue font-heading px-4 py-2 text-xs md:text-sm font-bold rounded-xl ml-auto"
              >
                CLOSE
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
