import RoomList from "@/components/RoomList";
import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Rooms({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <section className="wrap section">
      <h1>{t(lang, "rooms")}</h1>
      <RoomList lang={lang} />
    </section>
  );
}
