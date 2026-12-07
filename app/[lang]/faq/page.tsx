import type { Lang } from "@/lib/data";
import { FAQ, t } from "@/lib/i18n";

export default async function Faq({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <section className="wrap section narrow">
      <h1>{t(lang, "faqTitle")}</h1>
      {FAQ[lang].map((f) => (
        <details key={f.q} className="faq">
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
