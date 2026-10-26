"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { sounds } from "./SoundManager";

interface SharmaOpeningSceneProps {
  onStartGame: () => void;
}

const DAADI_DIALOGUE = {
  greeting: "Arre beta, welcome to Sharma Café!",
  body: [
    "I've run this little café for years, and now it's your turn to take over.",
    "Running a café means managing money, making smart choices, handling unexpected expenses, and knowing when to save or spend.",
    "Don't worry, I'll help you along the way! Through fun puzzles and games, you'll learn how money works and how to make better financial decisions in real life."
  ],
  closing: "Ready, beta? Chalo, let's get started!",
  fullSpeechText:
    "Arre beta, welcome to Sharma Café! I've run this little café for years, and now it's your turn to take over. Running a café means managing money, making smart choices, handling unexpected expenses, and knowing when to save or spend. Don't worry, I'll help you along the way! Through fun puzzles and games, you'll learn how money works and how to make better financial decisions in real life. Ready, beta? Chalo, let's get started!"
};

export default function SharmaOpeningScene({ onStartGame }: SharmaOpeningSceneProps) {
  const [voiceAvailable, setVoiceAvailable] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(false);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  const audioFileRef = useRef<HTMLAudioElement | null>(null);

  // Check speech synthesis support on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      setVoiceAvailable(true);
      // Preload pre-recorded audio if available
      try {
        const audio = new Audio();
        const canPlayM4a = audio.canPlayType("audio/mp4; codecs=mp4a.40.2") || audio.canPlayType("audio/x-m4a");
        audio.src = canPlayM4a ? "/daadi_welcome.m4a" : "/daadi_welcome.mp3";
        audio.preload = "auto";
        audio.onended = () => setIsSpeaking(false);
        audioFileRef.current = audio;
      } catch {
        // ignore
      }
    }
    setMuted(sounds.isMuted());
  }, []);

  // Cleanup audio & speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (audioFileRef.current) {
        audioFileRef.current.pause();
      }
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function playSpeechSynthesisFallback() {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(DAADI_DIALOGUE.fullSpeechText);
    speechRef.current = utterance;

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

    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }

  function toggleVoiceNarration() {
    if (typeof window === "undefined") return;

    if (isSpeaking) {
      if (audioFileRef.current) {
        audioFileRef.current.pause();
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }

    // 1. Try playing pre-recorded audio file first
    if (audioFileRef.current) {
      audioFileRef.current.currentTime = 0;
      const playPromise = audioFileRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsSpeaking(true);
          })
          .catch(() => {
            // Pre-recorded audio not found or blocked -> fallback to speech synthesis
            playSpeechSynthesisFallback();
          });
      }
    } else {
      playSpeechSynthesisFallback();
    }
  }

  function handlePlayClick() {
    sounds.playStarChime();
    if (audioFileRef.current) {
      audioFileRef.current.pause();
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    onStartGame();
  }

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#1a0f08] select-none text-[#F7F0E3] flex flex-col justify-between">
      
      {/* 1. FULL-BLEED LIVING CINEMATIC BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/daadi_story_welcome.jpg"
          alt="Daadi welcoming you to Sharma Café"
          fill
          priority
          className="object-cover object-center animate-gentle-pulse"
        />

        {/* Ambient Warm Golden Hour Lighting & Vignette */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#140b06]/95 via-transparent to-[#140b06]/50 pointer-events-none" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#140b06]/40 via-transparent to-[#140b06]/40 pointer-events-none" />

        {/* Animated Rising Steam over Brass Kettle and Chai */}
        <div className="absolute bottom-[36%] right-[22%] z-20 pointer-events-none hidden md:flex flex-col items-center">
          <span className="text-amber-100/50 text-xl font-bold animate-steam">~</span>
          <span className="text-amber-100/40 text-base font-bold animate-steam" style={{ animationDelay: "1.2s" }}>~</span>
          <span className="text-amber-100/30 text-sm font-bold animate-steam" style={{ animationDelay: "2.4s" }}>~</span>
        </div>
      </div>

      {/* 2. MINIMAL TOP HUD */}
      <header className="relative z-30 flex items-center justify-between px-4 sm:px-6 md:px-8 py-3.5 pointer-events-auto">
        {/* Brand Crest */}
        <div className="flex items-center gap-2.5 bg-[#1d1109]/85 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-[#C87955]/40 shadow-lg">
          <span className="text-lg">☕</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif-editorial text-xs sm:text-sm font-black text-[#F7F0E3] tracking-wide">
                EXPOSURE
              </span>
              <span className="h-1 w-1 rounded-full bg-[#E7B965]" />
              <span className="text-[10px] sm:text-[11px] font-bold text-[#E7B965] uppercase tracking-wider">
                Sharma Café
              </span>
            </div>
            <p className="text-[9px] sm:text-[10px] text-[#F7F0E3]/70 font-medium">
              Your neighbourhood financial literacy game
            </p>
          </div>
        </div>

        {/* Top Controls */}
        <div className="flex items-center gap-2">
          {voiceAvailable && (
            <button
              onClick={toggleVoiceNarration}
              title={isSpeaking ? "Pause Daadi voice" : "Listen to Daadi speak"}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shadow-md ${
                isSpeaking
                  ? "bg-[#C87955] border-[#E7B965] text-white animate-pulse"
                  : "bg-[#1d1109]/80 hover:bg-[#2c1a0e] border-[#C87955]/40 text-amber-200"
              }`}
            >
              <span>{isSpeaking ? "🔊 Pause Voice" : "🎙️ Listen to Daadi"}</span>
            </button>
          )}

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
        </div>
      </header>

      {/* Spacer to push dialogue box to bottom */}
      <div className="flex-1" />

      {/* 3. CASUAL-GAME BOTTOM DIALOGUE BOX */}
      <div className="relative z-30 px-3 sm:px-6 md:px-8 pb-3 sm:pb-5 max-w-4xl mx-auto w-full">
        <div className="rounded-3xl bg-gradient-to-b from-[#F7F0E3] to-[#ECE2D0] border-4 border-[#38251E] p-4 sm:p-5 md:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)] relative text-[#29231F]">
          
          {/* Subtle Golden Inner Frame Border */}
          <div className="absolute inset-1 rounded-[20px] border border-[#C87955]/30 pointer-events-none" />

          <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] md:grid-cols-[115px_1fr] gap-3.5 sm:gap-5 items-start">
            
            {/* Left: Daadi Character Avatar */}
            <div className="flex sm:flex-col items-center gap-3 sm:gap-1.5 shrink-0">
              <div className="relative h-16 w-16 sm:h-24 sm:w-24 md:h-28 md:w-28 rounded-2xl overflow-hidden border-3 border-[#C87955] shadow-lg bg-[#38251E]">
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
                  Sharma Café Owner
                </span>
              </div>
            </div>

            {/* Right: Dialogue Content & CTA */}
            <div className="flex flex-col justify-between space-y-3">
              
              {/* Dialogue Text */}
              <div className="space-y-1.5 md:space-y-2">
                <h2 className="font-serif-editorial text-base sm:text-lg md:text-xl font-bold text-[#C87955] leading-snug">
                  &ldquo;{DAADI_DIALOGUE.greeting}&rdquo;
                </h2>

                {DAADI_DIALOGUE.body.map((line, idx) => (
                  <p
                    key={idx}
                    className="font-serif-editorial text-xs sm:text-sm md:text-base text-[#29231F] leading-relaxed font-medium"
                  >
                    {line}
                  </p>
                ))}

                <p className="font-serif-editorial text-xs sm:text-sm md:text-base font-bold text-[#38251E] pt-0.5">
                  &ldquo;{DAADI_DIALOGUE.closing}&rdquo;
                </p>
              </div>

              {/* One Clear Call To Action Button */}
              <div className="pt-2 border-t border-[#38251E]/15 flex items-center justify-between gap-3 flex-wrap">
                <span className="text-[11px] font-medium text-[#89977B] hidden md:inline">
                  Learn to save, spend, and budget through gameplay.
                </span>

                <button
                  onClick={handlePlayClick}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-[#C87955] via-[#A85B38] to-[#894425] text-white font-serif-editorial text-base sm:text-lg md:text-xl font-black shadow-[0_8px_24px_rgba(200,121,85,0.5)] hover:scale-104 active:scale-98 transition-all flex items-center justify-center gap-3 border-2 border-[#E7B965] ml-auto group"
                >
                  <span className="tracking-wide">Let&apos;s Play!</span>
                  <span className="text-xl md:text-2xl group-hover:scale-125 transition-transform">
                    ☕
                  </span>
                </button>
              </div>

            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
