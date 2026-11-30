import { Pool } from "pg";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import DAILY_VERSES from "@/data/daily_verses.json";
import { getAyaCount, TOTAL_AYAT } from "./arabic";
import { isSuraId, SURA_COUNT, type SuraMeta } from "./suras";

declare global {
  var __pool: Pool | undefined;
}

function pool(): Pool {
  if (!globalThis.__pool) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL is not set");
    globalThis.__pool = new Pool({
      connectionString,
      max: 5,
      idleTimeoutMillis: 30000,
      keepAlive: true,
      connectionTimeoutMillis: process.env.NODE_ENV === "development" ? 20000 : 5000,
    });
    globalThis.__pool.on("error", (e) => console.error("pg pool error", e));
  }
  return globalThis.__pool;
}

const STALE = new Set(["ECONNRESET", "EPIPE", "57P01"]);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Row = Record<string, any>;

async function query(sql: string, values?: unknown[]): Promise<[Row[]]> {
  for (let attempt = 1; ; attempt++) {
    try {
      return [(await pool().query<Row>(sql, values)).rows];
    } catch (e) {
      if (attempt === 3 || !STALE.has((e as { code?: string }).code ?? "")) throw e;
    }
  }
}

export type SuraStatus = "completed" | "ongoing" | "pending";

export type SuraProgress = {
  id: number;
  total: number;
  done: number;
  lastDone: number;
  status: SuraStatus;
};

export type Progress = {
  totalAyat: number;
  doneAyat: number;
  percent: number;
  completedSuras: number;
  suras: SuraProgress[];
  updatedAt: string | null;
  latest: { sura: number; aya: number } | null;
};

export const getSuras = unstable_cache(
  async (): Promise<SuraMeta[]> => {
    const [rows] = await query(
      "SELECT id, arabic, english, tamil, meaning, place FROM sura_names ORDER BY id",
    );
    return rows.map((r) => ({
      id: Number(r.id),
      ar: String(r.arabic),
      en: String(r.english),
      ta: String(r.tamil),
      meaning: String(r.meaning),
      place: r.place as SuraMeta["place"],
    }));
  },
  ["sura-names"],
  { revalidate: 3600, tags: ["suras"] },
);

export async function getSuraMeta(id: number): Promise<SuraMeta | undefined> {
  if (!isSuraId(id)) return undefined;
  return (await getSuras()).find((s) => s.id === id);
}

export const getProgress = cache(async (): Promise<Progress> => {
  const [rows] = await query(
    `SELECT sura, COUNT(*) AS done, MAX(aya) AS "lastDone", MAX(updated_at) AS "updatedAt"
     FROM faheem_translation GROUP BY sura`,
  );
  const bySura = new Map(rows.map((r) => [Number(r.sura), r]));
  const suras: SuraProgress[] = [];
  let doneAyat = 0, completedSuras = 0, updatedAt = 0;
  let latest: Progress["latest"] = null;
  for (let id = 1; id <= SURA_COUNT; id++) {
    const total = getAyaCount(id);
    const r = bySura.get(id);
    const done = r ? Number(r.done) : 0;
    const t = r?.updatedAt ? new Date(r.updatedAt).getTime() : 0;
    if (r && t >= updatedAt) {
      updatedAt = t;
      latest = { sura: id, aya: Number(r.lastDone) };
    }
    const status: SuraStatus = done === 0 ? "pending" : done >= total ? "completed" : "ongoing";
    if (status === "completed") completedSuras++;
    doneAyat += done;
    suras.push({ id, total, done, lastDone: r ? Number(r.lastDone) : 0, status });
  }
  return {
    totalAyat: TOTAL_AYAT,
    doneAyat,
    percent: (doneAyat / TOTAL_AYAT) * 100,
    completedSuras,
    suras,
    updatedAt: updatedAt ? new Date(updatedAt).toISOString() : null,
    latest,
  };
});

export async function getTranslatedVerses(): Promise<{ sura: number; aya: number; updatedAt: Date }[]> {
  const [rows] = await query(
    "SELECT sura, aya, updated_at FROM faheem_translation ORDER BY sura, aya",
  );
  return rows.map((r) => ({ sura: Number(r.sura), aya: Number(r.aya), updatedAt: new Date(r.updated_at) }));
}

export async function getSuraTranslation(sura: number): Promise<Record<number, string>> {
  const [rows] = await query(
    "SELECT aya, text FROM faheem_translation WHERE sura = $1 ORDER BY aya",
    [sura],
  );
  return Object.fromEntries(rows.map((r) => [Number(r.aya), String(r.text)]));
}

export const getVerseTranslation = cache(async (sura: number, aya: number): Promise<string | null> => {
  const [rows] = await query(
    "SELECT text FROM faheem_translation WHERE sura = $1 AND aya = $2",
    [sura, aya],
  );
  return rows[0] ? String(rows[0].text) : null;
});

export type VerseRow = { sura: number; aya: number; text: string };

const toVerseRow = (r: Row): VerseRow => ({
  sura: Number(r.sura),
  aya: Number(r.aya),
  text: String(r.text),
});

export async function getVerses(refs: [number, number][]): Promise<VerseRow[]> {
  if (!refs.length) return [];
  const [rows] = await query(
    `SELECT sura, aya, text FROM faheem_translation
     WHERE (sura, aya) IN (SELECT * FROM unnest($1::int[], $2::int[]))`,
    [refs.map((r) => r[0]), refs.map((r) => r[1])],
  );
  return rows.map(toVerseRow);
}

export async function getRecentVerses(limit: number): Promise<(VerseRow & { createdAt: Date })[]> {
  const [rows] = await query(
    `SELECT sura, aya, text, created_at FROM faheem_translation
     ORDER BY created_at DESC, sura DESC, aya DESC LIMIT $1`,
    [limit],
  );
  return rows.map((r) => ({ ...toVerseRow(r), createdAt: new Date(r.created_at) }));
}

// FNV-1a; used to give each verse a stable per-day sort key.
function hash(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
  return h >>> 0;
}

// A random verse per day from the curated list, limited to verses already translated.
// Falls back to any short translated verse while none of the list is translated.
export async function getDailyVerse(date: string): Promise<VerseRow | null> {
  const translated = await getVerses(DAILY_VERSES.map((k) => k.split(":").map(Number) as [number, number]));
  if (translated.length) {
    const score = (v: VerseRow) => hash(`${date}:${v.sura}:${v.aya}`);
    return translated.reduce((best, v) => (score(v) < score(best) ? v : best));
  }
  const [rows] = await query(
    `SELECT sura, aya, text FROM faheem_translation WHERE CHAR_LENGTH(text) <= 280
     ORDER BY MD5(CONCAT($1::text, ':', sura, ':', aya)) LIMIT 1`,
    [date],
  );
  return rows[0] ? toVerseRow(rows[0]) : null;
}
