export type Place = "makkah" | "madinah";

export type SuraMeta = {
  id: number;
  ar: string;
  en: string;
  ta: string;
  meaning: string;
  place: Place;
};

export const SURA_COUNT = 114;

export const PLACE_TA: Record<Place, string> = { makkah: "மக்கா", madinah: "மதீனா" };

export const SURA_IDS = Array.from({ length: SURA_COUNT }, (_, i) => i + 1);

export function isSuraId(id: number): boolean {
  return Number.isInteger(id) && id >= 1 && id <= SURA_COUNT;
}
