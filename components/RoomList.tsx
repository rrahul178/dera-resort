"use client";
import Link from "next/link";
import { useState } from "react";
import { ROOMS, RESORTS, USD_RATE, type Lang, type Room } from "@/lib/data";
import { t } from "@/lib/i18n";

const nf = (n: number, lang: Lang) => n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");

export default function RoomList({ lang, only, limit }: { lang: Lang; only?: Room["resort"]; limit?: number }) {
  const [cur, setCur] = useState<"BDT" | "USD">("BDT");
  let rooms = ROOMS.filter((r) => !only || r.resort === only);
  if (limit) rooms = rooms.slice(0, limit);

  const price = (bdt: number) =>
    cur === "BDT" ? `৳ ${nf(bdt, lang)}` : `$ ${nf(Math.round(bdt / USD_RATE), lang)}`;

  return (
    <div>
      <div className="toggle" role="group" aria-label={t(lang, "currency")}>
        <span className="muted">{t(lang, "currency")}:</span>
        {(["BDT", "USD"] as const).map((c) => (
          <button key={c} className={cur === c ? "on" : ""} onClick={() => setCur(c)} aria-pressed={cur === c}>{c}</button>
        ))}
      </div>
      <div className="grid">
        {rooms.map((r) => (
          <article key={r.id} className="card">
            <div className="ph" aria-hidden="true" data-resort={r.resort} />
            <div className="cbody">
              <small className="muted">{RESORTS[r.resort].name[lang]}</small>
              <h3>{r.name[lang]}</h3>
              <p>{r.desc[lang]}</p>
              <p className="muted">{nf(r.guests, lang)} {t(lang, "guests")}</p>
              <p className="price"><b>{price(r.priceBdt)}</b> <span className="muted">/ {t(lang, "perNight")}</span></p>
              <p className="muted tiny">{t(lang, "sample")} · {t(lang, "plusTax")}</p>
              <Link className="btn small" href={`/${lang}/book?room=${r.id}`}>{t(lang, "bookNow")}</Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
