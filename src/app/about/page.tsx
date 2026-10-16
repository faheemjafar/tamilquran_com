import type { Metadata } from "next";
import Link from "next/link";
import { getProgress } from "@/lib/db";
import { SITE_NAME, TRANSLATION_NAME, TRANSLATOR } from "@/lib/site";
import { SURA_COUNT } from "@/lib/suras";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "இந்த மொழிபெயர்ப்பு பற்றி",
  description: `${SITE_NAME}: ${TRANSLATOR.ta} (${TRANSLATOR.en}) அவர்களின் திருக்குர்ஆன் தமிழ் மொழிபெயர்ப்பு பற்றி.`,
};

export default async function AboutPage() {
  const p = await getProgress();
  return (
    <article className="prose-custom mx-auto max-w-2xl px-4 py-8 sm:py-10">
      <p className="text-xs text-muted">எம்மைப்பற்றி</p>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">இந்த மொழிபெயர்ப்பு பற்றி</h1>

      <section className="mt-8 space-y-4 leading-relaxed">
        <p>
          <strong>{SITE_NAME}</strong> என்பது திருக்குர்ஆனின் புதிய தமிழ் மொழிபெயர்ப்பான{" "}
          <strong>{TRANSLATION_NAME}</strong> வெளியிடப்படும் தளம். இதன் நோக்கம் மிக எளிமையானது:
          மார்க்கக் கல்வியோ அரபு மொழிப் பயிற்சியோ இல்லாத ஒரு சாதாரண தமிழ் வாசகர், குர்ஆன்
          உண்மையில் என்ன சொல்கிறது என்பதைத் தெளிவாகப் புரிந்துகொள்ள வேண்டும்.
        </p>
        <p>
          மொழிபெயர்ப்பு அரபு மூலத்திலிருந்து நேரடியாக, வசனம் வசனமாகச் செய்யப்படுகிறது.
          ஒவ்வொரு வசனமும் பல தமிழ், ஆங்கில மொழிபெயர்ப்புகளுடன் ஒப்பிட்டுச் சரிபார்க்கப்பட்ட
          பின்னரே இங்கு சேர்க்கப்படுகிறது. அரபு மூலத்தில் இல்லாத எதையும் சேர்க்காமலும்,
          இருப்பதை விட்டுவிடாமலும், இன்றைய எழுத்துத் தமிழில் பொருளைச் சொல்வதே இலக்கு.
          விளக்கத்திற்குத் தேவைப்படும் ஒரு சில சொற்கள் மட்டும் ( ) அடைப்புக்குறிக்குள்
          தரப்படுகின்றன.
        </p>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-elev p-5 sm:p-6">
        <h2 className="text-lg font-semibold">மொழிபெயர்ப்பாளர்</h2>
        <p className="mt-2 text-2xl font-semibold">{TRANSLATOR.ta}</p>
        <p className="text-muted">{TRANSLATOR.en}</p>
      </section>

      <section className="mt-10 space-y-4 leading-relaxed">
        <h2 className="text-lg font-semibold">தற்போதைய நிலை</h2>
        <p>
          இது தொடர்ந்து நடைபெற்று வரும் பணி. இதுவரை {p.doneAyat.toLocaleString("en-IN")} /{" "}
          {p.totalAyat.toLocaleString("en-IN")} வசனங்கள் ({p.percent.toFixed(1)}%) மொழிபெயர்க்கப்பட்டுள்ளன;{" "}
          {SURA_COUNT} அத்தியாயங்களில் {p.completedSuras} நிறைவுற்றுள்ளன. அத்தியாயங்கள்
          வரிசைப்படி, ஒவ்வொரு வசனமாக மொழிபெயர்க்கப்படுகின்றன. புதிய வசனங்கள்
          சேர்க்கப்பட்டவுடன் இந்தத் தளத்தில் தானாகவே தோன்றும், இன்ஷா அல்லாஹ்.
        </p>
        <p>
          <Link href="/" className="font-medium text-accent underline-offset-4 hover:underline">
            அத்தியாயங்களின் பட்டியலுக்குத் திரும்ப
          </Link>
        </p>
      </section>

      <section className="mt-10 space-y-3 text-sm leading-relaxed text-muted">
        <h2 className="text-base font-semibold text-fg">மூலங்களும் நன்றியும்</h2>
        <p>
          அரபு மூலமும் எழுத்துருவும் (உஸ்மானி எழுத்து, ஹஃப்ஸ் ரிவாயத்):{" "}
          <a href="https://qurancomplex.gov.sa/en/techquran/dev/" target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
            King Fahd Glorious Quran Printing Complex
          </a>
          , மதீனா முனவ்வரா. தமிழ் எழுத்துருக்கள்: Noto Sans Tamil, Mukta Malar.
        </p>
        <p>
          பிழைகளோ சிறந்த சொல் தேர்வுகளோ கண்ணில் பட்டால், வாசகர்கள் அவற்றைச் சுட்டிக்காட்டுவது
          இந்தப் பணிக்குப் பெரிதும் உதவும்.
        </p>
      </section>
    </article>
  );
}
