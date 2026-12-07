import Link from "next/link";
import { notFound } from "next/navigation";
import RoomList from "@/components/RoomList";
import { LANGS, RESORTS, type Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => Object.keys(RESORTS).map((slug) => ({ lang, slug })));
}

export default async function ResortPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  if (!(slug in RESORTS)) notFound();
  const r = RESORTS[slug as keyof typeof RESORTS];
  return (
    <section className="wrap section">
      <h1>{r.name[lang]}</h1>
      <p className="lead">{r.about[lang]}</p>
      <h2>{t(lang, "highlights")}</h2>
      <ul className="ticks">{r.highlights[lang].map((h) => (<li key={h}>{h}</li>))}</ul>
      <h2>{t(lang, "roomsHere")}</h2>
      <RoomList lang={lang} only={slug as keyof typeof RESORTS} />
      <p><Link className="btn" href={`/${lang}/book`}>{t(lang, "bookNow")}</Link></p>
    </section>
  );
}
