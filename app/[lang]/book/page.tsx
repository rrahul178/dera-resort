import RequestForm from "@/components/RequestForm";
import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Book({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ room?: string }> }) {
  const lang = (await params).lang as Lang;
  const { room } = await searchParams;
  return (
    <section className="wrap section narrow">
      <h1>{t(lang, "book")}</h1>
      <RequestForm lang={lang} kind="booking" presetRoom={room} />
    </section>
  );
}
