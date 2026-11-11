"use client";

import { useEffect } from "react";
import { LAST_READ_KEY, type LastRead } from "@/lib/clientStore";

export function ReadingTracker({ sura, name }: { sura: number; name: string }) {
  useEffect(() => {
    const visible = new Set<number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const aya = Number(e.target.id.slice(4));
          if (e.isIntersecting) visible.add(aya);
          else visible.delete(aya);
        }
        if (!visible.size) return;
        const last: LastRead = { sura, aya: Math.min(...visible), name };
        localStorage.setItem(LAST_READ_KEY, JSON.stringify(last));
      },
      { rootMargin: "-112px 0px -50% 0px" },
    );
    document.querySelectorAll('article[id^="aya-"]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sura, name]);
  return null;
}
