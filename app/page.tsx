"use client";

import { useState, useEffect } from "react";
import CafeScene from "./components/CafeScene";
import MrSharmaAvatar, { Expression } from "./components/MrSharmaAvatar";
import DecorSelectorModal, { DecorChoice, DECOR_OPTIONS } from "./components/DecorSelectorModal";
import TaskJournalModal from "./components/TaskJournalModal";
import ConfettiEffect from "./components/ConfettiEffect";
import { sounds } from "./components/SoundManager";
import CompanyBooksPanel, { BusinessMetrics } from "./components/CompanyBooksPanel";
import ProgressionMapModal from "./components/ProgressionMapModal";
import MarketTimeMachineModal from "./components/MarketTimeMachineModal";
import OnboardingModal from "./components/OnboardingModal";

type Puzzle = {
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

const PUZZLES: Puzzle[] = [
  // --- LEVEL 1: DAY 1 - ZERO FRICTION INTRODUCTORY ASSET SWAP ---
  {
    title: "Stocking the Pantry",
    level: 1,
    stage: 1,
    conceptTag: "Cash to Inventory (Asset Swap)",
    story: "Welcome to Sharma's Café! The shop has been closed for months and our coffee shelves are completely bare. We have ₹40,000 cash in our bank. To open the doors, we buy our first bulk bag of fresh coffee beans for ₹5,000 and pay cash right away at delivery.",
    question: "What happens to our money and café stock today?",
    options: [
      {
        label: "A",
        text: "Cash drops by ₹5,000, and our Inventory increases by ₹5,000 in fresh coffee beans.",
        correct: true,
        feedback: "Spot on! You simply traded one asset (cash) for another asset (coffee beans). Your total business wealth hasn't dropped—it just took the form of fresh ingredients so you can start brewing!"
      },
      {
        label: "B",
        text: "We lost ₹5,000 and got nothing valuable in return.",
        feedback: "Not at all! You received valuable coffee beans that will soon be sold to customers for a profit. That stock is a valuable resource called Inventory."
      },
      {
        label: "C",
        text: "Our cash in bank increased to ₹45,000.",
        feedback: "Paying money decreases your bank cash, not increases it."
      }
    ],
    reward: { cash: -5000, inventory: 5000 },
    renovation: "Repair tables"
  },

  // --- LEVEL 2: FIRST CASH SALES & PROFIT ---
  {
    title: "Morning Rush & First Profits",
    level: 2,
    stage: 1,
    conceptTag: "Revenue, Costs & Net Profit",
    story: "Morning rush! Eager customers line up outside. We brew and sell ₹8,000 worth of delicious cappuccinos. The beans and milk used cost us ₹3,000 from our inventory. Customers pay cash and UPI on the spot.",
    question: "How do our cash, inventory, and profit change today?",
    options: [
      {
        label: "A",
        text: "Cash rises (+₹8,000), Inventory drops (-₹3,000), and we earned ₹5,000 in Net Profit!",
        correct: true,
        feedback: "Brilliant! Revenue (₹8,000) minus Cost of Goods Sold (₹3,000) = ₹5,000 Net Profit! Cash flows straight into your bank, and the used beans leave your shelves."
      },
      {
        label: "B",
        text: "Net Profit is ₹8,000 because customers paid us ₹8,000 in cash.",
        feedback: "Almost! That ₹8,000 is Revenue (top-line sales). You must subtract the ₹3,000 of beans you consumed to calculate actual Net Profit."
      },
      {
        label: "C",
        text: "Our cash didn't change because we only sold coffee.",
        feedback: "Since customers paid cash and UPI on the spot, ₹8,000 of actual liquid money entered the bank account."
      }
    ],
    reward: { cash: 8000, inventory: -3000, profit: 5000 },
    renovation: "Repair espresso machine"
  },

  // --- LEVEL 3: INTRODUCING SUPPLIER CREDIT (ACCOUNTS PAYABLE) ---
  {
    title: "Buying on Supplier Credit",
    level: 3,
    stage: 1,
    conceptTag: "Supplier Credit & Payables",
    story: "Demand is surging! A dairy distributor delivers ₹10,000 of milk and bakery stock. Instead of asking for cash today, the distributor invoices us with 'Payment due in 30 days.' We paid zero cash at delivery.",
    question: "How does receiving this stock on supplier credit affect our books today?",
    options: [
      {
        label: "A",
        text: "Inventory rises (+₹10,000), Accounts Payable rises (+₹10,000), and Cash remains unchanged.",
        correct: true,
        feedback: "Exact! You gained ₹10,000 of valuable inventory, but created a promise to pay later (Accounts Payable liability). No cash left the bank today!"
      },
      {
        label: "B",
        text: "Cash drops by ₹10,000 immediately.",
        feedback: "Remember, the supplier gave us credit terms! You haven't handed over any cash yet."
      },
      {
        label: "C",
        text: "Net profit decreases immediately by ₹10,000 as an expense.",
        feedback: "Buying stock swaps a liability for an asset. It only becomes an expense when the milk and pastries are sold."
      }
    ],
    reward: { inventory: 10000, payables: 10000 },
    renovation: "Restock counter"
  },

  // --- LEVEL 4: CORPORATE SALE ON CREDIT (ACCOUNTS RECEIVABLE) ---
  {
    title: "The Corporate Credit Order",
    level: 4,
    stage: 1,
    conceptTag: "Revenue vs. Cash (Receivables)",
    story: "A nearby tech office orders ₹15,000 of catering for their hackathon (using ₹6,000 of our inventory). Their finance department will wire the ₹15,000 payment next month ('Accounts Receivable').",
    question: "How should this credit sale be recognized on our books today?",
    options: [
      {
        label: "A",
        text: "Accounts Receivable rises (+₹15,000), Inventory drops (-₹6,000), Net Profit rises (+₹9,000), and Cash is unchanged.",
        correct: true,
        feedback: "Spot on! Under accrual accounting, you delivered the order and earned ₹9,000 profit (₹15,000 sale - ₹6,000 cost). But cash sits in Accounts Receivable until the wire arrives!"
      },
      {
        label: "B",
        text: "Cash in bank increases by ₹15,000 right now.",
        feedback: "A promise to pay is not cash in the bank. You cannot spend accounts receivable until the client actually wires the money."
      },
      {
        label: "C",
        text: "We cannot record any profit until the cash arrives next month.",
        feedback: "Accounting recognizes revenue and profit when goods are delivered, creating an Accounts Receivable asset."
      }
    ],
    reward: { receivables: 15000, inventory: -6000, profit: 9000 },
    renovation: "Open patio"
  },

  // --- LEVEL 5: SETTLING THE SUPPLIER BILL (CLEARING LIABILITIES) ---
  {
    title: "Settling the Supplier Bill",
    level: 5,
    stage: 1,
    conceptTag: "Settling Liabilities (No Double Count)",
    story: "Day 30 arrives! The dairy distributor's ₹10,000 invoice from Day 3 is due today. We transfer ₹10,000 from our bank to settle the bill in full.",
    question: "How does paying this supplier invoice affect our balance sheet and profit?",
    options: [
      {
        label: "A",
        text: "Cash decreases (-₹10,000) and Accounts Payable decreases (-₹10,000). Net profit is NOT deducted again.",
        correct: true,
        feedback: "Masterclass! Paying an existing bill settles an already-recorded liability using cash. Deducting profit again would be a double-counting mistake!"
      },
      {
        label: "B",
        text: "Cash drops by ₹10,000 and profit is reduced by ₹10,000 again today.",
        feedback: "Double-counting trap! You already recorded the cost when using the supplies. This payment just clears an existing liability."
      },
      {
        label: "C",
        text: "Inventory drops by ₹10,000.",
        feedback: "The supplies were already placed on our shelves weeks ago. Paying the bill doesn't remove items from the kitchen."
      }
    ],
    reward: { cash: -10000, payables: -10000 },
    renovation: "Upgrade seating"
  },

  // --- LEVEL 6: COLLECTING THE RECEIVABLES ---
  {
    title: "Collecting the Receivables",
    level: 6,
    stage: 2,
    conceptTag: "Cash Conversion Cycle",
    story: "The tech company from Day 4 finally wires the ₹15,000 for their catering order into our bank account!",
    question: "How does collecting this outstanding receivable affect our accounts?",
    options: [
      {
        label: "A",
        text: "Cash rises (+₹15,000), Accounts Receivable falls (-₹15,000), and Profit is unchanged.",
        correct: true,
        feedback: "Exactly! Collecting an invoice converts a receivable into liquid cash. Profit was already recorded at the time of delivery, so it isn't counted again."
      },
      {
        label: "B",
        text: "Net profit increases by ₹15,000 because new money entered the bank.",
        feedback: "Profit measures economic value creation when the sale was completed. Collecting the cash is simply shifting one asset (receivables) into another (cash)."
      },
      {
        label: "C",
        text: "Accounts Payable increases by ₹15,000.",
        feedback: "Payables are debts you owe. This was an incoming payment from a client settling their debt to you."
      }
    ],
    reward: { cash: 15000, receivables: -15000 },
    renovation: "Paint the storefront"
  },

  // --- LEVEL 7: OPERATING OVERHEAD (OPEX) ---
  {
    title: "Operating Fixed Overhead",
    level: 7,
    stage: 2,
    conceptTag: "Operating Expenses (OpEx)",
    story: "Monthly café rent and electricity total ₹8,000. Unlike inventory, rent is an ongoing operational service that doesn't leave an asset on the shelves. We pay ₹8,000 cash to the landlord.",
    question: "How does paying this monthly operating expense appear on the books?",
    options: [
      {
        label: "A",
        text: "Cash decreases (-₹8,000) and Net Profit decreases (-₹8,000) as an operating expense.",
        correct: true,
        feedback: "Spot on! Operating expenses directly consume cash and reduce net profit because no resaleable asset is acquired."
      },
      {
        label: "B",
        text: "Inventory increases by ₹8,000 because the café was open.",
        feedback: "Rent is an operating expense, not physical stock you can resell."
      },
      {
        label: "C",
        text: "Accounts Payable increases by ₹8,000.",
        feedback: "Since we paid in cash today, no liability was left unpaid."
      }
    ],
    reward: { cash: -8000, profit: -8000 },
    renovation: "Install new machine"
  },

  // --- LEVEL 8: CAPITAL INVESTMENT & PAYBACK ---
  {
    title: "Equipment CapEx & Liquidity Buffer",
    level: 8,
    stage: 3,
    conceptTag: "CapEx vs Liquidity",
    story: "A commercial nitro-cold brew dispenser costs ₹12,000 in cash. It is projected to generate ₹4,000 in monthly high-margin profit.",
    question: "Before committing ₹12,000 cash, what is the most critical financial test?",
    options: [
      {
        label: "A",
        text: "Confirm our remaining cash buffer can still pay upcoming bills and calculate the payback period.",
        correct: true,
        feedback: "Wise move! A company can be profitable on paper but fail if a capital expenditure drains cash below what is needed for daily operations."
      },
      {
        label: "B",
        text: "Buy immediately as long as competitors don't have it.",
        feedback: "Equipment purchases must make economic sense and maintain safe operational liquidity."
      },
      {
        label: "C",
        text: "Never spend cash on equipment under any circumstances.",
        feedback: "Productive assets drive business growth. The discipline is pacing purchases with safe cash buffers."
      }
    ],
    reward: { cash: -12000, profit: 4000 },
    renovation: "Unlock second location"
  },

  // --- LEVEL 9: CONTRIBUTION MARGIN & BREAK-EVEN ---
  {
    title: "Unit Contribution & Break-Even",
    level: 9,
    stage: 3,
    conceptTag: "Break-Even Economics",
    story: "Fixed café rent and salaries are ₹30,000/month. We sell signature lattes for ₹200 with ₹80 in ingredient costs (a contribution margin of ₹120 per cup).",
    question: "How many cups must we sell each month just to break even on our fixed costs?",
    options: [
      {
        label: "A",
        text: "250 cups (₹30,000 fixed overhead ÷ ₹120 contribution margin per cup).",
        correct: true,
        feedback: "Exact math! Break-even volume = Fixed Costs ÷ Unit Contribution. After 250 cups cover the rent, every extra cup contributes ₹120 directly to net profit!"
      },
      {
        label: "B",
        text: "150 cups.",
        feedback: "150 cups × ₹120 = ₹18,000, leaving you ₹12,000 short of covering the ₹30,000 overhead."
      },
      {
        label: "C",
        text: "500 cups.",
        feedback: "500 cups produces ₹60,000 contribution, double your required break-even volume."
      }
    ],
    reward: { cash: 12000, profit: 12000 },
    renovation: "Add delivery counter"
  },

  // --- LEVEL 10: THE TURNAROUND AUDIT ---
  {
    title: "The Turnaround Audit",
    level: 10,
    stage: 4,
    conceptTag: "Working Capital Health",
    story: "Quarterly Audit: Sharma's Café is generating strong unit margins, converting receivables smoothly, and maintaining a healthy liquidity buffer.",
    question: "What core financial principle has successfully saved Sharma's Café from failure?",
    options: [
      {
        label: "A",
        text: "A sustainable business requires both profitable unit economics AND disciplined working capital liquidity.",
        correct: true,
        feedback: "You've earned your Master of Business insight! Revenue and profit measure value created, but cash flow and working capital keep the doors open. Sharma's Café is fully saved!"
      },
      {
        label: "B",
        text: "As long as sales grow, cash flow and debt take care of themselves.",
        feedback: "The classic trap! Uncontrolled growth without working capital discipline is the leading cause of sudden insolvency."
      },
      {
        label: "C",
        text: "Accounting is just numbers for tax filings, not managing a business.",
        feedback: "Financial statements are the operational cockpit of any business, from a café to a public conglomerate."
      }
    ],
    reward: { cash: 15000, payables: -5000, profit: 10000 },
    renovation: "Save the business"
  }
];

function formatINR(val: number): string {
  const isNeg = val < 0;
  const abs = Math.abs(Math.round(val));
  return `${isNeg ? "-" : ""}₹${abs.toLocaleString("en-IN")}`;
}

const DEFAULT_METRICS: BusinessMetrics = {
  cash: 40000,
  inventory: 10000,
  receivables: 0,
  payables: 0,
  profit: 0,
  stars: 0,
};

export default function Home() {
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

  // FX & Audio
  const [confettiActive, setConfettiActive] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  // Load saved progress on mount
  useEffect(() => {
    try {
      const savedMetrics = localStorage.getItem("cash_crumbs_metrics_v3");
      const savedCompleted = localStorage.getItem("cash_crumbs_completed_v3");
      const savedDecor = localStorage.getItem("cash_crumbs_decor_v3");
      const onboardingSeen = localStorage.getItem("cash_crumbs_onboarding_v3");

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

      // Show onboarding if never seen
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
      localStorage.setItem("cash_crumbs_metrics_v3", JSON.stringify(metrics));
      localStorage.setItem("cash_crumbs_completed_v3", JSON.stringify(completed));
      localStorage.setItem("cash_crumbs_decor_v3", JSON.stringify(decorChoices));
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
      localStorage.setItem("cash_crumbs_onboarding_v3", "true");
    } catch {
      // ignore
    }
    // Launch directly into Level 1
    openPuzzle(PUZZLES[0]);
  }

  function choose(option: Puzzle["options"][number]) {
    setSelected(option.label);
    setFeedback(option.feedback);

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

        // Automatically assign default decor choice so the visual change is made right away!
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
      localStorage.removeItem("cash_crumbs_metrics_v3");
      localStorage.removeItem("cash_crumbs_completed_v3");
      localStorage.removeItem("cash_crumbs_decor_v3");
      localStorage.removeItem("cash_crumbs_onboarding_v3");
    } catch {
      // ignore
    }
  }

  function toggleAudio() {
    const isNowMuted = sounds.toggleMute();
    setMuted(isNowMuted);
  }

  return (
    <main className="min-h-screen px-3 py-3 md:px-6 md:py-5 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Confetti celebration burst */}
      <ConfettiEffect active={confettiActive} onComplete={() => setConfettiActive(false)} />

      {/* TOP HEADER & POSITIONING */}
      <header className="mb-3 flex flex-wrap items-center justify-between gap-3 bg-amber-950/70 p-3 md:p-4 rounded-3xl border-2 border-amber-900/80 shadow-xl backdrop-blur-md">
        {/* Brand & Tagline */}
        <div className="flex items-center gap-3">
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
            <p className="text-[11px] md:text-xs text-amber-200/90 font-medium">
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
            className="btn-gs-blue px-3 py-1.5 rounded-xl font-heading font-bold text-xs flex items-center gap-1.5"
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
      <section className="mb-3">
        <CompanyBooksPanel
          metrics={metrics}
          recentDelta={recentDelta}
        />
      </section>

      {/* MAIN CAFÉ INTERACTIVE SCENE */}
      <section className="relative my-1">
        <CafeScene
          completed={completed}
          decorChoices={decorChoices}
          progress={progressPct}
          onOpenPuzzleByRenovation={openPuzzleByRenovationName}
        />
      </section>

      {/* BOTTOM ACTION DOCK (Gardenscapes Game Loop) */}
      <footer className="mt-3 flex items-center justify-between gap-3 bg-amber-950/70 p-3 rounded-3xl border-2 border-amber-900/80 shadow-xl backdrop-blur-md">
        {/* Bottom Left: Renovation Journal */}
        <button
          onClick={() => {
            sounds.playPop();
            setShowJournal(true);
          }}
          className="btn-gs-blue font-heading px-4 py-3 md:px-5 md:py-3.5 text-xs md:text-sm font-extrabold rounded-2xl flex items-center gap-2 shadow-lg group relative"
        >
          <span className="text-xl group-hover:scale-110 transition-transform">📖</span>
          <span>RENOVATION NOTEBOOK</span>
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
          className="btn-gs-green font-heading px-6 py-3 md:px-8 md:py-3.5 text-sm md:text-lg font-black uppercase tracking-wider rounded-2xl flex items-center gap-3 shadow-2xl group transition-transform hover:scale-103"
        >
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-bold text-emerald-100 tracking-widest opacity-90">
              DAY {nextPuzzle.level} • STAGE {nextPuzzle.stage}
            </span>
            <span className="text-white text-shadow font-black">
              {completed.length >= PUZZLES.length ? "SAVED! PLAY AGAIN" : "PLAY NEXT DAY"}
            </span>
          </div>
          <span className="text-2xl group-hover:scale-125 transition-transform">🧩</span>
        </button>
      </footer>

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
      <div className="wood-panel animate-modal-pop max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 md:p-7 text-amber-50 shadow-2xl relative border-4 border-amber-900">
        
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
                    {isAlreadyCompleted && (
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
          <div className="flex items-center justify-between border-t border-amber-900/80 pt-3">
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
