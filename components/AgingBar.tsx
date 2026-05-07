"use client";

import { motion } from "framer-motion";

interface AgingBarProps {
  pace: number;
}

const TICKS = 22;
const MIN = -1.0;
const MAX = 3.0;
const RANGE = MAX - MIN;

export function AgingBar({ pace }: AgingBarProps) {
  const statusColor = pace < 0.5 ? "#22c55e" : pace < 1.5 ? "#fa8106" : "#ff6b4a";
  const statusText  = pace < 0.5 ? "slower vs. avg" : pace < 1.5 ? "slightly faster" : "much faster";
  const statusArrow = pace < 0.5 ? "▼" : "▲";
  const indicatorPos = ((pace - MIN) / RANGE) * 100;

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-bold tracking-[0.16em] uppercase" style={{ color: "#9a9a9d" }}>
          Pace of Skin Aging
        </span>
        <span
          className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
          style={{ background: `${statusColor}18`, color: statusColor }}
        >
          {statusArrow} {statusText}
        </span>
      </div>

      <motion.p
        className="text-3xl font-bold mb-4"
        style={{ color: "#18212d", fontVariantNumeric: "tabular-nums" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7 }}
      >
        {pace.toFixed(1)}x
      </motion.p>

      {/* Labels row */}
      <div className="flex justify-between mb-1.5">
        <span className="text-[10px]" style={{ color: "#9a9a9d" }}>Slow</span>
        <span className="text-[10px]" style={{ color: "#9a9a9d" }}>Fast</span>
      </div>

      {/* Ticks */}
      <div className="relative flex items-end justify-between mb-1" style={{ height: 28 }}>
        {Array.from({ length: TICKS }).map((_, i) => {
          const isNear = Math.abs(i / (TICKS - 1) - indicatorPos / 100) < 0.07;
          return (
            <motion.div
              key={i}
              className="rounded-full"
              style={{ width: 1.5, background: isNear ? "#fa8106" : "#e5e5e5" }}
              animate={{ height: isNear ? [18, 26, 18] : 12 }}
              transition={isNear ? { duration: 1.2, repeat: Infinity, ease: "easeInOut" } : {}}
            />
          );
        })}
      </div>

      {/* Track + needle */}
      <div className="relative h-0.5 rounded-full" style={{ background: "#e5e5e5" }}>
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-0.5 h-5 rounded-full"
          style={{ background: "#18212d", left: `${indicatorPos}%` }}
          initial={{ left: "50%" }}
          animate={{ left: `${indicatorPos}%` }}
          transition={{ delay: 1.8, duration: 1.2, type: "spring", stiffness: 80 }}
        />
      </div>

      <div className="flex justify-between mt-1.5">
        {["-1.0x", "1.0x", "3.0x"].map((l) => (
          <span key={l} className="text-[10px]" style={{ color: "#9a9a9d" }}>{l}</span>
        ))}
      </div>
    </motion.div>
  );
}
