"use client";

import Link from "next/link";
import { LAST_READ_KEY, type LastRead, useStored } from "@/lib/clientStore";

export function ContinueReading() {
  const raw = useStored(LAST_READ_KEY);
  if (!raw) return null;
  let last: LastRead;
  try {
    last = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Number.isInteger(last?.sura) || !Number.isInteger(last?.aya)) return null;
  return (
    <Link
      href={`/sura/${last.sura}#aya-${last.aya}`}
      className="mt-3 inline-block rounded-full border border-gold/50 bg-gold-soft px-4 py-2 text-sm font-medium transition hover:opacity-90 sm:py-1.5"
    >
      தொடர்ந்து வாசிக்க · {last.name} {last.sura}:{last.aya}
    </Link>
  );
}
