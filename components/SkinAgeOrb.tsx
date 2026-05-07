"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  tx: number;
  ty: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const radius = 30 + Math.random() * 120;
    return {
      id: i,
      x: 50 + Math.cos(angle) * (radius / 2.8),
      y: 50 + Math.sin(angle) * (radius / 2.8),
      size: 1 + Math.random() * 2.5,
      duration: 3 + Math.random() * 5,
      delay: Math.random() * 4,
      tx: (Math.random() - 0.5) * 60,
      ty: -(20 + Math.random() * 80),
    };
  });
}

interface OrbProps {
  skinAge: number;
  realAge: number;
  revealed: boolean;
}

export function SkinAgeOrb({ skinAge, realAge, revealed }: OrbProps) {
  const [particles] = useState(() => generateParticles(40));
  const diff = skinAge - realAge;
  const diffLabel = diff > 0 ? `${diff.toFixed(1)} years older` : `${Math.abs(diff).toFixed(1)} years younger`;
  const diffColor = diff > 0 ? "#ffa94d" : "#4ade80";

  return (
    <div className="relative flex items-center justify-center" style={{ width: 300, height: 300 }}>
      {/* Outer glow ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          background: "radial-gradient(circle, rgba(250,129,6,0.12) 0%, rgba(255,107,74,0.06) 50%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Main orb */}
      <motion.div
        className="relative rounded-full overflow-hidden"
        style={{
          width: 260,
          height: 260,
          background: `
            radial-gradient(circle at 40% 35%, rgba(250,169,77,0.18) 0%, transparent 55%),
            radial-gradient(circle at 65% 70%, rgba(255,107,74,0.12) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, #1c0d00 0%, #110800 40%, #0a0501 70%, #070400 100%)
          `,
        }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        initial={{ scale: 0.6, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
      >
        {/* Rim glow */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            boxShadow: "inset 0 0 40px 8px rgba(250,129,6,0.2), inset 0 -20px 60px rgba(255,107,74,0.1)",
          }}
        />

        {/* Scan line */}
        <motion.div
          className="absolute left-0 right-0 h-[2px] pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(250,169,77,0.6), transparent)",
            top: 0,
          }}
          animate={{ top: ["0%", "105%"] }}
          transition={{ duration: 3.5, repeat: Infinity, repeatDelay: 2, ease: "linear" }}
        />

        {/* Particles */}
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: Math.random() > 0.5 ? "#ffa94d" : "#fa8106",
              animation: `particle-rise ${p.duration}s ${p.delay}s infinite ease-out`,
              "--tx": `${p.tx}px`,
              "--ty": `${p.ty}px`,
            } as React.CSSProperties}
          />
        ))}

        {/* Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <motion.p
            className="text-[11px] font-semibold tracking-[0.2em] uppercase"
            style={{ color: "rgba(255,255,255,0.5)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            Bloom Skin Age
          </motion.p>

          <motion.div
            className="flex items-baseline gap-1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
          >
            <span
              className="font-bold leading-none"
              style={{ fontSize: 64, color: "#f5f5f5", fontVariantNumeric: "tabular-nums" }}
            >
              {revealed ? skinAge.toFixed(1) : "??"}
            </span>
          </motion.div>

          <motion.p
            className="text-sm font-semibold"
            style={{ color: diffColor }}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: revealed ? 1 : 0, y: 0 }}
            transition={{ delay: 1.3 }}
          >
            {diffLabel}
          </motion.p>

          {!revealed && (
            <motion.p
              className="text-xs text-center px-6 leading-relaxed"
              style={{ color: "rgba(255,255,255,0.35)" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              Analyzing your skin...
            </motion.p>
          )}
        </div>
      </motion.div>

      {/* Outer ring border */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: 264,
          height: 264,
          border: "1px solid rgba(250,129,6,0.2)",
          boxShadow: "0 0 80px 30px rgba(250,129,6,0.12), 0 0 160px 80px rgba(255,107,74,0.06)",
        }}
      />
    </div>
  );
}
