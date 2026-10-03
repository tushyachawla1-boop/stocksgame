"use client";

import React from "react";

export type Expression = "happy" | "thinking" | "worried" | "excited";

interface MrSharmaAvatarProps {
  expression?: Expression;
  size?: number;
  speechBubble?: string;
  subtitle?: string;
  className?: string;
}

export default function MrSharmaAvatar({
  expression = "happy",
  size = 80,
  speechBubble,
  subtitle = "Café Owner",
  className = "",
}: MrSharmaAvatarProps) {
  return (
    <div className={`flex items-end gap-3.5 ${className}`}>
      {/* Avatar Container */}
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        {/* Glow halo */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 blur-sm opacity-60 animate-pulse" />
        
        {/* SVG Portrait Card */}
        <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-amber-800 bg-gradient-to-b from-amber-100 to-amber-200 shadow-md">
          <svg viewBox="0 0 100 100" className="h-full w-full">
            {/* Background pattern */}
            <circle cx="50" cy="50" r="48" fill="#fde68a" />
            <path d="M0,80 Q50,65 100,80 L100,100 L0,100 Z" fill="#92400e" />

            {/* Apron / Vest */}
            <path d="M25,85 L35,62 L65,62 L75,85 Z" fill="#b45309" />
            {/* Shirt collar */}
            <path d="M40,62 L50,75 L60,62 L50,66 Z" fill="#ffffff" />
            {/* Red bow tie */}
            <polygon points="45,66 55,66 53,70 55,74 45,74 47,70" fill="#dc2626" />

            {/* Neck */}
            <rect x="44" y="52" width="12" height="12" fill="#f59e0b" rx="2" />

            {/* Head */}
            <ellipse cx="50" cy="40" rx="22" ry="24" fill="#fbbf24" />

            {/* Hair (Classic salt-and-pepper styled sides & top) */}
            <path d="M28,38 C26,22 40,14 50,14 C60,14 74,22 72,38 C70,25 60,17 50,17 C40,17 30,25 28,38 Z" fill="#475569" />
            <path d="M26,35 Q24,45 28,50" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M74,35 Q76,45 72,50" stroke="#475569" strokeWidth="4" strokeLinecap="round" fill="none" />

            {/* Mustache (Sharma's trademark mustache!) */}
            <path d="M38,48 Q44,44 50,47 Q56,44 62,48 Q56,52 50,49 Q44,52 38,48 Z" fill="#334155" />

            {/* Eyebrows */}
            {expression === "worried" ? (
              <>
                <path d="M36,28 Q42,32 46,30" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M54,30 Q58,32 64,28" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </>
            ) : expression === "thinking" ? (
              <>
                <path d="M36,28 Q42,26 46,27" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M54,25 Q58,22 64,24" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <path d="M36,27 Q41,24 46,27" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M54,27 Q59,24 64,27" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </>
            )}

            {/* Glasses */}
            <rect x="34" y="30" width="13" height="10" rx="3" fill="none" stroke="#1e293b" strokeWidth="2" />
            <rect x="53" y="30" width="13" height="10" rx="3" fill="none" stroke="#1e293b" strokeWidth="2" />
            <line x1="47" y1="34" x2="53" y2="34" stroke="#1e293b" strokeWidth="2" />

            {/* Eyes */}
            {expression === "excited" ? (
              <>
                <circle cx="40.5" cy="35" r="2.5" fill="#0f172a" />
                <circle cx="59.5" cy="35" r="2.5" fill="#0f172a" />
                <circle cx="41.5" cy="34" r="1" fill="#ffffff" />
                <circle cx="60.5" cy="34" r="1" fill="#ffffff" />
              </>
            ) : expression === "thinking" ? (
              <>
                <circle cx="42" cy="33" r="2" fill="#0f172a" />
                <circle cx="61" cy="33" r="2" fill="#0f172a" />
              </>
            ) : (
              <>
                <circle cx="40.5" cy="35" r="2" fill="#0f172a" />
                <circle cx="59.5" cy="35" r="2" fill="#0f172a" />
              </>
            )}

            {/* Sweat Drop for worried */}
            {expression === "worried" && (
              <path d="M70,22 Q72,26 70,28 A2,2 0 0,1 68,26 Q68,24 70,22 Z" fill="#38bdf8" />
            )}

            {/* Sparkles for excited */}
            {expression === "excited" && (
              <path d="M22,22 L24,18 L26,22 L30,24 L26,26 L24,30 L22,26 L18,24 Z" fill="#f59e0b" />
            )}
          </svg>
        </div>

        {/* Small expression icon badge */}
        <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-amber-900 bg-amber-400 text-xs shadow">
          {expression === "happy" && "😊"}
          {expression === "thinking" && "🤔"}
          {expression === "worried" && "😰"}
          {expression === "excited" && "🌟"}
        </div>
      </div>

      {/* Speech Bubble (if provided) */}
      {speechBubble && (
        <div className="relative flex-1 animate-modal-pop">
          <div className="rounded-2xl border-3 border-amber-900 bg-amber-50 p-4 shadow-lg text-amber-950">
            {/* Comic Bubble Arrow */}
            <div className="absolute -left-2.5 bottom-4 h-0 w-0 border-y-[8px] border-y-transparent border-r-[10px] border-r-amber-900" />
            <div className="absolute -left-[7px] bottom-[17px] h-0 w-0 border-y-[6px] border-y-transparent border-r-[8px] border-r-amber-50" />

            <div className="flex items-center justify-between mb-1">
              <span className="font-heading text-sm font-bold tracking-wide text-amber-900">
                Mr. Sharma
              </span>
              <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider">
                {subtitle}
              </span>
            </div>

            <p className="text-sm md:text-base font-semibold leading-snug italic text-amber-950">
              &quot;{speechBubble}&quot;
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
