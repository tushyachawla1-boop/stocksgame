"use client";

import { useState, useEffect } from "react";
import CafeScene from "./components/CafeScene";
import MrSharmaAvatar, { Expression } from "./components/MrSharmaAvatar";
import DecorSelectorModal, { DecorChoice } from "./components/DecorSelectorModal";
import TaskJournalModal from "./components/TaskJournalModal";
import ConfettiEffect from "./components/ConfettiEffect";
import { sounds } from "./components/SoundManager";

type Metrics = {
  cash: number;
  inventory: number;
  debt: number;
  profit: number;
  stars: number;
};

type Puzzle = {
  title: string;
  level: number;
  story: string;
  question: string;
  options: { label: string; text: string; correct?: boolean; feedback: string }[];
  reward: { cash?: number; debt?: number; inventory?: number; profit?: number };
  renovation: string;
};

const puzzles: Puzzle[] = [
  {
    title: "The Missing Cash",
    level: 1,
    story: "We sold ₹50,000 worth of coffee today on paper, but the bank account barely moved. A lot of customers paid us on credit.",
    question: "What is the healthiest first move for our working capital?",
    options: [
      { label: "A", text: "Offer a small discount for customers who pay upfront.", correct: true, feedback: "Exactly. Faster collections turn sales sitting in receivables into usable cash without adding debt." },
      { label: "B", text: "Take a high-interest short-term loan immediately.", feedback: "That gives us cash, but adds interest and another liability. Fixing collections is cheaper first." },
      { label: "C", text: "Stop paying suppliers until customers pay.", feedback: "Delaying suppliers can damage trust and may create late fees. It doesn't solve the underlying collection problem." }
    ],
    reward: { cash: 8000, debt: 0 },
    renovation: "Repair tables"
  },
  {
    title: "What's Ours?",
    level: 2,
    story: "Mr. Sharma has found five items in the books. He wants to know which ones are resources the café owns or controls.",
    question: "Which group contains only assets?",
    options: [
      { label: "A", text: "Cash, coffee machine, inventory.", correct: true, feedback: "Correct. These are resources controlled by the café that can provide future economic value." },
      { label: "B", text: "Bank loan, supplier bill, cash.", feedback: "Loans and supplier bills are liabilities. Cash is an asset, but the group is mixed." },
      { label: "C", text: "Rent expense, wages, bank loan.", feedback: "Expenses are costs, and a bank loan is a liability. None of these form an all-asset group." }
    ],
    reward: { cash: 3000 },
    renovation: "Repair espresso machine"
  },
  {
    title: "Profit Isn't Cash",
    level: 3,
    story: "The café shows a ₹20,000 profit this month, yet cash fell. Customers bought on credit and we also paid for new equipment.",
    question: "Which statement explains this?",
    options: [
      { label: "A", text: "Profit and cash are always the same.", feedback: "They aren't. Accounting profit can include credit sales and non-cash items." },
      { label: "B", text: "Profit can rise while cash falls because timing and investing payments differ.", correct: true, feedback: "Yes. Profit measures performance under accounting rules; cash measures money actually received and paid." },
      { label: "C", text: "The profit number must be fake.", feedback: "Not necessarily. The income statement and cash flow statement answer different questions." }
    ],
    reward: { cash: 6000, profit: 5000 },
    renovation: "Restock counter"
  },
  {
    title: "Inventory Trap",
    level: 4,
    story: "Our shelves look full, but ₹25,000 is tied up in slow-moving ingredients. Cash is getting tighter every week.",
    question: "What should we do first?",
    options: [
      { label: "A", text: "Buy even more inventory because bulk buying feels cheaper.", feedback: "A lower unit cost isn't useful if the stock doesn't sell. It can trap scarce cash." },
      { label: "B", text: "Measure turnover and reduce slow-moving stock.", correct: true, feedback: "Right. Inventory should support sales without unnecessarily tying up working capital." },
      { label: "C", text: "Borrow money to keep the shelves full.", feedback: "Debt would fund an existing cash problem rather than fixing the inventory cycle." }
    ],
    reward: { cash: 7000, inventory: -4000 },
    renovation: "Open patio"
  },
  {
    title: "Customers Who Don't Pay",
    level: 5,
    story: "A regular customer owes us ₹18,000. The sale happened last month, but the money hasn't arrived.",
    question: "What account is most directly affected?",
    options: [
      { label: "A", text: "Accounts receivable.", correct: true, feedback: "Correct. A credit sale creates a receivable until the customer pays." },
      { label: "B", text: "Accounts payable.", feedback: "Payables are amounts the café owes suppliers and other creditors." },
      { label: "C", text: "Owner's equity only.", feedback: "The immediate balance-sheet item is the receivable; equity is affected through profit, but that's not the direct account here." }
    ],
    reward: { cash: 5000 },
    renovation: "Upgrade seating"
  },
  {
    title: "Supplier Pressure",
    level: 6,
    story: "Our coffee supplier gives us 30 days to pay. The bill is now due, and we need to protect cash without damaging the relationship.",
    question: "Which response is most financially responsible?",
    options: [
      { label: "A", text: "Ignore the supplier and hope they forget.", feedback: "Ignoring a payable can damage the relationship and may lead to penalties or supply disruption." },
      { label: "B", text: "Discuss a realistic payment schedule while improving collections.", correct: true, feedback: "Good. It manages the payable transparently while addressing the cash-flow root cause." },
      { label: "C", text: "Take the most expensive loan available.", feedback: "High-cost debt can make a short-term cash issue more expensive over time." }
    ],
    reward: { cash: 4000, debt: -3000 },
    renovation: "Paint the storefront"
  },
  {
    title: "The New Machine",
    level: 7,
    story: "A new espresso machine costs ₹30,000. It could increase capacity, but our cash buffer is already thin.",
    question: "What should we evaluate before buying it?",
    options: [
      { label: "A", text: "Only whether the machine looks better.", feedback: "Appearance doesn't tell us whether the investment creates enough economic value." },
      { label: "B", text: "Expected incremental cash flows, payback and our liquidity buffer.", correct: true, feedback: "Exactly. A capital purchase should be judged against expected benefits and the business's ability to absorb the cash outflow." },
      { label: "C", text: "Whether a competitor bought one.", feedback: "A competitor's purchase doesn't establish that the investment works for our own economics." }
    ],
    reward: { cash: -10000, profit: 12000 },
    renovation: "Install new machine"
  },
  {
    title: "Should We Borrow?",
    level: 8,
    story: "The café has a chance to open a second location. A lender offers ₹1 lakh, but the interest burden is significant.",
    question: "What should determine the decision?",
    options: [
      { label: "A", text: "Whether the projected return can comfortably cover financing costs and risk.", correct: true, feedback: "Right. Debt can accelerate growth, but only when expected economics and cash flows support the obligation." },
      { label: "B", text: "Take the maximum amount because more cash is always better.", feedback: "Borrowed cash isn't free cash. It creates repayment and interest obligations." },
      { label: "C", text: "Never borrow under any circumstances.", feedback: "Debt isn't automatically bad. The relevant question is whether the financing is sustainable for the business." }
    ],
    reward: { debt: 15000, cash: 12000, profit: 8000 },
    renovation: "Unlock second location"
  },
  {
    title: "Break-Even",
    level: 9,
    story: "Our fixed monthly costs are ₹60,000. Each coffee contributes ₹100 after variable costs.",
    question: "How many coffees do we need to sell to break even?",
    options: [
      { label: "A", text: "300 coffees", feedback: "Not enough. At ₹100 contribution each, 300 coffees cover only ₹30,000." },
      { label: "B", text: "600 coffees", correct: true, feedback: "Correct. Break-even volume = fixed costs ÷ contribution per unit = ₹60,000 ÷ ₹100." },
      { label: "C", text: "1,000 coffees", feedback: "That would exceed break-even. It isn't the break-even point." }
    ],
    reward: { cash: 10000, profit: 10000 },
    renovation: "Add delivery counter"
  },
  {
    title: "Save the Business",
    level: 10,
    story: "Final audit: sales are growing, but cash is falling, inventory is high, and debt repayments are approaching.",
    question: "What diagnosis should guide our next move?",
    options: [
      { label: "A", text: "Growth is enough; keep spending aggressively.", feedback: "Growth without liquidity can create serious pressure. The balance sheet and cash cycle matter." },
      { label: "B", text: "Protect liquidity first, accelerate collections, control inventory and match expansion to cash generation.", correct: true, feedback: "You found the core lesson: a healthy business needs profitable operations AND enough liquidity to keep its promises." },
      { label: "C", text: "Borrow more before looking at the numbers.", feedback: "More debt can postpone a problem while increasing future obligations. Diagnose first." }
    ],
    reward: { cash: 25000, debt: -10000, profit: 15000 },
    renovation: "Save the business"
  }
];

