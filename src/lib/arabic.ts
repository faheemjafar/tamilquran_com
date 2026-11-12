import raw from "@/data/arabic_hafs.json";

type Raw = { sura: Record<string, { aya: Record<string, string> }> };
const ARABIC = raw as Raw;

// 1:1 in the KFGQPC encoding, used for the Bismillah heading on the other suras.
export const BISMILLAH = ARABIC.sura["1"].aya["1"];

export const SAJDAH_MARK = "\u06E9";

export function getAyaCount(sura: number): number {
  return Object.keys(ARABIC.sura[String(sura)]?.aya ?? {}).length;
}

export const TOTAL_AYAT = Object.values(ARABIC.sura).reduce(
  (n, s) => n + Object.keys(s.aya).length,
  0,
);

export function getArabicAya(sura: number, aya: number): string {
  return ARABIC.sura[String(sura)]?.aya[String(aya)] ?? "";
}

// Verse number in Arabic-Indic digits; the HAFS font draws these inside the ayah ornament.
export function ayaMarker(aya: number): string {
  return String(aya).replace(/\d/g, (d) => String.fromCharCode(0x0660 + Number(d)));
}

export function hasBismillahHeading(sura: number): boolean {
  return sura !== 1 && sura !== 9;
}
