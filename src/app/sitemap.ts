import type { MetadataRoute } from "next";
import { getProgress } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const progress = await getProgress();
  const suras = progress.suras
    .filter((s) => s.status !== "pending")
    .map((s) => ({ url: `${SITE_URL}/sura/${s.id}`, changeFrequency: "daily" as const, priority: 0.8 }));
  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    ...suras,
  ];
}
