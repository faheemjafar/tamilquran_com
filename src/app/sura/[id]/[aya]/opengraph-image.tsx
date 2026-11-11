import { getAyaCount } from "@/lib/arabic";
import { OG_SIZE, ogCard } from "@/lib/og";
import { SITE_NAME_EN } from "@/lib/site";

export const alt = SITE_NAME_EN;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ id: string; aya: string }> }) {
  const p = await params;
  const sura = Number(p.id), aya = Number(p.aya);
  const valid = Number.isInteger(aya) && aya >= 1 && aya <= getAyaCount(sura);
  return ogCard(valid ? `Quran ${sura}:${aya}` : undefined);
}
