import Link from "next/link";
import { notFound } from "next/navigation";
import LangSwitch from "@/components/LangSwitch";
import { LANGS, WHATSAPP, type Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!LANGS.includes(raw as Lang)) notFound();
  const lang = raw as Lang;

  const nav: [string, string][] = [
    ["", "home"], ["/rooms", "rooms"], ["/gallery", "gallery"], ["/events", "events"],
    ["/vouchers", "vouchers"], ["/getting-there", "gettingThere"], ["/faq", "faq"],
  ];

  return (
    <div lang={lang}>
      <div className="banner" role="note">{t(lang, "banner")}</div>
      <header className="header">
        <div className="wrap bar">
          <Link href={`/${lang}`} className="brand">{t(lang, "site")}</Link>
          <nav aria-label="Main" className="nav">
            {nav.map(([p, k]) => (<Link key={k} href={`/${lang}${p}`}>{t(lang, k)}</Link>))}
          </nav>
          <div className="actions">
            <LangSwitch lang={lang} label={t(lang, "langSwitch")} />
            <Link className="btn small" href={`/${lang}/book`}>{t(lang, "book")}</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="wrap">
          <p>{t(lang, "footerNote")}</p>
          <p>
            <Link href={`/${lang}/policies/cancellation`}>{t(lang, "cancellation")}</Link> ·{" "}
            <Link href={`/${lang}/policies/privacy`}>{t(lang, "privacy")}</Link> ·{" "}
            <Link href={`/${lang}/policies/terms`}>{t(lang, "terms")}</Link>
          </p>
        </div>
      </footer>
      {WHATSAPP && (
        <a className="wa" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer" aria-label={t(lang, "chat")}>
          {t(lang, "chat")}
        </a>
      )}
    </div>
  );
}
