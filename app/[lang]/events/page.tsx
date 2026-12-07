import RequestForm from "@/components/RequestForm";
import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Events({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <section className="wrap section narrow">
      <h1>{t(lang, "eventsTitle")}</h1>
      <p className="lead">{t(lang, "eventsLead")}</p>
      <RequestForm lang={lang} kind="event" />
    </section>
  );
}
