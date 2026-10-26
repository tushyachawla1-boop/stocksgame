"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { sounds } from "./SoundManager";

interface DaadiDialogueProps {
  onEnterGame: () => void;
}

const DIALOGUE_STEPS = [
  {
    step: 1,
    title: "A Warm Welcome",
    hindiPill: "चाय पियोगे?",
    speech:
      "Arre beta, welcome! Come, sit down. Chai piyoge? Take a breath. This isn't a bank branch, and I am certainly not going to test your algebra.",
    subtext: "Pull up a chair at Daadi's table. Every great money conversation starts with a hot cup of tea.",
    expressionBadge: "☕ Warm Welcome"
  },
  {
    step: 2,
    title: "The Pocket Money Mystery",
    hindiPill: "पैसा कहाँ गया?",
    speech:
      "Tell me something honestly. When your pocket money or salary comes in, do you save it, spend it all, or wonder by Sunday where on earth it disappeared?",
    subtext: "Don't feel shy! Even people with three degrees make this mistake until life teaches them the hard way.",
    expressionBadge: "🤔 A Gentle Question"
  },
  {
    step: 3,
    title: "Decisions, Not Textbooks",
    hindiPill: "किताबें नहीं, फैसले",
    speech:
      "See, managing money isn't something you learn just by reading a boring textbook or memorising definitions. You learn it by making decisions with real stakes.",
    subtext: "Financial instinct is like driving a bicycle — you only learn balance when your hands are on the handlebars.",
    expressionBadge: "💡 Daadi's Wisdom"
  },
  {
    step: 4,
    title: "The Café Playground",
    hindiPill: "शर्मा जी का कैफे",
    speech:
      "In this café, you'll play games that put you in real-life money situations. You'll decide how to spend, how much to save, and what to do when life throws you a surprise expense.",
    subtext: "Should you take a supplier discount today or keep cash buffer for rent? Every choice updates the live books.",
    expressionBadge: "🎮 Real-Life Gameplay"
  },
  {
    step: 5,
    title: "Better in a Game Than Real Life",
    hindiPill: "चलो, खेलते हैं!",
    speech:
      "Some decisions will be easy. Some might cost you a little. And some will teach you a lesson you'll remember for years. But don't worry, beta — better to make a money mistake here in a game than with your actual life savings! So, shall we begin?",
    subtext: "Sharma's Café is waiting for its new manager. Pull up your sleeves!",
    expressionBadge: "✨ Ready to Play!"
  }
];

