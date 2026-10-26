"use client";

import React, { useState, useEffect } from "react";
import StoryPrologue from "./components/StoryPrologue";
import GameExperience from "./components/GameExperience";

export default function Home() {
  const [inGame, setInGame] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("play") === "true") {
        setInGame(true);
      } else if (params.get("story") === "true") {
        setInGame(false);
      }
    }
  }, []);

  function handleCompletePrologue() {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("exposure_prologue_seen", "true");
      } catch {
        // ignore
      }
    }
    setInGame(true);
  }

  function handleReplayPrologue() {
    setInGame(false);
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="h-screen w-full bg-[#1a0f08] flex items-center justify-center text-amber-100 font-serif-editorial">
        <div className="flex flex-col items-center gap-3">
          <span className="text-4xl animate-bounce">☕</span>
          <span className="text-lg font-bold tracking-wider">Opening Sharma Café...</span>
        </div>
      </div>
    );
  }

  if (inGame) {
    return (
      <GameExperience
        onReplayPrologue={handleReplayPrologue}
        onBackToLanding={handleReplayPrologue}
      />
    );
  }

  // Pure story-driven prologue experience
  return <StoryPrologue onComplete={handleCompletePrologue} />;
}
