import { getRecentVerses, getSuras } from "@/lib/db";
import { SITE_TAGLINE, SITE_TITLE, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET() {
  const [suras, verses] = await Promise.all([getSuras(), getRecentVerses(30)]);
  const items = verses.map((v) => {
    const url = `${SITE_URL}/sura/${v.sura}/${v.aya}`;
    return `<item>
<title>${esc(`${suras[v.sura - 1]?.ta ?? ""} ${v.sura}:${v.aya}`)}</title>
<link>${url}</link>
<guid>${url}</guid>
<pubDate>${v.createdAt.toUTCString()}</pubDate>
<description>${esc(v.text)}</description>
</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>${esc(SITE_TITLE)}</title>
<link>${SITE_URL}</link>
<description>${esc(SITE_TAGLINE)}</description>
<language>ta</language>
${items.join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
