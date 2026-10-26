"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { sounds } from "./SoundManager";

interface StoryPrologueProps {
  onComplete: () => void;
}

interface SceneData {
  id: number;
  title: string;
  badge: string;
  bgImage: string;
  paragraphs: string[];
  speechAudioText: string;
  promptText: string;
}

const STORY_SCENES: SceneData[] = [
  {
    id: 1,
    title: "The Welcome",
    badge: "Scene 1: The Arrival",
    bgImage: "/daadi_story_welcome.jpg",
    paragraphs: [
      "Arre, you've finally arrived!",
      "Welcome to Sharma Café, beta. Come in, come in. I've been waiting for you.",
      "I'm Sharma ji's wife to some, Sharma Café's owner to everyone else... and, from today, apparently your guide to running this place!",
      "Come, let me show you around."
    ],
    speechAudioText:
      "Arre, you've finally arrived! Welcome to Sharma Café, beta. Come in, come in. I've been waiting for you. I'm Sharma ji's wife to some, Sharma Café's owner to everyone else... and, from today, apparently your guide to running this place! Come, let me show you around.",
    promptText: "Tap anywhere to continue"
  },
  {
    id: 2,
    title: "The Café's History",
    badge: "Scene 2: Decades of Memories",
    bgImage: "/daadi_story_gesture.jpg",
    paragraphs: [
      "You see that counter? I've stood behind it for years. Made chai for people who came in with big dreams, little money, and sometimes absolutely no idea what they were doing.",
      "This café has given our family so much.",
      "Now... it's your turn to take care of it."
    ],
    speechAudioText:
      "You see that counter? I've stood behind it for years. Made chai for people who came in with big dreams, little money, and sometimes absolutely no idea what they were doing. This café has given us so much. Now it's your turn to take care of it.",
    promptText: "Tap anywhere to continue"
  },
  {
    id: 3,
    title: "Your New Responsibility",
    badge: "Scene 3: Real Life Rules",
    bgImage: "/daadi_story_gesture.jpg",
    paragraphs: [
      "Running a café isn't just about making good chai, beta.",
      "There's stock to buy, bills to pay, money coming in, money going out... and always some unexpected expense waiting around the corner!",
      "Sounds familiar? That's because life works the exact same way."
    ],
    speechAudioText:
      "Running a café isn't just about making good chai, beta. There's stock to buy, bills to pay, money coming in, money going out... and always some unexpected expense waiting around the corner! Sounds familiar? That's because life works the exact same way.",
    promptText: "Tap anywhere to continue"
  },
  {
    id: 4,
    title: "The Learning Playground",
    badge: "Scene 4: Practice Over Theory",
    bgImage: "/daadi_story_knowing.jpg",
    paragraphs: [
      "Here, you'll learn to make those decisions yourself.",
      "You'll play through real situations, decide what to do with your money, and see where your choices take you.",
      "Don't worry if you make a mistake. Even I didn't learn everything in one day!"
    ],
    speechAudioText:
      "Here, you'll learn to make those decisions yourself. You'll play through situations, decide what to do with your money, and see where your choices take you. Don't worry if you make a mistake. Even I didn't learn everything in one day!",
    promptText: "Tap anywhere to continue"
  },
  {
    id: 5,
    title: "Begin the Journey",
    badge: "Scene 5: The Keys Are Yours",
    bgImage: "/daadi_story_knowing.jpg",
    paragraphs: [
      "All right, then. The café is yours to explore.",
      "Shall we see how you manage your first day?"
    ],
    speechAudioText:
      "All right, then. The café is yours to explore. Shall we see how you manage your first day?",
    promptText: "Choose your path below"
  }
];

