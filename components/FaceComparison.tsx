"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

type Scenario = "now" | "good" | "bad";

interface FaceComparisonProps {
  nowSrc: string;
  goodSrc: string;
  badSrc: string;
  locked: boolean;
  skinAge: number;
  realAge: number;
}

const SCENARIOS: { id: Scenario; label: string; sublabel: string }[] = [
  { id: "now",  label: "Now",       sublabel: "Your skin today" },
  { id: "good", label: "+15 years", sublabel: "Good habits"     },
  { id: "bad",  label: "+15 years", sublabel: "Without care"    },
];

export function FaceComparison({ nowSrc, goodSrc, badSrc, locked, skinAge, realAge }: FaceComparisonProps) {
  const [active, setActive] = useState<Scenario>("bad");
  const diff = skinAge - realAge;
  const srcMap: Record<Scenario, string> = { now: nowSrc, good: goodSrc, bad: badSrc };

  return (
    <div className="flex flex-col items-center w-full gap-4">
      {/* Main photo */}
      <div
        className="relative w-full overflow-hidden"
        style={{ borderRadius: 28, aspectRatio: "3/4", maxHeight: 400 }}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={active}
            src={srcMap[active]}
            alt="Skin preview"
            className="absolute inset-0 w-full h-full object-cover object-top"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{
              filter:
                locked && active !== "now"
                  ? "blur(14px) saturate(0.5) brightness(0.75)"
                  : active === "bad"
                  ? "sepia(0.4) contrast(1.12) saturate(0.65) brightness(0.85)"
                  : active === "good"
                  ? "saturate(1.1) brightness(1.04)"
                  : "none",
            }}
          />
        </AnimatePresence>

        {/* Scan line on "Now" */}
        {active === "now" && (
          <motion.div
            className="absolute left-0 right-0 pointer-events-none"
            style={{
              height: 2,
              background: "linear-gradient(90deg, transparent 0%, rgba(250,129,6,0.9) 50%, transparent 100%)",
              boxShadow: "0 0 12px 6px rgba(250,129,6,0.25)",
            }}
            animate={{ top: ["-5%", "110%"] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 3.5, ease: "linear" }}
          />
        )}

        {/* Lock overlay */}
        {locked && active !== "now" && (
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2"
            style={{ background: "rgba(255,255,255,0.35)", backdropFilter: "blur(2px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-sm"
              style={{
                background: "rgba(250,129,6,0.12)",
                border: "1.5px solid rgba(250,129,6,0.3)",
              }}
            >
              🔒
            </div>
            <p className="text-sm font-semibold text-center px-8" style={{ color: "#18212d" }}>
              Unlocks in 3 days
            </p>
          </motion.div>
        )}

        {/* Bottom gradient */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: "50%",
            background: "linear-gradient(to top, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.5) 40%, transparent 100%)",
          }}
        />

        {/* Skin age badge */}
        {active === "now" && (
          <motion.div
            className="absolute top-4 right-4 rounded-2xl px-3 py-2 flex flex-col items-center shadow-sm"
            style={{
              background: "rgba(255,255,255,0.85)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(250,129,6,0.2)",
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-xl font-bold leading-tight" style={{ color: "#fa8106" }}>
              {skinAge.toFixed(1)}
            </span>
            <span className="text-[9px] font-semibold tracking-[0.12em] uppercase" style={{ color: "#9a9a9d" }}>
              Skin Age
            </span>
          </motion.div>
        )}

        {/* Age diff pill */}
        {active === "now" && diff > 0 && (
          <motion.div
            className="absolute bottom-5 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span
              className="text-[11px] font-semibold px-3 py-1.5 rounded-full whitespace-nowrap"
              style={{
                background: "rgba(255,107,74,0.12)",
                color: "#ff6b4a",
                border: "1px solid rgba(255,107,74,0.2)",
              }}
            >
              ↑ {diff.toFixed(1)} years older than your real age
            </span>
          </motion.div>
        )}
      </div>

      {/* Thumbnail row */}
      <div className="flex gap-3 w-full">
        {SCENARIOS.map(({ id, label, sublabel }) => {
          const isActive = active === id;
          const isLocked = locked && id !== "now";
          return (
            <motion.button
              key={id}
              onClick={() => setActive(id)}
              className="flex-1 flex flex-col items-center gap-1.5"
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="relative w-full overflow-hidden"
                style={{
                  borderRadius: 12,
                  aspectRatio: "3/4",
                  border: isActive ? "2px solid #fa8106" : "2px solid #e5e5e5",
                  transition: "border-color 0.2s",
                }}
              >
                <img
                  src={srcMap[id]}
                  alt={label}
                  className="w-full h-full object-cover object-top"
                  style={{
                    filter: isLocked
                      ? "blur(5px) saturate(0.4) brightness(0.7)"
                      : id === "bad"
                      ? "sepia(0.35) contrast(1.1) saturate(0.65)"
                      : "none",
                  }}
                />
                {isLocked && (
                  <div className="absolute inset-0 flex items-center justify-center text-sm">
                    🔒
                  </div>
                )}
              </div>
              <div className="flex flex-col items-center">
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: isActive ? "#fa8106" : "#6b7280" }}
                >
                  {label}
                </span>
                <span className="text-[9px] text-center leading-tight" style={{ color: "#9a9a9d" }}>
                  {sublabel}
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
