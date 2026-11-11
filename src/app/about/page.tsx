import type { Metadata } from "next";
import Link from "next/link";
import { getProgress } from "@/lib/db";
import { SITE_NAME, TRANSLATOR } from "@/lib/site";
import { SURA_COUNT } from "@/lib/suras";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "இந்த மொழிபெயர்ப்பு பற்றி",
  description: `${SITE_NAME}: ${TRANSLATOR.ta} (${TRANSLATOR.en}) அவர்களின் திருக்குர்ஆன் தமிழ் மொழிபெயர்ப்பு பற்றி.`,
  alternates: { canonical: "/about" },
};

const TAMIL_SOURCES = [
  "பீ. ஜைனுலாப்தீன்",
  "ஜான் டிரஸ்ட் (Jan Trust)",
  "இஸ்லாமிய நிறுவனம் அறக்கட்டளை",
  "மன்னர் பஹத் வளாகம்",
  "முஃப்தி உமர் ஷரீப் காசிமி",
];

const ENGLISH_SOURCES = [
  "Saheeh International",
  "Hilali & Khan",
  "Abdullah Yusuf Ali",
  "Marmaduke Pickthall",
  "Talal Itani (Clear Quran)",
];

export default async function AboutPage() {
  const p = await getProgress();
  return (
    <article className="prose-custom mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <p className="text-xs text-muted">எம்மைப்பற்றி</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">இந்த மொழிபெயர்ப்பு பற்றி</h1>

      <section className="mt-8 space-y-4 text-justify leading-relaxed">
        <p>
          தமிழில் ஏற்கனவே பல பிரபலமான மொழிபெயர்ப்புக்கள் உள்ளன. எனவே இன்னொரு புதிய
          மொழிபெயர்ப்புக்கான தேவை என்ன என்று உங்களில் சிலருக்குத் தோன்றலாம். ஆனால் நான் இந்த
          மொழிபெயர்ப்பை உருவாக்குவதற்கு முன் தமிழில் உள்ள பல மொழிபெயர்ப்புக்களை ஆய்வுக்கு
          உட்படுத்தினேன். அவற்றில் நான் பார்த்த மிகப்பெரிய குறை என்னவென்றால், அவை பாமர
          மக்களும், முஸ்லிம் அல்லாத மக்களும் வாசித்துப் புரிந்து கொள்ளும் அளவுக்குத் தமிழில் எளிய
          மொழிநடையில் இல்லை. சில மொழிபெயர்ப்புக்கள் வாசகர்களுக்கு மிகவும் அந்நியமாகத்
          தோன்றலாம். காரணம் அவற்றின் மொழிநடையும், மொழிபெயர்ப்பில் கையாளப்பட்டுள்ள சொற்களும்
          மிகவும் அந்நியமாகவும், அன்றாடப் பயன்பாட்டில் பெரிதாகக் கையாளப்படாததாகவும், பாமர
          மக்கள் புரிந்து கொள்ள சற்று சிரமமாகவும் இருக்கின்றன.
        </p>
        <p>
          சில மொழிபெயர்ப்புகள் எளிய மொழிநடையுடன் அமைந்திருந்தாலும், அவற்றின் சில
          வசனங்களுக்கான மொழிபெயர்ப்புகள் திருக்குர்ஆன் வசனங்களின் சரியான அர்த்தத்திலிருந்து
          விலகி நிற்கின்றன.
        </p>
        <p>
          இவற்றைக் கருத்திற்கொண்டு தமிழில் ஒரு சிறந்த திருக்குர்ஆன் மொழிபெயர்ப்பை உருவாக்க
          வேண்டும் என்ற எண்ணம் எனக்குத் தோன்றியது. அல்லாஹ்வின் அருளால் இந்தக் கடினமான பணியை
          நான் தொடங்கியுள்ளேன். அல்ஹம்துலில்லாஹ். இதனைப் பூரணப்படுத்தவும், இதன்
          குறைநிறைகளைத் திருத்தி தமிழ் மொழிபேசும் அனைத்து வாசகர்களும் வாசித்துப் பயன் பெறும்
          ஒரு சிறந்த மொழிபெயர்ப்பாக இதனை உருவாக்கிடவும் எல்லாம் வல்ல அல்லாஹ் எனக்கு உதவி
          செய்வானாக.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-elev p-5 sm:p-6">
        <h2 className="text-lg font-semibold">மொழிபெயர்ப்பாளர்</h2>
        <p className="mt-2 text-2xl font-semibold">{TRANSLATOR.ta}</p>
        <p className="text-muted">{TRANSLATOR.en}</p>
      </section>

      <section className="mt-10 space-y-4 text-justify leading-relaxed">
        <h2 className="text-lg font-semibold">மொழிபெயர்ப்புப் பணி</h2>
        <p>
          நான் சூரத்துல் பாத்திஹாவில் இருந்து ஒவ்வொரு அத்தியாயமாக மொழிபெயர்த்து வருகிறேன்.
          ஒவ்வொரு வசனத்தையும் மொழிபெயர்த்த பின்னர் அவற்றை மறு ஆய்வுக்கு உட்படுத்தி, அந்த
          வசனங்கள் அருளப்பட்ட பின்னணியில் இடம்பெற்றிருக்கும் நிகழ்வுகளையும், அந்த வசனம் சார்ந்த
          விளக்கங்களையும் ஆராய்கிறேன். அத்தோடு மட்டுமல்லாமல், எனது மொழிபெயர்ப்பை சில தமிழ்,
          ஆங்கில மொழிபெயர்ப்புகளின் வசன நடையுடன் ஒப்பிட்டுச் சரிபார்த்த பின்னரே எனது
          மொழிபெயர்ப்பில் இணைக்கிறேன்.
        </p>
        <p>
          அரபு மூலத்தில் இல்லாத எதையும் சேர்க்காமலும், இருப்பதை விட்டுவிடாமலும், இன்றைய எளிய
          தமிழில் பொருளைச் சொல்வதே இலக்காகும். சில வசனங்களின் பொருள் சாதாரண மக்களுக்குப்
          புரியாமல் இருக்கலாம். எனவே அவ்வாறான இடங்களில் விளக்கத்திற்காகத் தேவைப்படும் ஒரு சில
          சொற்கள் மட்டும் ( ) அடைப்புக்குறிக்குள் தரப்படுகின்றன. அடைப்புக்குறிக்குள் தரப்பட்டவை
          திருக்குர்ஆன் அரபு மூலத்தில் இடம்பெறாதவை; மேலதிக விளக்கத்திற்காக வேண்டியே அவை
          பயன்படுத்தப்பட்டுள்ளன.
        </p>
        <p>
          எனது இந்த மொழிபெயர்ப்பு பூரணமானது என்று நான் சொல்ல மாட்டேன். மனிதன் என்ற ரீதியில்
          எனது சிந்தனைக்கும், விளக்கத்திற்கும் உட்பட்டு எனது இந்தப் பணி அமைந்துள்ளது. இதன்
          குறைநிறைகளைச் சுட்டிக்காட்டுவது வாசகர்களாகிய நீங்கள் செய்யக்கூடிய மாபெரும் உதவியாகும்.
        </p>
        <p>
          இதனை வாசிக்கும் நீங்களும் எனக்காக அல்லாஹ்விடம் துஆ செய்யுமாறு உங்களைப் பணிவன்புடன்
          வேண்டிக் கொள்கிறேன்.
        </p>
      </section>

      <section className="mt-10 space-y-4 text-justify leading-relaxed">
        <h2 className="text-lg font-semibold">தற்போதைய நிலை</h2>
        <p>
          இதுவரை {p.doneAyat.toLocaleString("en-IN")} / {p.totalAyat.toLocaleString("en-IN")} வசனங்கள் (
          {p.percent.toFixed(1)}%) மொழிபெயர்க்கப்பட்டுள்ளன; {SURA_COUNT} அத்தியாயங்களில்{" "}
          {p.completedSuras} நிறைவுற்றுள்ளன. அத்தியாயங்கள் வரிசைப்படி, ஒவ்வொரு வசனமாக
          மொழிபெயர்க்கப்படுகின்றன. புதிய வசனங்கள் சேர்க்கப்பட்டவுடன் இந்தத் தளத்தில் தானாகவே
          தோன்றும், இன்ஷா அல்லாஹ்.
        </p>
        <p>
          <Link href="/" className="font-medium text-accent underline-offset-4 hover:underline">
            அத்தியாயங்களின் பட்டியலுக்குத் திரும்ப
          </Link>
        </p>
      </section>

      <section className="mt-10 space-y-5 text-sm leading-relaxed text-muted">
        <h2 className="text-base font-semibold text-fg">மூலங்களும் நன்றியும்</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <h3 className="font-semibold text-fg">ஆய்வுக்குப் பயன்படுத்திய தமிழ் மொழிபெயர்ப்புகள்</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {TAMIL_SOURCES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-fg">ஆய்வுக்குப் பயன்படுத்திய ஆங்கில மொழிபெயர்ப்புகள்</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {ENGLISH_SOURCES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <p>
          அரபு மூலமும் எழுத்துருவும் (உஸ்மானி எழுத்து, ஹஃப்ஸ் ரிவாயத்):{" "}
          <a href="https://qurancomplex.gov.sa/en/techquran/dev/" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            King Fahd Glorious Quran Printing Complex
          </a>
          , மதீனா முனவ்வரா. தமிழ் எழுத்துருக்கள்: Noto Sans Tamil, Mukta Malar.
        </p>
      </section>
    </article>
  );
}
