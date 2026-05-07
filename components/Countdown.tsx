"use client";

import { motion } from "framer-motion";
import { useCountdown } from "@/hooks/useCountdown";

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <motion.span
        key={value}
        className="text-2xl font-bold tabular-nums"
        style={{ color: "#18212d", minWidth: 36, textAlign: "center" }}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.18 }}
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span className="text-[9px] font-semibold tracking-[0.14em] uppercase" style={{ color: "#9a9a9d" }}>
        {label}
      </span>
    </div>
  );
}

function Sep() {
  return <span className="text-xl font-bold pb-4" style={{ color: "#e5e5e5" }}>:</span>;
}

export function Countdown() {
  const { days, hours, minutes, seconds, isReady } = useCountdown();

  if (isReady) {
    return (
      <motion.p className="text-sm font-semibold" style={{ color: "#22c55e" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        ✓ Your full analysis is ready
      </motion.p>
    );
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.8, duration: 0.5 }}
    >
      <p className="text-[10px] font-bold tracking-[0.14em] uppercase" style={{ color: "#9a9a9d" }}>
        Full analysis unlocks in
      </p>
      <div className="flex items-end gap-2">
        <TimeUnit value={days} label="days" />
        <Sep />
        <TimeUnit value={hours} label="hrs" />
        <Sep />
        <TimeUnit value={minutes} label="min" />
        <Sep />
        <TimeUnit value={seconds} label="sec" />
      </div>
    </motion.div>
  );
}