export default function DaadiDialogue({ onEnterGame }: DaadiDialogueProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(false);
  const [voiceMuted, setVoiceMuted] = useState(false);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Check speech synthesis support
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setVoiceAvailable(true);
    }
  }, []);

  // Stop speaking when unmounting or changing step
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function speakCurrentStep(stepIndex: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || voiceMuted) return;

    window.speechSynthesis.cancel();

    const textToSpeak = DIALOGUE_STEPS[stepIndex].speech;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    speechUtteranceRef.current = utterance;

    // Pick a gentle female voice, prioritizing Indian English if available
    const voices = window.speechSynthesis.getVoices();
    const indianVoice = voices.find(
      (v) => (v.lang.includes("en-IN") || v.lang.includes("hi-IN")) && (v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("neerja") || v.name.toLowerCase().includes("aditi") || v.name.toLowerCase().includes("veena"))
    ) || voices.find((v) => v.lang.includes("en-IN")) || voices.find((v) => v.name.toLowerCase().includes("female"));

    if (indianVoice) {
      utterance.voice = indianVoice;
    }

    utterance.rate = 0.92; // Gentle, maternal pace
    utterance.pitch = 1.05;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function handleNext() {
    sounds.playPop();
    if (currentStep < DIALOGUE_STEPS.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      if (isSpeaking) {
        speakCurrentStep(next);
      }
    } else {
      sounds.playStarChime();
      onEnterGame();
    }
  }

  function handleBack() {
    sounds.playPop();
    if (currentStep > 0) {
      const prev = currentStep - 1;
      setCurrentStep(prev);
      if (isSpeaking) {
        speakCurrentStep(prev);
      }
    }
  }

  function handleReplay() {
    sounds.playPop();
    setCurrentStep(0);
    if (isSpeaking) {
      speakCurrentStep(0);
    }
  }

  function toggleVoice() {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speakCurrentStep(currentStep);
    }
  }

  const stepData = DIALOGUE_STEPS[currentStep];
  const isFinalStep = currentStep === DIALOGUE_STEPS.length - 1;

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-[#F7F0E3] border-4 border-[#38251E] p-5 md:p-8 shadow-[0_16px_36px_rgba(56,37,30,0.25)] relative overflow-hidden text-[#29231F]">
      {/* Decorative Warm Indian Café Header Tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b-2 border-[#C87955]/30">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C87955] text-white text-xs font-bold">
            ☕
          </span>
          <span className="font-serif-editorial text-sm md:text-base font-bold text-[#38251E] tracking-wide">
            Charcha at Daadi&apos;s Table
          </span>
          <span className="rounded-full bg-[#E7B965]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#38251E]">
            {stepData.hindiPill}
          </span>
        </div>

        {/* Audio Narration Controls */}
        {voiceAvailable && (
          <div className="flex items-center gap-2">
            <button
              onClick={toggleVoice}
              title={isSpeaking ? "Pause Narration" : "Listen to Daadi speak"}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
                isSpeaking
                  ? "bg-[#C87955] text-white animate-pulse"
                  : "bg-[#38251E]/10 hover:bg-[#38251E]/20 text-[#38251E]"
              }`}
            >
              <span>{isSpeaking ? "🔊 Pause Voice" : "🎙️ Listen to Daadi"}</span>
            </button>
            <button
              onClick={handleReplay}
              title="Restart story from Step 1"
              className="p-1.5 rounded-full hover:bg-[#38251E]/10 text-[#38251E] transition-colors text-xs"
            >
              ↺ Reset
            </button>
          </div>
        )}
      </div>

      {/* Main Dialogue Box with Daadi Avatar */}
      <div className="grid grid-cols-1 md:grid-cols-[140px_1fr] gap-6 items-center">
        {/* Daadi Portrait */}
        <div className="flex flex-col items-center text-center">
          <div className="relative h-28 w-28 md:h-32 md:w-32 rounded-full overflow-hidden border-4 border-[#C87955] shadow-lg bg-[#38251E]">
            <Image
              src="/daadi_avatar.jpg"
              alt="Daadi - Your Wise Financial Grandmother"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="mt-2 font-serif-editorial text-base font-bold text-[#38251E]">
            Daadi
          </span>
          <span className="text-[11px] font-medium text-[#89977B]">
            Chief Wisdom Officer
          </span>
        </div>

        {/* Dialogue Bubble */}
        <div className="relative bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 border-2 border-[#C87955]/40 shadow-sm flex flex-col justify-between min-h-[170px]">
          {/* Decorative Speech Bubble Tail */}
          <div className="hidden md:block absolute -left-3 top-10 w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-white"></div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#C87955]">
                Step {stepData.step} of 5 • {stepData.title}
              </span>
              <span className="text-xs font-bold text-[#89977B]">
                {stepData.expressionBadge}
              </span>
            </div>

            {/* Speech Text */}
            <p className="font-serif-editorial text-lg md:text-xl font-medium leading-relaxed text-[#29231F] mb-3">
              &ldquo;{stepData.speech}&rdquo;
            </p>

            <p className="text-xs md:text-sm text-[#38251E]/70 font-sans-cafe leading-snug">
              {stepData.subtext}
            </p>
          </div>

          {/* Stepper Dots & Action Buttons */}
          <div className="mt-5 pt-3 border-t border-[#F7F0E3] flex flex-wrap items-center justify-between gap-3">
            {/* Step Indicators */}
            <div className="flex items-center gap-1.5">
              {DIALOGUE_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    sounds.playPop();
                    setCurrentStep(idx);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === currentStep
                      ? "w-7 bg-[#C87955]"
                      : "w-2.5 bg-[#38251E]/20 hover:bg-[#38251E]/40"
                  }`}
                  aria-label={`Go to step ${idx + 1}`}
                />
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              {currentStep > 0 && (
                <button
                  onClick={handleBack}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-[#38251E] bg-[#38251E]/10 hover:bg-[#38251E]/20 transition-colors"
                >
                  ← Back
                </button>
              )}

              {isFinalStep ? (
                <button
                  onClick={() => {
                    sounds.playStarChime();
                    onEnterGame();
                  }}
                  className="px-6 py-2.5 rounded-xl text-sm font-black text-white bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:scale-103 transition-transform shadow-md flex items-center gap-2"
                >
                  <span>Chalo, let&apos;s play!</span>
                  <span>🎮</span>
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-[#38251E] hover:bg-[#29231F] hover:scale-102 transition-all shadow-sm flex items-center gap-1.5"
                >
                  <span>Next</span>
                  <span>→</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
