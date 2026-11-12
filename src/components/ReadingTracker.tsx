"use client";

import { useEffect } from "react";
import { LAST_READ_KEY, type LastRead } from "@/lib/clientStore";

const DWELL_MS = 15000;

export function ReadingTracker({ sura, name }: { sura: number; name: string }) {
  useEffect(() => {
    const visible = new Set<number>();
    let last: LastRead | null = null;
    let armed = false;
    try {
      armed = JSON.parse(localStorage.getItem(LAST_READ_KEY) ?? "null")?.sura === sura;
    } catch {}
    const save = () => last && localStorage.setItem(LAST_READ_KEY, JSON.stringify(last));
    const timer = setTimeout(() => {
      armed = true;
      save();
    }, DWELL_MS);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const aya = Number(e.target.id.slice(4));
          if (e.isIntersecting) visible.add(aya);
          else visible.delete(aya);
        }
        if (!visible.size) return;
        last = { sura, aya: Math.min(...visible), name };
        if (armed) save();
      },
      { rootMargin: "-112px 0px -50% 0px" },
    );
    document.querySelectorAll('article[id^="aya-"]').forEach((el) => io.observe(el));
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, [sura, name]);
  return null;
}
