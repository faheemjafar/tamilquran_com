import { OG_SIZE, ogCard } from "@/lib/og";
import { SITE_NAME_EN } from "@/lib/site";

export const alt = SITE_NAME_EN;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard();
}
