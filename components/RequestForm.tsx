"use client";
import { useState } from "react";
import { ROOMS, RESORTS, type Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

type Kind = "booking" | "event" | "voucher";

export default function RequestForm({ lang, kind, presetRoom }: { lang: Lang; kind: Kind; presetRoom?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const [stored, setStored] = useState(false);
  const [resort, setResort] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, string> = { type: kind };
    fd.forEach((v, k) => (payload[k] = String(v)));
    try {
      const res = await fetch("/api/submit", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (data.ok) {
        setStored(!!data.stored);
        setState("ok");
      } else {
        setMsg(data.error === "dates" ? t(lang, "errDates") : data.error === "required" ? t(lang, "errRequired") : t(lang, "errGeneric"));
        setState("err");
      }
    } catch {
      setMsg(t(lang, "errGeneric"));
      setState("err");
    }
  }

  if (state === "ok")
    return (
      <div className="notice ok" role="status">
        <b>{t(lang, "okTitle")}</b>
        <p>{t(lang, "okBody")}</p>
        {!stored && <p className="muted">{t(lang, "demoSaved")}</p>}
      </div>
    );

  const roomsFiltered = ROOMS.filter((r) => !resort || r.resort === resort);

  return (
    <form onSubmit={onSubmit} className="form" noValidate>
      {/* honeypot */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />

      <label>{t(lang, "name")} *<input name="name" required maxLength={120} autoComplete="name" /></label>
      <div className="row2">
        <label>{t(lang, "phone")} *<input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="+8801…" /></label>
        <label>{t(lang, "email")}<input name="email" type="email" autoComplete="email" /></label>
      </div>

      {kind === "booking" && (
        <>
          <div className="row2">
            <label>{t(lang, "resort")}
              <select name="resort" value={resort} onChange={(e) => setResort(e.target.value)}>
                <option value="">{t(lang, "any")}</option>
                {(Object.keys(RESORTS) as (keyof typeof RESORTS)[]).map((k) => (
                  <option key={k} value={k}>{RESORTS[k].name[lang]}</option>
                ))}
              </select>
            </label>
            <label>{t(lang, "room")}
              <select name="room" defaultValue={presetRoom || ""}>
                <option value="">{t(lang, "any")}</option>
                {roomsFiltered.map((r) => (
                  <option key={r.id} value={r.id}>{r.name[lang]}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="row3">
            <label>{t(lang, "checkIn")} *<input name="checkIn" type="date" required /></label>
            <label>{t(lang, "checkOut")} *<input name="checkOut" type="date" required /></label>
            <label>{t(lang, "guestCount")}<input name="guests" type="number" min={1} max={30} defaultValue={2} /></label>
          </div>
        </>
      )}

      {kind === "event" && (
        <div className="row3">
          <label>{t(lang, "eventType")}
            <select name="eventType">
              <option value="wedding">{t(lang, "wedding")}</option>
              <option value="corporate">{t(lang, "corporate")}</option>
              <option value="daylong">{t(lang, "daylong")}</option>
              <option value="other">{t(lang, "other")}</option>
            </select>
          </label>
          <label>{t(lang, "eventDate")}<input name="eventDate" type="date" /></label>
          <label>{t(lang, "people")}<input name="people" type="number" min={1} defaultValue={50} /></label>
        </div>
      )}

      {kind === "voucher" && (
        <div className="row2">
          <label>{t(lang, "amount")} *<input name="amount" type="number" min={1000} step={500} defaultValue={10000} required /></label>
          <label>{t(lang, "recipient")}<input name="recipient" maxLength={120} /></label>
        </div>
      )}

      <label>{kind === "voucher" ? t(lang, "message") : t(lang, "note")}
        <textarea name={kind === "voucher" ? "message" : "note"} rows={3} maxLength={1000} />
      </label>

      {state === "err" && <div className="notice err" role="alert">{msg}</div>}
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? t(lang, "sending") : t(lang, "send")}</button>
    </form>
  );
}
