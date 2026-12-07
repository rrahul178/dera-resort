import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/lib/data";
import { POLICIES, t } from "@/lib/i18n";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => Object.keys(POLICIES).map((slug) => ({ lang, slug })));
}

export default async function Policy({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang: l, slug } = await params;
  const lang = l as Lang;
  const p = POLICIES[slug]?.[lang];
  if (!p) notFound();
  return (
    <section className="wrap section narrow">
      <h1>{p.title}</h1>
      <p className="notice">{t(lang, "policyDraft")}</p>
      <ul className="ticks">{p.body.map((b) => (<li key={b}>{b}</li>))}</ul>
    </section>
  );
}