export default function StoryPrologue({ onComplete }: StoryPrologueProps) {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [showHowToPlayModal, setShowHowToPlayModal] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceAvailable, setVoiceAvailable] = useState(false);
  const [muted, setMuted] = useState(false);

  // Check speech synthesis support on mount
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      setVoiceAvailable(true);
    }
    setMuted(sounds.isMuted());
  }, []);

  const currentScene = STORY_SCENES[currentSceneIdx];
  const isLastScene = currentSceneIdx === STORY_SCENES.length - 1;

  const speakScene = useCallback((sceneIndex: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();

    const textToSpeak = STORY_SCENES[sceneIndex].speechAudioText;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);

    const voices = window.speechSynthesis.getVoices();
    const indianFemaleVoice =
      voices.find(
        (v) =>
          (v.lang.includes("en-IN") || v.lang.includes("hi-IN")) &&
          (v.name.toLowerCase().includes("female") ||
            v.name.toLowerCase().includes("neerja") ||
            v.name.toLowerCase().includes("aditi") ||
            v.name.toLowerCase().includes("veena"))
      ) ||
      voices.find((v) => v.lang.includes("en-IN")) ||
      voices.find((v) => v.name.toLowerCase().includes("female"));

    if (indianFemaleVoice) {
      utterance.voice = indianFemaleVoice;
    }

    utterance.rate = 0.9;
    utterance.pitch = 1.05;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, []);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const advanceScene = useCallback(() => {
    if (showHowToPlayModal) return;

    if (currentSceneIdx < STORY_SCENES.length - 1) {
      sounds.playPop();
      const nextIdx = currentSceneIdx + 1;
      setCurrentSceneIdx(nextIdx);
      if (isVoiceActive) {
        speakScene(nextIdx);
      }
    }
  }, [currentSceneIdx, isVoiceActive, showHowToPlayModal, speakScene]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (showHowToPlayModal) return;
      if (e.key === " " || e.key === "Enter" || e.key === "ArrowRight") {
        e.preventDefault();
        advanceScene();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [advanceScene, showHowToPlayModal]);

  function toggleVoiceNarration() {
    if (isVoiceActive) {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      setIsVoiceActive(false);
    } else {
      setIsVoiceActive(true);
      speakScene(currentSceneIdx);
    }
  }

  function handleSkip() {
    sounds.playPop();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    onComplete();
  }

  function handleStartGame() {
    sounds.playStarChime();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    onComplete();
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#1a0f08] select-none text-[#F7F0E3]">
      
      {/* 1. CINEMATIC BACKGROUND LAYERS WITH CROSSFADE */}
      <div className="absolute inset-0 z-0">
        {STORY_SCENES.map((scene, idx) => (
          <div
            key={scene.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSceneIdx ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"
            }`}
          >
            <Image
              src={scene.bgImage}
              alt={scene.title}
              fill
              priority={idx === 0}
              className="object-cover object-center transform transition-transform duration-[6000ms] ease-out"
            />
          </div>
        ))}

        {/* Ambient Warm Golden Hour Vignette & Sunlight Overlay */}
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#140b06]/95 via-transparent to-[#140b06]/60 pointer-events-none" />
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#140b06]/50 via-transparent to-[#140b06]/50 pointer-events-none" />

        {/* Animated Steam over the Brass Kettle (Right side) */}
        <div className="absolute bottom-[35%] right-[22%] z-20 pointer-events-none hidden md:flex flex-col items-center">
          <span className="text-amber-100/50 text-xl font-bold animate-steam">~</span>
          <span className="text-amber-100/40 text-base font-bold animate-steam" style={{ animationDelay: "1.2s" }}>~</span>
          <span className="text-amber-100/30 text-sm font-bold animate-steam" style={{ animationDelay: "2.4s" }}>~</span>
        </div>
      </div>

      {/* 2. MINIMAL TOP HUD */}
      <header className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-4 md:px-8 py-4 pointer-events-auto">
        {/* Brand Crest */}
        <div className="flex items-center gap-3 bg-[#1d1109]/80 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-[#C87955]/40 shadow-lg">
          <span className="text-lg">☕</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-editorial text-sm font-black text-[#F7F0E3] tracking-wide">
                EXPOSURE
              </span>
              <span className="h-1 w-1 rounded-full bg-[#E7B965]" />
              <span className="text-[11px] font-bold text-[#E7B965] uppercase tracking-wider">
                Sharma Café
              </span>
            </div>
            <p className="text-[10px] text-[#F7F0E3]/70 font-medium">
              Est. 1978 • Handed over to you
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2.5">
          {/* Optional Voice Narration Toggle */}
          {voiceAvailable && (
            <button
              onClick={toggleVoiceNarration}
              title={isVoiceActive ? "Mute Daadi Voice" : "Listen to Daadi Voice"}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-md ${
                isVoiceActive
                  ? "bg-[#C87955] border-[#E7B965] text-white animate-pulse"
                  : "bg-[#1d1109]/80 hover:bg-[#2c1a0e] border-[#C87955]/40 text-amber-200"
              }`}
            >
              <span>{isSpeaking ? "🔊 Speaking..." : isVoiceActive ? "🎙️ Voice On" : "🎙️ Voice Narration"}</span>
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={() => {
              const nowMuted = sounds.toggleMute();
              setMuted(nowMuted);
            }}
            title={muted ? "Unmute Audio FX" : "Mute Audio FX"}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1d1109]/80 hover:bg-[#2c1a0e] border border-[#C87955]/40 text-amber-200 text-sm shadow-md transition-colors"
          >
            {muted ? "🔇" : "🔔"}
          </button>

          {/* Skip Intro */}
          <button
            onClick={handleSkip}
            className="px-3.5 py-1.5 rounded-xl bg-[#1d1109]/80 hover:bg-[#38251E] border border-[#C87955]/40 text-xs font-bold text-[#F7F0E3]/90 hover:text-white transition-all shadow-md flex items-center gap-1.5"
          >
            <span>Skip Prologue</span>
            <span>⏩</span>
          </button>
        </div>
      </header>

      {/* 3. CLICKABLE ADVANCE OVERLAY */}
      {!isLastScene && (
        <div
          onClick={advanceScene}
          className="absolute inset-0 z-20 cursor-pointer"
          title="Click to advance story"
        />
      )}

      {/* 4. GARDENSCAPES-STYLE CINEMATIC DIALOGUE BOX (Bottom Anchored) */}
      <div className="absolute bottom-4 sm:bottom-6 left-0 right-0 z-30 px-3 sm:px-6 md:px-8 pointer-events-none">
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-[#F7F0E3] to-[#ECE2D0] border-4 border-[#38251E] p-4 sm:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative pointer-events-auto text-[#29231F]">
          
          {/* Subtle Golden Frame Trim */}
          <div className="absolute inset-1 rounded-[20px] border border-[#C87955]/30 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] md:grid-cols-[120px_1fr] gap-4 sm:gap-6 items-start">
            
            {/* Left: Character Portrait Badge */}
            <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 shrink-0">
              <div className="relative h-18 w-18 sm:h-24 sm:w-24 md:h-28 md:w-28 rounded-2xl overflow-hidden border-3 border-[#C87955] shadow-lg bg-[#38251E]">
                <Image
                  src="/daadi_story_avatar.jpg"
                  alt="Daadi - Sharma Café Owner"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="sm:text-center">
                <span className="font-serif-editorial text-sm md:text-base font-black text-[#38251E] block leading-tight">
                  Daadi
                </span>
                <span className="text-[10px] md:text-[11px] font-bold text-[#C87955] block">
                  Sharma Café
                </span>
              </div>
            </div>

            {/* Right: Dialogue Content */}
            <div className="flex flex-col justify-between min-h-[140px] sm:min-h-[160px]">
              <div>
                {/* Header Scene Tag */}
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38251E]/10 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-[#C87955]">
                    <span>☕</span>
                    <span>{currentScene.badge}</span>
                  </span>

                  {/* Scene Step Pills */}
                  <div className="flex items-center gap-1.5">
                    {STORY_SCENES.map((_, idx) => (
                      <span
                        key={idx}
                        className={`h-2 rounded-full transition-all ${
                          idx === currentSceneIdx
                            ? "w-6 bg-[#C87955]"
                            : idx < currentSceneIdx
                            ? "w-2 bg-[#89977B]"
                            : "w-2 bg-[#38251E]/20"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Dialogue Text */}
                <div className="space-y-2 mb-3">
                  {currentScene.paragraphs.map((para, i) => (
                    <p
                      key={i}
                      className="font-serif-editorial text-base sm:text-lg md:text-xl font-medium leading-relaxed text-[#29231F]"
                    >
                      {i === 0 ? <span>&ldquo;{para}</span> : <span>{para}</span>}
                      {i === currentScene.paragraphs.length - 1 ? <span>&rdquo;</span> : null}
                    </p>
                  ))}
                </div>
              </div>

              {/* Bottom Interactive Area */}
              <div className="pt-2 border-t border-[#38251E]/15 flex flex-wrap items-center justify-between gap-3">
                {isLastScene ? (
                  /* Scene 5: Choices to Begin Gameplay */
                  <div className="w-full flex flex-col sm:flex-row items-center justify-end gap-3 pt-1">
                    <button
                      onClick={() => {
                        sounds.playPop();
                        setShowHowToPlayModal(true);
                      }}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl border-2 border-[#38251E] bg-[#F7F0E3] hover:bg-white text-[#38251E] font-serif-editorial text-sm font-bold shadow transition-all hover:scale-102 flex items-center justify-center gap-2"
                    >
                      <span>📖</span>
                      <span>Tell me how to play</span>
                    </button>

                    <button
                      onClick={handleStartGame}
                      className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-[#C87955] to-[#A85B38] hover:from-[#A85B38] hover:to-[#894425] text-white font-serif-editorial text-base md:text-lg font-black shadow-[0_6px_20px_rgba(200,121,85,0.45)] hover:scale-105 transition-all flex items-center justify-center gap-2.5 border-2 border-[#E7B965]"
                    >
                      <span>Let&apos;s open Sharma Café</span>
                      <span className="text-xl">☕</span>
                    </button>
                  </div>
                ) : (
                  /* Scenes 1 to 4: Tap to continue prompt */
                  <>
                    <span className="text-xs font-bold text-[#89977B] flex items-center gap-1.5">
                      <span>💡</span>
                      <span>{currentScene.promptText}</span>
                    </span>

                    <button
                      onClick={advanceScene}
                      className="px-5 py-2 rounded-xl bg-[#38251E] hover:bg-[#29231F] text-[#F7F0E3] text-xs font-bold shadow hover:scale-103 transition-transform flex items-center gap-1.5"
                    >
                      <span>Continue</span>
                      <span className="animate-pulse">▶</span>
                    </button>
                  </>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 5. "TELL ME HOW TO PLAY" COZY MODAL */}
      {showHowToPlayModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-modal-pop"
          onClick={() => setShowHowToPlayModal(false)}
        >
          <div
            className="w-full max-w-xl rounded-3xl bg-[#F7F0E3] border-4 border-[#38251E] p-6 md:p-8 text-[#29231F] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-[#C87955]/30 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">☕</span>
                <h3 className="font-serif-editorial text-xl font-black text-[#38251E]">
                  How to Run Sharma Café
                </h3>
              </div>
              <button
                onClick={() => setShowHowToPlayModal(false)}
                className="h-8 w-8 rounded-full bg-[#38251E]/10 hover:bg-[#38251E]/20 text-[#38251E] font-bold text-sm flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <p className="font-serif-editorial text-sm italic text-[#C87955] mb-4">
              &ldquo;Three simple rules from four decades behind the counter, beta:&rdquo;
            </p>

            <div className="space-y-3.5 mb-6">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#C87955]/30">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#C87955] text-white font-bold text-xs">
                  1
                </span>
                <div>
                  <h4 className="font-serif-editorial font-bold text-sm text-[#38251E]">
                    Make Daily Business Choices
                  </h4>
                  <p className="text-xs text-[#29231F]/80 leading-relaxed font-sans-cafe">
                    Each day brings a real-life dilemma: buying coffee beans, pricing cappuccinos, or handling corporate invoices.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#C87955]/30">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#89977B] text-white font-bold text-xs">
                  2
                </span>
                <div>
                  <h4 className="font-serif-editorial font-bold text-sm text-[#38251E]">
                    Watch Your Company Books Update Live
                  </h4>
                  <p className="text-xs text-[#29231F]/80 leading-relaxed font-sans-cafe">
                    Every rupee spent or earned moves your cash, inventory, receivables, and profit in real time on the ledger.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#C87955]/30">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#E7B965] text-[#38251E] font-bold text-xs">
                  3
                </span>
                <div>
                  <h4 className="font-serif-editorial font-bold text-sm text-[#38251E]">
                    Restore and Decorate the Café
                  </h4>
                  <p className="text-xs text-[#29231F]/80 leading-relaxed font-sans-cafe">
                    Earn Insight Stars to repair broken tables, the espresso bar, and overgrown patio with custom decorations.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowHowToPlayModal(false);
                handleStartGame();
              }}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#C87955] to-[#A85B38] text-white font-serif-editorial text-base font-black shadow hover:scale-102 transition-transform flex items-center justify-center gap-2"
            >
              <span>I&apos;m ready! Let&apos;s open the café</span>
              <span>🚀</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
