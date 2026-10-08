import type { Metadata, Viewport } from "next";
import { Amiri, Noto_Sans_Tamil, Noto_Serif_Tamil } from "next/font/google";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import "./globals.css";

const tamilSans = Noto_Sans_Tamil({
  variable: "--font-tamil-sans",
  subsets: ["tamil", "latin"],
  display: "swap",
});

const tamilSerif = Noto_Serif_Tamil({
  variable: "--font-tamil-serif",
  subsets: ["tamil", "latin"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

const arabic = localFont({
  src: "../fonts/AlQalam.ttf",
  variable: "--font-alqalam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: SITE_TAGLINE,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "ta_IN" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f0" },
    { media: "(prefers-color-scheme: dark)", color: "#121715" },
  ],
};

const THEME_INIT = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark");var f=localStorage.getItem("fontScale");if(f)document.documentElement.style.setProperty("--verse-size",f+"rem");var a=localStorage.getItem("arabicScale");if(a)document.documentElement.style.setProperty("--arabic-size",a+"rem");}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ta"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${tamilSans.variable} ${tamilSerif.variable} ${arabic.variable} ${amiri.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
