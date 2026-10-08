import raw from "@/data/arabic_uthmani.json";

type Raw = { sura: Record<string, { aya: Record<string, string> }> };
const ARABIC = raw as Raw;

// Taken from 1:1 so the diacritics match the prefix used in the other suras exactly.
export const BISMILLAH = ARABIC.sura["1"].aya["1"];

export function getAyaCount(sura: number): number {
  return Object.keys(ARABIC.sura[String(sura)]?.aya ?? {}).length;
}

export const TOTAL_AYAT = Object.values(ARABIC.sura).reduce(
  (n, s) => n + Object.keys(s.aya).length,
  0,
);

// Tanzil prefixes the Bismillah to verse 1 of every sura except 1 and 9;
// it is shown as a separate heading, so strip it from the verse text.
export function getArabicAya(sura: number, aya: number): string {
  const text = ARABIC.sura[String(sura)]?.aya[String(aya)] ?? "";
  if (aya === 1 && sura !== 1 && sura !== 9 && text.startsWith(BISMILLAH))
    return text.slice(BISMILLAH.length).trim();
  return text;
}

export function hasBismillahHeading(sura: number): boolean {
  return sura !== 1 && sura !== 9;
}