function money(value: number) {
  return `₹${Math.round(value).toLocaleString("en-IN")}`;
}

export default function Home() {
  const [metrics, setMetrics] = useState<Metrics>({
    cash: 57000, inventory: 15000, debt: 60000, profit: 117000, stars: 10
  });

  const [completed, setCompleted] = useState<string[]>([
    "Repair tables", "Repair espresso machine", "Restock counter", "Open patio"
  ]);

  const [decorChoices, setDecorChoices] = useState<Record<string, DecorChoice>>({});
  const [current, setCurrent] = useState<Puzzle | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [showDecorSelector, setShowDecorSelector] = useState<string | null>(null);
  const [showJournal, setShowJournal] = useState<boolean>(false);
  const [confettiActive, setConfettiActive] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);

  // Load saved progress from localStorage on mount
  useEffect(() => {
    try {
      const savedMetrics = localStorage.getItem("cash_crumbs_metrics");
      const savedCompleted = localStorage.getItem("cash_crumbs_completed");
      const savedDecor = localStorage.getItem("cash_crumbs_decor");
      if (savedMetrics) setMetrics(JSON.parse(savedMetrics));
      if (savedCompleted) setCompleted(JSON.parse(savedCompleted));
      if (savedDecor) setDecorChoices(JSON.parse(savedDecor));
      setMuted(sounds.isMuted());
    } catch {
      // fallback to default state if localStorage disabled
    }
  }, []);

  // Save state updates
  useEffect(() => {
    try {
      localStorage.setItem("cash_crumbs_metrics", JSON.stringify(metrics));
      localStorage.setItem("cash_crumbs_completed", JSON.stringify(completed));
      localStorage.setItem("cash_crumbs_decor", JSON.stringify(decorChoices));
    } catch {
      // ignore
    }
  }, [metrics, completed, decorChoices]);

  const nextPuzzle = puzzles.find((p) => !completed.includes(p.renovation)) ?? puzzles[9];
  const progress = Math.min(100, Math.round((completed.length / 10) * 100));

  function openPuzzle(puzzle = nextPuzzle) {
    sounds.playPop();
    setCurrent(puzzle);
    setFeedback(null);
    setSelected(null);
  }

  function openPuzzleByRenovationName(name: string) {
    const puzzle = puzzles.find((p) => p.renovation === name);
    if (puzzle) {
      openPuzzle(puzzle);
    }
  }

  function choose(option: Puzzle["options"][number]) {
    setSelected(option.label);
    setFeedback(option.feedback);

    if (option.correct && current) {
      sounds.playStarChime();
      sounds.playCoinSound();

      setMetrics((m) => ({
        cash: Math.max(0, m.cash + (current.reward.cash ?? 0)),
        inventory: Math.max(0, m.inventory + (current.reward.inventory ?? 0)),
        debt: Math.max(0, m.debt + (current.reward.debt ?? 0)),
        profit: m.profit + (current.reward.profit ?? 0),
        stars: m.stars + 1,
      }));

      const isFirstTime = !completed.includes(current.renovation);
      if (isFirstTime) {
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

  function reset() {
    sounds.playPop();
    setMetrics({ cash: 57000, inventory: 15000, debt: 60000, profit: 117000, stars: 10 });
    setCompleted(["Repair tables", "Repair espresso machine", "Restock counter", "Open patio"]);
    setDecorChoices({});
    setCurrent(null);
    setFeedback(null);
    setSelected(null);
    setShowDecorSelector(null);
    setShowJournal(false);
    try {
      localStorage.removeItem("cash_crumbs_metrics");
      localStorage.removeItem("cash_crumbs_completed");
      localStorage.removeItem("cash_crumbs_decor");
    } catch {
      // ignore
    }
  }

  function toggleAudio() {
    const isNowMuted = sounds.toggleMute();
    setMuted(isNowMuted);
  }

  return (
    <main className="min-h-screen px-3 py-4 md:px-8 md:py-6 max-w-7xl mx-auto flex flex-col justify-between">
      {/* Confetti celebration burst */}
      <ConfettiEffect active={confettiActive} onComplete={() => setConfettiActive(false)} />

      {/* TOP GARDENSCAPES HUD HEADER */}
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        {/* Game Logo */}
        <div className="flex items-center gap-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-3 border-amber-500 bg-amber-400 text-2xl shadow-lg animate-float">
            ☕
          </div>
          <div>
            <h1 className="font-heading text-xl md:text-2xl font-black text-amber-100 tracking-tight drop-shadow-md">
              CASH <span className="text-amber-400">&amp;</span> CRUMBS
            </h1>
            <p className="text-[11px] font-bold text-amber-300/80 uppercase tracking-widest">
              Sharma&apos;s Café Adventure
            </p>
          </div>
        </div>

        {/* Top Resource Pills Bar */}
        <div className="flex flex-wrap items-center gap-2 text-xs md:text-sm font-bold">
          
          {/* Insight Stars Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950 font-heading">
            <span className="text-lg animate-star-burst">⭐</span>
            <span>Stars: <strong className="text-amber-700">{metrics.stars}</strong></span>
          </div>

          {/* Cash Balance Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950">
            <span className="text-base">🪙</span>
            <span>Cash: <strong className="text-emerald-700">{money(metrics.cash)}</strong></span>
          </div>

          {/* Inventory Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950 hidden sm:flex">
            <span className="text-base">📦</span>
            <span>Inv: <strong className="text-amber-800">{money(metrics.inventory)}</strong></span>
          </div>

          {/* Debt Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950 hidden md:flex">
            <span className="text-base">💳</span>
            <span>Debt: <strong className={metrics.debt > 70000 ? "text-red-700" : "text-amber-800"}>{money(metrics.debt)}</strong></span>
          </div>

          {/* Profit Pill */}
          <div className="hud-pill flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-amber-950 hidden lg:flex">
            <span className="text-base">📈</span>
            <span>Profit: <strong className="text-blue-700">{money(metrics.profit)}</strong></span>
          </div>

          {/* Level Badge */}
          <div className="rounded-full border-2 border-amber-500 bg-amber-400 px-3.5 py-1.5 font-heading font-black text-amber-950 shadow">
            Day {Math.min(10, Math.max(1, metrics.stars))}/10
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleAudio}
            title={muted ? "Unmute Audio" : "Mute Audio"}
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-amber-700 bg-amber-950 text-amber-200 hover:bg-amber-900"
          >
            {muted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      {/* MAIN CAFÉ INTERACTIVE SCENE & DASHBOARD */}
      <section className="relative my-2">
        <CafeScene
          completed={completed}
          decorChoices={decorChoices}
          progress={progress}
          onOpenPuzzleByRenovation={openPuzzleByRenovationName}
        />
      </section>

      {/* BOTTOM ACTION DOCK (Gardenscapes Style) */}
      <footer className="mt-4 flex items-center justify-between gap-4">
        
        {/* Bottom Left: Renovation Notebook Journal Button */}
        <button
          onClick={() => {
            sounds.playPop();
            setShowJournal(true);
          }}
          className="btn-gs-blue font-heading px-4 py-3 md:px-6 md:py-3.5 text-sm md:text-base font-extrabold rounded-2xl flex items-center gap-2.5 shadow-lg group relative"
        >
          <span className="text-2xl group-hover:scale-110 transition-transform">📖</span>
          <span>RENOVATION JOURNAL</span>
          {10 - completed.length > 0 && (
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500 font-black text-white text-xs border-2 border-white animate-pulse">
              {10 - completed.length}
            </span>
          )}
        </button>

        {/* Center: Reset Demo Link */}
        <button
          onClick={reset}
          className="text-xs font-bold text-amber-200/60 hover:text-amber-100 underline underline-offset-4 hidden sm:block"
        >
          Reset Demo
        </button>

        {/* Bottom Right: Signature Gardenscapes Big Play Button */}
        <button
          onClick={() => openPuzzle()}
          className="btn-gs-green font-heading px-6 py-3.5 md:px-9 md:py-4 text-base md:text-xl font-black uppercase tracking-wider rounded-2xl flex items-center gap-3 shadow-2xl relative overflow-hidden group"
        >
          <div className="flex flex-col items-start leading-none">
            <span className="text-[10px] font-bold text-emerald-100 tracking-widest opacity-90">
              LEVEL {nextPuzzle.level}
            </span>
            <span className="text-white text-shadow font-black">
              {completed.length >= 10 ? "SAVED! PLAY AGAIN" : "PLAY PUZZLE"}
            </span>
          </div>
          <span className="text-2xl md:text-3xl group-hover:scale-125 transition-transform">🧩</span>
        </button>
      </footer>

      {/* MODALS */}

      {/* 1. Puzzle Dilemma Challenge Modal */}
      {current && (
        <PuzzleModal
          puzzle={current}
          feedback={feedback}
          selected={selected}
          onChoose={choose}
          onClose={() => setCurrent(null)}
          onContinue={handleContinueFromPuzzle}
        />
      )}

      {/* 2. Decor Selector Reward Modal */}
      {showDecorSelector && (
        <DecorSelectorModal
          renovationName={showDecorSelector}
          onSelectDecor={handleSelectDecor}
        />
      )}

      {/* 3. Task Journal Notebook Modal */}
      {showJournal && (
        <TaskJournalModal
          completed={completed}
          decorChoices={decorChoices}
          puzzles={puzzles}
          stars={metrics.stars}
          onClose={() => setShowJournal(false)}
          onStartPuzzle={(puzzle) => {
            setShowJournal(false);
            openPuzzle(puzzles.find((p) => p.renovation === puzzle.renovation));
          }}
        />
      )}

    </main>
  );
}

function PuzzleModal({
  puzzle,
  feedback,
  selected,
  onChoose,
  onClose,
  onContinue,
}: {
  puzzle: Puzzle;
  feedback: string | null;
  selected: string | null;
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="wood-panel animate-modal-pop max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-5 md:p-8 text-amber-50 shadow-2xl relative border-4 border-amber-900">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b-2 border-amber-900/80 pb-4 mb-4">
          <div>
            <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-amber-500/50 bg-amber-950 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-300">
              <span>Level {puzzle.level}</span>
              <span>•</span>
              <span>Financial Dilemma</span>
            </div>
            <h2 className="font-heading text-2xl md:text-3xl font-black text-amber-100 tracking-tight">
              {puzzle.title}
            </h2>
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

        <div className="space-y-5">
          {/* Mr. Sharma Story Speech Bubble */}
          <MrSharmaAvatar
            expression={sharmaExpression}
            size={85}
            speechBubble={puzzle.story}
            subtitle="Café Owner"
          />

          {/* Question Box */}
          <div className="rounded-2xl border-2 border-amber-800 bg-amber-950/70 p-4">
            <div className="font-heading text-base md:text-lg font-extrabold text-amber-100 mb-3">
              ❓ {puzzle.question}
            </div>

            {/* Options */}
            <div className="space-y-3">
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
                    className={`group w-full rounded-2xl border-3 p-4 text-left font-semibold transition-all flex items-center gap-3.5 ${buttonClass}`}
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-900 border border-amber-600 font-heading font-black text-amber-100 text-sm shadow">
                      {option.label}
                    </span>
                    <span className="text-sm md:text-base leading-snug">
                      {option.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Feedback & Insight Banner */}
          {feedback && (
            <div
              className={`rounded-2xl border-3 p-4 animate-modal-pop ${
                success
                  ? "border-emerald-600 bg-emerald-950/90 text-emerald-100"
                  : "border-red-700 bg-red-950/90 text-red-100"
              }`}
            >
              <div className="font-heading font-extrabold text-base md:text-lg mb-1 flex items-center gap-2">
                <span>{success ? "⭐ INSIGHT EARNED!" : "🤔 MR. SHARMA ADVISES:"}</span>
              </div>
              <p className="text-sm leading-relaxed">{feedback}</p>

              {success && (
                <div className="mt-3 font-heading font-black text-xs uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <span>+1 INSIGHT STAR</span>
                  <span>•</span>
                  <span>{puzzle.renovation} READY TO DECORATE!</span>
                </div>
              )}
            </div>
          )}

          {/* Footer Controls */}
          <div className="flex items-center justify-between border-t border-amber-900/80 pt-4">
            <span className="text-xs text-amber-300/70 font-semibold">
              3-minute financial puzzle • Make the right choice for Sharma&apos;s Café
            </span>

            {feedback && success ? (
              <button
                onClick={onContinue}
                className="btn-gs-green font-heading px-6 py-3 text-base font-extrabold uppercase tracking-wider rounded-xl flex items-center gap-2 shadow-lg"
              >
                <span>CHOOSE DECORATION</span>
                <span>✨</span>
              </button>
            ) : (
              <button
                onClick={onClose}
                className="btn-gs-blue font-heading px-5 py-2.5 text-sm font-bold rounded-xl"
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
