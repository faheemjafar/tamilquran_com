import type { NextRequest } from "next/server";
import { getAyaCount } from "@/lib/arabic";
import { getSuras, getVerses } from "@/lib/db";

export const dynamic = "force-dynamic";

const MAX_REFS = 200;

export type VerseSummary = { sura: number; aya: number; name: string; text: string | null };

export async function GET(request: NextRequest) {
  const refs = (request.nextUrl.searchParams.get("refs") ?? "")
    .split(",")
    .slice(0, MAX_REFS)
    .map((r) => r.split(":").map(Number) as [number, number])
    .filter(([sura, aya]) => Number.isInteger(aya) && aya >= 1 && aya <= getAyaCount(sura));
  const [suras, rows] = await Promise.all([getSuras(), getVerses(refs)]);
  const text = new Map(rows.map((r) => [`${r.sura}:${r.aya}`, r.text]));
  const verses: VerseSummary[] = refs.map(([sura, aya]) => ({
    sura,
    aya,
    name: suras[sura - 1]?.ta ?? "",
    text: text.get(`${sura}:${aya}`) ?? null,
  }));
  return Response.json(verses, { headers: { "X-Robots-Tag": "noindex" } });
}
