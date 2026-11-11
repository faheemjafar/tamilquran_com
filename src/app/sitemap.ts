import type { MetadataRoute } from "next";
import { getTranslatedVerses } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const verses = await getTranslatedVerses();
  const suraUpdated = new Map<number, Date>();
  for (const v of verses) {
    const d = suraUpdated.get(v.sura);
    if (!d || v.updatedAt > d) suraUpdated.set(v.sura, v.updatedAt);
  }
  return [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.5 },
    ...[...suraUpdated].map(([sura, lastModified]) => ({
      url: `${SITE_URL}/sura/${sura}`,
      lastModified,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
    ...verses.map((v) => ({
      url: `${SITE_URL}/sura/${v.sura}/${v.aya}`,
      lastModified: v.updatedAt,
      priority: 0.6,
    })),
  ];
}
