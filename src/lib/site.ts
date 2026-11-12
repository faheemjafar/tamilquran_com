export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://tamilquran.com";
export const SITE_NAME = "TamilQuran.com";
export const SITE_TITLE = `${SITE_NAME} - தமிழ் குர்ஆன்`;
export const SITE_NAME_EN = "Tamil Quran";
export const SITE_TAGLINE = "இலகு தமிழில் திருக்குர்ஆன் மொழிபெயர்ப்பு";
export const TRANSLATOR = { ta: "பஹீம் ஜாபர்", en: "Faheem Jafar" };

const REPORT_FORM_URL =
  process.env.NEXT_PUBLIC_REPORT_FORM_URL ??
  "https://docs.google.com/forms/d/e/1FAIpQLScYTNmHCy3EAtzW_6KPPfIom39M35HlFyg1wWL0poaPkI8tjg/viewform";
const REPORT_FORM_VERSE_ENTRY = process.env.NEXT_PUBLIC_REPORT_FORM_VERSE_ENTRY ?? "entry.1081886872";

export function reportUrl(sura: number, aya: number): string | null {
  if (!REPORT_FORM_URL) return null;
  if (!REPORT_FORM_VERSE_ENTRY) return REPORT_FORM_URL;
  const url = new URL(REPORT_FORM_URL);
  url.searchParams.set("usp", "pp_url");
  url.searchParams.set(REPORT_FORM_VERSE_ENTRY, `${sura}:${aya}`);
  return url.toString();
}
