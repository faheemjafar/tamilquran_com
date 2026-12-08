import type { Metadata, Viewport } from "next";
import { Amiri, Mukta_Malar, Noto_Sans_Tamil } from "next/font/google";
import localFont from "next/font/local";
import { StatCounter } from "@statcounter/nextjs";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AudioBar } from "@/components/AudioBar";
import { InlineScript } from "@/components/InlineScript";
import { SITE_NAME, SITE_TAGLINE, SITE_TITLE, SITE_URL } from "@/lib/site";
import "./globals.css";

const tamilSans = Noto_Sans_Tamil({
  variable: "--font-tamil-sans",
  subsets: ["tamil", "latin"],
  display: "swap",
});

const tamilVerse = Mukta_Malar({
  variable: "--font-tamil-verse",
  subsets: ["tamil", "latin"],
  weight: ["400", "500"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

const arabic = localFont({
  src: "../fonts/UthmanicHafs18.ttf",
  variable: "--font-uthmani",
  display: "block",
});

const suraNames = localFont({
  src: "../fonts/SuraNames.woff2",
  variable: "--font-sura-names",
  display: "block",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s | ${SITE_TITLE}` },
  description: SITE_TAGLINE,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "ta_IN" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#faf7f0",
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark");var f=localStorage.getItem("verseScale");if(f>1.25)document.documentElement.style.setProperty("--verse-size",f+"rem");var a=localStorage.getItem("arabicScale2");if(a>2.1)document.documentElement.style.setProperty("--arabic-size",a+"rem");var r=localStorage.getItem("readMode");if(r)document.documentElement.dataset.read=r;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ta"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${tamilSans.variable} ${tamilVerse.variable} ${arabic.variable} ${amiri.variable} ${suraNames.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={THEME_INIT} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <a
          href="#main"
          className="sr-only rounded-md bg-accent px-3 py-2 text-sm text-accent-fg focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50"
        >
          உள்ளடக்கத்திற்குச் செல்
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">{children}</main>
        <SiteFooter />
        <AudioBar />
        <StatCounter project_id={13366361} security_code="b2c1e800" />
      </body>
    </html>
  );
}
