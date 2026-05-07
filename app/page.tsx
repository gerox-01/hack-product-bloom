"use client";

import { motion } from "framer-motion";
import { PhoneFrame } from "@/components/PhoneFrame";
import { FaceComparison } from "@/components/FaceComparison";
import { AgingBar } from "@/components/AgingBar";
import { Countdown } from "@/components/Countdown";
import { PrimaryButton } from "@/components/PrimaryButton";
import { SparklesIcon, CheckIcon, TrendingUpIcon, ShieldIcon, DropIcon, SunIcon } from "@/components/icons";
import { useState } from "react";

const REAL_AGE = 26;
const SKIN_AGE = 31.4;
const AGING_PACE = 2.1;

const PHOTOS = {
  now:  "/user-now.png",
  good: "/user-good.png",
  bad:  "/user-bad.png",
};

const SIGNALS = [
  {
    icon: <SunIcon className="h-4 w-4" />,
    label: "UV damage accumulation",
    zone: "T-Zone",
    severity: "HIGH",
    score: 78,
    color: "#ff6b4a",
    bg: "#fff1ee",
  },
  {
    icon: <DropIcon className="h-4 w-4" />,
    label: "Uneven skin texture",
    zone: "Cheeks",
    severity: "MOD",
    score: 52,
    color: "#fa8106",
    bg: "#fff7ee",
  },
  {
    icon: <TrendingUpIcon className="h-4 w-4" />,
    label: "Early expression lines",
    zone: "Forehead",
    severity: "LOW",
    score: 31,
    color: "#ffa94d",
    bg: "#fffbf0",
  },
];

const UNLOCK_BENEFITS = [
  "Complete skin health score (100+ markers)",
  "Your personalized anti-aging routine",
  "Product recommendations matched to your skin",
  "Projected skin in 5, 10 & 15 years with Bloom",
];

