import mysql from "mysql2/promise";
import { unstable_cache } from "next/cache";
import { getAyaCount, TOTAL_AYAT } from "./arabic";
import { isSuraId, SURA_COUNT, type SuraMeta } from "./suras";

const REVALIDATE = 60;

declare global {
  var __pool: mysql.Pool | undefined;
}

function pool(): mysql.Pool {
  if (!globalThis.__pool) {
    const uri = process.env.DATABASE_URL;
    if (!uri) throw new Error("DATABASE_URL is not set");
    globalThis.__pool = mysql.createPool({ uri, charset: "utf8mb4", connectionLimit: 5 });
  }
  return globalThis.__pool;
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
  ongoingSuras: number;
  suras: SuraProgress[];
  updatedAt: string | null;
};

export const getSuras = unstable_cache(
  async (): Promise<SuraMeta[]> => {
    const [rows] = await pool().query<mysql.RowDataPacket[]>(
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

export const getProgress = unstable_cache(
  async (): Promise<Progress> => {
    const [rows] = await pool().query<mysql.RowDataPacket[]>(
      `SELECT sura, COUNT(*) AS done, MAX(aya) AS lastDone
       FROM faheem_translation GROUP BY sura`,
    );
    const [[meta]] = await pool().query<mysql.RowDataPacket[]>(
      "SELECT MAX(updated_at) AS updatedAt FROM faheem_translation",
    );
    const bySura = new Map(rows.map((r) => [Number(r.sura), r]));
    const suras: SuraProgress[] = [];
    let doneAyat = 0, completedSuras = 0, ongoingSuras = 0;
    for (let id = 1; id <= SURA_COUNT; id++) {
      const total = getAyaCount(id);
      const r = bySura.get(id);
      const done = r ? Number(r.done) : 0;
      const status: SuraStatus = done === 0 ? "pending" : done >= total ? "completed" : "ongoing";
      if (status === "completed") completedSuras++;
      if (status === "ongoing") ongoingSuras++;
      doneAyat += done;
      suras.push({ id, total, done, lastDone: r ? Number(r.lastDone) : 0, status });
    }
    return {
      totalAyat: TOTAL_AYAT,
      doneAyat,
      percent: (doneAyat / TOTAL_AYAT) * 100,
      completedSuras,
      ongoingSuras,
      suras,
      updatedAt: meta?.updatedAt ? new Date(meta.updatedAt).toISOString() : null,
    };
  },
  ["progress"],
  { revalidate: REVALIDATE, tags: ["translation"] },
);

export const getSuraTranslation = unstable_cache(
  async (sura: number): Promise<Record<number, string>> => {
    const [rows] = await pool().query<mysql.RowDataPacket[]>(
      "SELECT aya, text FROM faheem_translation WHERE sura = ? ORDER BY aya",
      [sura],
    );
    return Object.fromEntries(rows.map((r) => [Number(r.aya), String(r.text)]));
  },
  ["sura-translation"],
  { revalidate: REVALIDATE, tags: ["translation"] },
);

export const getVerseTranslation = unstable_cache(
  async (sura: number, aya: number): Promise<string | null> => {
    const [rows] = await pool().query<mysql.RowDataPacket[]>(
      "SELECT text FROM faheem_translation WHERE sura = ? AND aya = ?",
      [sura, aya],
    );
    return rows[0] ? String(rows[0].text) : null;
  },
  ["verse-translation"],
  { revalidate: REVALIDATE, tags: ["translation"] },
);
