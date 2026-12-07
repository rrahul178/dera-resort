import Link from "next/link";
import RoomList from "@/components/RoomList";
import { RESORTS, type Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1>{t(lang, "heroTitle")}</h1>
          <p>{t(lang, "heroSub")}</p>
          <div className="cta">
            <Link className="btn" href={`/${lang}/book`}>{t(lang, "bookNow")}</Link>
            <Link className="btn ghost" href={`/${lang}/rooms`}>{t(lang, "viewRooms")}</Link>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>{t(lang, "ourResorts")}</h2>
        <div className="grid two">
          {(Object.keys(RESORTS) as (keyof typeof RESORTS)[]).map((k) => (
            <Link key={k} href={`/${lang}/resorts/${k}`} className="card link">
              <div className="ph" aria-hidden="true" data-resort={k} />
              <div className="cbody">
                <h3>{RESORTS[k].name[lang]}</h3>
                <p>{RESORTS[k].tagline[lang]}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>{t(lang, "featuredRooms")}</h2>
        <RoomList lang={lang} limit={3} />
      </section>

      <section className="wrap section why">
        <h2>{t(lang, "whyTitle")}</h2>
        <ul className="ticks">
          {["why1", "why2", "why3", "why4"].map((k) => (<li key={k}>{t(lang, k)}</li>))}
        </ul>
      </section>
    </>
  );
}