export default function SkinAgePage() {
  const [notified, setNotified] = useState(false);

  async function handleNotify() {
    if ("Notification" in window) {
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        new Notification("Bloom — Your future skin is ready", {
          body: "See how your skin will look in 15 years. Open Bloom now.",
          icon: "/favicon.ico",
        });
      }
    }
    setNotified(true);
  }

  return (
    <PhoneFrame>
      <div className="flex flex-col overflow-y-auto" style={{ minHeight: "100dvh", background: "#fff" }}>

        {/* ── Offer banner ── */}
        <div
          className="w-full py-2.5 px-4 flex items-center justify-center gap-2 shrink-0"
          style={{ background: "linear-gradient(90deg, #ff6b4a 0%, #ffa94d 100%)" }}
        >
          <SparklesIcon className="h-3.5 w-3.5 text-white" />
          <p className="text-[12px] font-semibold text-white tracking-wide">
            Your AI skin analysis is processing
          </p>
        </div>

        {/* ── Header ── */}
        <motion.header
          className="px-5 pt-7 pb-1 shrink-0"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase" style={{ color: "#9a9a9d" }}>
            Bloom · Skin Age
          </p>
          <h1
            className="mt-1 text-[26px] font-bold leading-tight bg-gradient-to-r from-[#FF6B4A] to-[#FFA94D] bg-clip-text"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            Your Skin Future
          </h1>
          <p className="text-[14px] mt-0.5" style={{ color: "#6b7280" }}>
            See what your skin looks like in 15 years
          </p>
        </motion.header>

        {/* ── Face comparison ── */}
        <motion.div
          className="px-4 pt-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <FaceComparison
            nowSrc={PHOTOS.now}
            goodSrc={PHOTOS.good}
            badSrc={PHOTOS.bad}
            locked={true}
            skinAge={SKIN_AGE}
            realAge={REAL_AGE}
          />
        </motion.div>

        {/* ── Aging pace ── */}
        <motion.section
          className="mx-4 mt-4 rounded-3xl px-5 py-4"
          style={{ background: "#f5f5f5" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <AgingBar pace={AGING_PACE} />
        </motion.section>

        {/* ── Countdown ── */}
        <motion.section
          className="mx-4 mt-3 rounded-3xl px-5 py-4 flex flex-col items-center"
          style={{ background: "#fff8f4", border: "1px solid rgba(250,129,6,0.14)" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <Countdown />
        </motion.section>

        {/* ── Detected signals ── */}
        <motion.section
          className="mx-4 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          <div className="flex items-center gap-2 mb-3 px-1">
            <ShieldIcon className="h-3.5 w-3.5" style={{ color: "#9a9a9d" }} />
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase" style={{ color: "#9a9a9d" }}>
              Detected signals
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {SIGNALS.map((item, i) => (
              <motion.div
                key={item.label}
                className="rounded-[20px] px-4 py-3.5"
                style={{ background: item.bg, border: `1px solid ${item.color}20` }}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2 + i * 0.1 }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{ background: `${item.color}18`, color: item.color }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[13px] font-semibold" style={{ color: "#18212d" }}>{item.label}</p>
                      <p className="text-[11px] mt-0.5" style={{ color: "#9a9a9d" }}>{item.zone}</p>
                    </div>
                  </div>
                  <span
                    className="mt-0.5 shrink-0 text-[10px] font-bold tracking-wider px-2.5 py-1 rounded-full"
                    style={{ background: `${item.color}18`, color: item.color }}
                  >
                    {item.severity}
                  </span>
                </div>

                {/* Severity bar */}
                <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: `${item.color}20` }}>
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, ${item.color}99, ${item.color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.score}%` }}
                    transition={{ delay: 2.2 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── What you unlock ── */}
        <motion.section
          className="mx-4 mt-4 rounded-3xl px-5 py-4"
          style={{ background: "#f5f5f5" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
        >
          <div className="flex items-center gap-2 mb-3">
            <SparklesIcon className="h-3.5 w-3.5" style={{ color: "#fa8106" }} />
            <p className="text-[12px] font-bold tracking-[0.14em] uppercase" style={{ color: "#9a9a9d" }}>
              Unlocks in 3 days
            </p>
          </div>
          <div className="flex flex-col gap-2.5">
            {UNLOCK_BENEFITS.map((benefit, i) => (
              <motion.div
                key={benefit}
                className="flex items-start gap-3"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.6 + i * 0.08 }}
              >
                <div
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ background: "linear-gradient(135deg, #ff6b4a, #ffa94d)" }}
                >
                  <CheckIcon className="h-2.5 w-2.5 text-white" />
                </div>
                <p className="text-[13px] leading-snug" style={{ color: "#18212d" }}>{benefit}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ── Social proof ── */}
        <motion.div
          className="mx-4 mt-3 rounded-2xl px-4 py-3 flex items-center gap-3"
          style={{ background: "#fff", border: "1px solid #e5e5e5" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3 }}
        >
          <div className="flex -space-x-2">
            {["/user3-now.png", "/user4-now.png", "/user5-now.png"].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="h-8 w-8 rounded-full object-cover object-top border-2 border-white"
              />
            ))}
          </div>
          <p className="text-[12px]" style={{ color: "#6b7280" }}>
            <span style={{ color: "#18212d", fontWeight: 600 }}>3M+ face scans</span> analyzed worldwide
          </p>
        </motion.div>

        {/* ── CTA ── */}
        <motion.div
          className="mx-4 mt-4 mb-8 flex flex-col gap-2.5"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2 }}
        >
          <PrimaryButton onClick={handleNotify} disabled={notified}>
            {notified ? "✓ We'll notify you in 3 days" : "🔔  Notify me when ready"}
          </PrimaryButton>
          <p className="text-center text-[11px] leading-relaxed" style={{ color: "#9a9a9d" }}>
            Your full anti-aging routine + skin projection unlocks in 3 days.
          </p>
        </motion.div>

      </div>
    </PhoneFrame>
  );
}
