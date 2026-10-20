"use client";

import { useState, useEffect } from "react";
import CafeScene from "./components/CafeScene";
import MrSharmaAvatar, { Expression } from "./components/MrSharmaAvatar";
import DecorSelectorModal, { DecorChoice } from "./components/DecorSelectorModal";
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
  // --- STAGE 1: RUN THE BUSINESS (Puzzles 1 - 3) ---
  {
    title: "Supplier Invoice on Credit",
    level: 1,
    stage: 1,
    conceptTag: "Inventory & Payables",
    story: "Our coffee bean distributor delivered ₹12,000 worth of premium beans and fresh milk. The invoice terms state: 'Net 30 days.' We paid zero cash at delivery.",
    question: "How does receiving this inventory on supplier credit affect our books today?",
    options: [
      {
        label: "A",
        text: "Inventory rises (+₹12,000), Accounts Payable rises (+₹12,000), and Cash remains unchanged.",
        correct: true,
        feedback: "Spot on! We gained ₹12,000 in physical stock (Inventory asset), but because we pay in 30 days, we recorded a ₹12,000 obligation to our supplier (Accounts Payable liability). Not a single rupee of cash left the bank!"
      },
      {
        label: "B",
        text: "Cash drops by ₹12,000 immediately because we purchased ingredients.",
        feedback: "Not yet! Because the supplier extended credit terms, no cash leaves our account today. This shows why cash flow timing differs from buying stock."
      },
      {
        label: "C",
        text: "Net profit decreases immediately by ₹12,000 as an expense.",
        feedback: "Careful! Buying inventory adds an asset; it only becomes an expense (Cost of Goods Sold) when the coffee is brewed and sold to customers."
      }
    ],
    reward: { inventory: 12000, payables: 12000 },
    renovation: "Repair tables"
  },
  {
    title: "The Corporate Credit Sale",
    level: 2,
    stage: 1,
    conceptTag: "Revenue vs. Cash",
    story: "A tech company ordered ₹15,000 of artisanal coffees and pastries for a team hackathon. The ingredients cost us ₹9,000 from inventory. Their accountant will wire payment next month.",
    question: "How should this sale on credit be recorded on our financial books today?",
    options: [
      {
        label: "A",
        text: "Accounts Receivable rises (+₹15,000), Inventory drops (-₹9,000), Net Profit rises (+₹6,000), and Cash is unchanged.",
        correct: true,
        feedback: "Brilliant! Under accrual accounting, you delivered the order: ₹15,000 revenue minus ₹9,000 ingredient cost yields ₹6,000 net profit. But cash sits in Accounts Receivable until they wire the funds!"
      },
      {
        label: "B",
        text: "Cash in bank rises by ₹15,000 because we completed a profitable sale.",
        feedback: "Common trap! A confirmed credit sale is not liquid cash in your bank. You cannot spend customer promises to pay rent or payroll today."
      },
      {
        label: "C",
        text: "We cannot record any profit until the customer transfers cash next month.",
        feedback: "Accounting rules recognize revenue and profit when earned/delivered. We recognize ₹6,000 profit now along with Accounts Receivable."
      }
    ],
    reward: { receivables: 15000, inventory: -9000, profit: 6000 },
    renovation: "Repair espresso machine"
  },
  {
    title: "Settling the Supplier Bill",
    level: 3,
    stage: 1,
    conceptTag: "Settling Liabilities",
    story: "Day 30 has arrived! The supplier's ₹12,000 invoice from Level 1 is due today. We transfer ₹12,000 from our bank account to settle the bill in full.",
    question: "How does paying this supplier invoice affect our balance sheet and profit?",
    options: [
      {
        label: "A",
        text: "Cash decreases (-₹12,000) and Accounts Payable decreases (-₹12,000). Net profit is NOT deducted again.",
        correct: true,
        feedback: "Masterclass! Paying an existing bill settles a liability using liquid cash. Deducting profit again would double-count the cost, since the inventory was already recorded when received!"
      },
      {
        label: "B",
        text: "Cash decreases (-₹12,000) and Net Profit decreases (-₹12,000) as a new expense today.",
        feedback: "Double-counting hazard! If you deducted profit now and also when buying/using the inventory, you'd record the expense twice. Paying a payable simply clears an obligation."
      },
      {
        label: "C",
        text: "Inventory decreases (-₹12,000) because we transferred cash.",
        feedback: "The coffee beans were already stocked on our shelves 30 days ago. Paying the invoice doesn't make beans vanish from our kitchen."
      }
    ],
    reward: { cash: -12000, payables: -12000 },
    renovation: "Restock counter"
  },

  // --- STAGE 2: UNDERSTAND THE NUMBERS (Puzzles 4 - 6) ---
  {
    title: "Collecting Old Invoices",
    level: 4,
    stage: 2,
    conceptTag: "Cash Conversion Cycle",
    story: "The tech startup from Level 2 finally wires the ₹15,000 for their catering order into our bank account!",
    question: "How does collecting this outstanding receivable affect our accounts?",
    options: [
      {
        label: "A",
        text: "Cash rises (+₹15,000), Accounts Receivable falls (-₹15,000), and Profit is unchanged.",
        correct: true,
        feedback: "Exactly! Collecting an invoice converts a receivable into actual liquid cash. Profit was already booked when you made the sale, so it isn't recorded again."
      },
      {
        label: "B",
        text: "Net profit increases by ₹15,000 because new money entered the bank.",
        feedback: "Profit measures economic value creation when the sale was completed. Collecting the cash is simply shifting one asset (receivables) into another (cash)."
      },
      {
        label: "C",
        text: "Accounts Payable increases by ₹15,000.",
        feedback: "Payables are debts you owe suppliers. This was an incoming payment from a client who owed you."
      }
    ],
    reward: { cash: 15000, receivables: -15000 },
    renovation: "Open patio"
  },
  {
    title: "Clearing Slow-Moving Stock",
    level: 5,
    stage: 2,
    conceptTag: "Inventory Turnover",
    story: "We have ₹6,000 of seasonal syrups expiring soon. We run a 'Weekend Flash Sale' and sell them all for ₹8,000 in immediate cash.",
    question: "What is the net impact on our company books from clearing this inventory?",
    options: [
      {
        label: "A",
        text: "Cash rises (+₹8,000), Inventory drops (-₹6,000), and Net Profit gains (+₹2,000).",
        correct: true,
        feedback: "Outstanding! You freed up ₹6,000 trapped in perishable stock, generated ₹8,000 in fresh cash, and banked ₹2,000 net profit."
      },
      {
        label: "B",
        text: "Cash rises by ₹8,000, but inventory remains unchanged.",
        feedback: "When customers take the syrups home, that inventory leaves your shelves and must be deducted from your books."
      },
      {
        label: "C",
        text: "This causes a ₹2,000 net loss because we discounted prices.",
        feedback: "You sold for ₹8,000 merchandise that cost you ₹6,000. That is a positive ₹2,000 gain!"
      }
    ],
    reward: { cash: 8000, inventory: -6000, profit: 2000 },
    renovation: "Upgrade seating"
  },
  {
    title: "Operating Fixed Overhead",
    level: 6,
    stage: 2,
    conceptTag: "Operating Expenses (OpEx)",
    story: "Monthly café rent and electricity bill total ₹8,000. We write a cheque to pay the landlord today.",
    question: "How does paying this monthly operating expense in cash appear on the books?",
    options: [
      {
        label: "A",
        text: "Cash decreases (-₹8,000) and Net Profit decreases (-₹8,000) as an operating expense.",
        correct: true,
        feedback: "Correct! Operating expenses directly consume cash and reduce net profit because no resaleable asset is acquired."
      },
      {
        label: "B",
        text: "Inventory increases by ₹8,000 because the café stayed open.",
        feedback: "Rent and electricity are operational services, not physical goods you can resell. They are expenses, not inventory."
      },
      {
        label: "C",
        text: "Accounts Payable increases by ₹8,000.",
        feedback: "Because we paid cash today, no liability was left unpaid."
      }
    ],
    reward: { cash: -8000, profit: -8000 },
    renovation: "Paint the storefront"
  },

  // --- STAGE 3: EVALUATE A COMPANY (Puzzles 7 - 9) ---
  {
    title: "Equipment & Liquidity Buffer",
    level: 7,
    stage: 3,
    conceptTag: "CapEx vs Liquidity",
    story: "A commercial nitro-tap machine costs ₹15,000 in cash. It is projected to yield ₹5,000 extra profit monthly.",
    question: "Before committing the ₹15,000 cash, what is the most critical financial checkpoint?",
    options: [
      {
        label: "A",
        text: "Confirm our remaining cash buffer can cover upcoming bills and calculate the payback period.",
        correct: true,
        feedback: "Wise move! A business can be profitable on paper but fail if a capital expenditure drains cash below what is needed for payroll and payables."
      },
      {
        label: "B",
        text: "Buy immediately as long as competitors don't have this model.",
        feedback: "Equipment purchases must make economic sense and maintain safe operational liquidity."
      },
      {
        label: "C",
        text: "Never invest in machinery under any condition.",
        feedback: "Productive capital assets drive long-term business growth. The discipline is pacing purchases with cash buffers."
      }
    ],
    reward: { cash: -15000, profit: 5000 },
    renovation: "Install new machine"
  },
  {
    title: "Financing Growth with Debt",
    level: 8,
    stage: 3,
    conceptTag: "Solvency & Leverage",
    story: "To open a second café counter, a bank approves a ₹20,000 equipment credit line, depositing the cash into our account today.",
    question: "How does receiving this loan affect our balance sheet today?",
    options: [
      {
        label: "A",
        text: "Cash rises (+₹20,000) and Accounts Payable/Debt rises (+₹20,000). Profit is unaffected.",
        correct: true,
        feedback: "Precise accounting! Borrowed cash gives liquidity, but creates an equal repayment liability. Debt is not revenue—it does not create profit!"
      },
      {
        label: "B",
        text: "Net Profit rises (+₹20,000) because money arrived in our bank account.",
        feedback: "Crucial rule: Borrowed money must be repaid with interest. Mistaking borrowed capital for profit is a fatal financial blunder."
      },
      {
        label: "C",
        text: "Cash is unchanged until we buy equipment.",
        feedback: "The loan proceeds are in your account right now, expanding both your cash asset and your liabilities."
      }
    ],
    reward: { cash: 20000, payables: 20000 },
    renovation: "Unlock second location"
  },
  {
    title: "Unit Contribution & Break-Even",
    level: 9,
    stage: 3,
    conceptTag: "Break-Even Economics",
    story: "Fixed monthly café overhead is ₹30,000. Each artisanal latte sells for ₹200 with ₹80 in ingredient costs (giving a ₹120 contribution margin).",
    question: "How many lattes must we sell each month to break even on our fixed costs?",
    options: [
      {
        label: "A",
        text: "250 cups (₹30,000 fixed costs ÷ ₹120 contribution margin per cup).",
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
        feedback: "500 cups produces ₹60,000 in contribution—twice your required break-even volume."
      }
    ],
    reward: { cash: 12000, profit: 12000 },
    renovation: "Add delivery counter"
  },

  // --- STAGE 4 & CAPSTONE: SAVE THE BUSINESS (Puzzle 10) ---
  {
    title: "The Turnaround Audit",
    level: 10,
    stage: 4,
    conceptTag: "Working Capital Health",
    story: "Quarterly Audit: Sharma's Café is generating positive unit margins, converting receivables smoothly, and servicing liabilities comfortably.",
    question: "What core financial principle has successfully turned Sharma's Café around?",
    options: [
      {
        label: "A",
        text: "Sustainable businesses require both profitable unit economics AND disciplined working capital liquidity.",
        correct: true,
        feedback: "You've earned your Master of Business insight! Revenue and profit measure value created, but cash flow and working capital keep the doors open. Sharma's Café is fully saved!"
      },
      {
        label: "B",
        text: "As long as top-line sales grow, cash flow and debt management take care of themselves.",
        feedback: "The classic trap! Uncontrolled growth without working capital discipline is the leading cause of sudden insolvency."
      },
      {
        label: "C",
        text: "Accounting is just numbers for tax filings, not managing a business.",
        feedback: "Financial statements are the operational dashboard of any business, from a corner coffee shop to a public multinational."
      }
    ],
    reward: { cash: 15000, payables: -10000, profit: 10000 },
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
  inventory: 18000,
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
      const savedMetrics = localStorage.getItem("cash_crumbs_metrics_v2");
      const savedCompleted = localStorage.getItem("cash_crumbs_completed_v2");
      const savedDecor = localStorage.getItem("cash_crumbs_decor_v2");
      const onboardingSeen = localStorage.getItem("cash_crumbs_onboarding_v2");

      if (savedMetrics) {
        const parsed = JSON.parse(savedMetrics);
        setMetrics({
          cash: typeof parsed.cash === "number" ? parsed.cash : DEFAULT_METRICS.cash,
          inventory: typeof parsed.inventory === "number" ? parsed.inventory : DEFAULT_METRICS.inventory,
          receivables: typeof parsed.receivables === "number" ? parsed.receivables : DEFAULT_METRICS.receivables,
          payables: typeof parsed.payables === "number" ? parsed.payables : (typeof parsed.debt === "number" ? parsed.debt : DEFAULT_METRICS.payables),
          profit: typeof parsed.profit === "number" ? parsed.profit : DEFAULT_METRICS.profit,
          stars: typeof parsed.stars === "number" ? parsed.stars : DEFAULT_METRICS.stars,
        });
      }
      if (savedCompleted) setCompleted(JSON.parse(savedCompleted));
      if (savedDecor) setDecorChoices(JSON.parse(savedDecor));
      setMuted(sounds.isMuted());

      // Show onboarding if never seen or brand new player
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
      localStorage.setItem("cash_crumbs_metrics_v2", JSON.stringify(metrics));
      localStorage.setItem("cash_crumbs_completed_v2", JSON.stringify(completed));
      localStorage.setItem("cash_crumbs_decor_v2", JSON.stringify(decorChoices));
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
      localStorage.setItem("cash_crumbs_onboarding_v2", "true");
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
      localStorage.removeItem("cash_crumbs_metrics_v2");
      localStorage.removeItem("cash_crumbs_completed_v2");
      localStorage.removeItem("cash_crumbs_decor_v2");
      localStorage.removeItem("cash_crumbs_onboarding_v2");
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
              LEVEL {nextPuzzle.level} • STAGE {nextPuzzle.stage}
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
                <div className="mt-3 pt-3 border-t border-emerald-800/80 flex flex-wrap items-center justify-between gap-2 text-xs font-heading font-black uppercase tracking-wider text-emerald-300">
                  <div className="flex items-center gap-1.5">
                    <span>+1 INSIGHT STAR</span>
                    <span>•</span>
                    <span>{puzzle.renovation} READY TO DECORATE!</span>
                  </div>
                  {isAlreadyCompleted && (
                    <span className="text-[10px] text-amber-300 font-bold lowercase italic">
                      (Completed previously)
                    </span>
                  )}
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
                <span>CHOOSE DECORATION</span>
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
