"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "bloom_scan_ts";
const DELAY_MS = 3 * 24 * 60 * 60 * 1000;

export interface Countdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReady: boolean;
}

export function useCountdown(): Countdown {
  const [value, setValue] = useState<Countdown>({
    days: 3, hours: 0, minutes: 0, seconds: 0, isReady: false,
  });

  useEffect(() => {
    let ts = localStorage.getItem(STORAGE_KEY);
    if (!ts) {
      ts = String(Date.now());
      localStorage.setItem(STORAGE_KEY, ts);
    }
    const revealAt = parseInt(ts) + DELAY_MS;

    const tick = () => {
      const left = revealAt - Date.now();
      if (left <= 0) { setValue({ days: 0, hours: 0, minutes: 0, seconds: 0, isReady: true }); return; }
      setValue({
        days: Math.floor(left / 86400000),
        hours: Math.floor((left / 3600000) % 24),
        minutes: Math.floor((left / 60000) % 60),
        seconds: Math.floor((left / 1000) % 60),
        isReady: false,
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return value;
}
