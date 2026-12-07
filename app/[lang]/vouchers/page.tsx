import RequestForm from "@/components/RequestForm";
import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Vouchers({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <section className="wrap section narrow">
      <h1>{t(lang, "voucherTitle")}</h1>
      <p className="lead">{t(lang, "voucherLead")}</p>
      <RequestForm lang={lang} kind="voucher" />
    </section>
  );
}
