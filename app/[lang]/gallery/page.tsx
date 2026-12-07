import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

const SLOTS = ["coxsbazar", "manikganj", "coxsbazar", "manikganj", "coxsbazar", "manikganj"];

export default async function Gallery({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <section className="wrap section">
      <h1>{t(lang, "galleryTitle")}</h1>
      <p className="notice">{t(lang, "galleryNote")}</p>
      <div className="grid three">
        {SLOTS.map((s, i) => (<div key={i} className="ph tall" data-resort={s} role="img" aria-label={`placeholder ${i + 1}`} />))}
      </div>
    </section>
  );
}
