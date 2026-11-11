"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { VerseSummary } from "@/app/api/verses/route";
import { toggleBookmark, useBookmarks } from "@/lib/clientStore";

export function BookmarkList() {
  const refs = useBookmarks();
  const [verses, setVerses] = useState<Record<string, VerseSummary>>({});
  const [failed, setFailed] = useState(false);
  const key = refs.join(",");

  useEffect(() => {
    if (!key) return;
    let stale = false;
    fetch(`/api/verses?refs=${encodeURIComponent(key)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((list: VerseSummary[]) => {
        if (stale) return;
        setFailed(false);
        setVerses(Object.fromEntries(list.map((v) => [`${v.sura}:${v.aya}`, v])));
      })
      .catch(() => !stale && setFailed(true));
    return () => {
      stale = true;
    };
  }, [key]);

  if (!refs.length)
    return (
      <p className="mt-8 text-center text-muted">
        இன்னும் எந்த வசனமும் சேமிக்கப்படவில்லை. வாசிக்கும்போது வசனத்தின் மேலுள்ள சேமிப்புக் குறியை அழுத்துங்கள்.
      </p>
    );

  const sorted = refs
    .map((ref) => ({ ref, sura: Number(ref.split(":")[0]), aya: Number(ref.split(":")[1]) }))
    .sort((a, b) => a.sura - b.sura || a.aya - b.aya);

  return (
    <>
      {failed && <p className="mt-4 text-sm text-muted">வசனங்களை ஏற்ற முடியவில்லை; இணைப்புகள் மட்டும் காட்டப்படுகின்றன.</p>}
      <ul className="mt-2 divide-y divide-line">
        {sorted.map(({ ref, sura, aya }) => {
          const v = verses[ref];
          return (
            <li key={ref} className="py-4">
              <div className="flex items-center justify-between gap-3">
                <Link
                  href={`/sura/${sura}/${aya}`}
                  className="text-sm font-medium tabular-nums text-accent hover:underline"
                >
                  {v?.name} {ref}
                </Link>
                <button
                  type="button"
                  onClick={() => toggleBookmark(ref)}
                  className="rounded-md px-2 py-1 text-xs text-muted transition hover:bg-soft hover:text-fg"
                >
                  நீக்கு
                </button>
              </div>
              {v?.text && (
                <p className="verse mt-1.5 !text-lg text-verse-fg" lang="ta">
                  {v.text}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
