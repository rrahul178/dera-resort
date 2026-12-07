import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase";

type Kind = "booking" | "event" | "voucher";

const TABLE: Record<Kind, string> = {
  booking: "booking_requests",
  event: "event_inquiries",
  voucher: "voucher_requests",
};

const s = (v: unknown, max = 300) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const isDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (s(body.website)) return NextResponse.json({ ok: true, stored: false });

  const kind = s(body.type) as Kind;
  if (!(kind in TABLE)) return NextResponse.json({ ok: false, error: "bad_type" }, { status: 400 });

  const name = s(body.name, 120);
  const phone = s(body.phone, 30);
  const email = s(body.email, 160);
  const note = s(body.note, 1000);
  if (!name || !/^[+\d][\d\s-]{6,}$/.test(phone)) {
    return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
  }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
  }

  let row: Record<string, unknown> = { name, phone, email: email || null, note: note || null };

  if (kind === "booking") {
    const checkIn = s(body.checkIn, 10);
    const checkOut = s(body.checkOut, 10);
    if (!isDate(checkIn) || !isDate(checkOut)) return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
    if (checkOut <= checkIn) return NextResponse.json({ ok: false, error: "dates" }, { status: 400 });
    row = {
      ...row,
      resort: s(body.resort, 30) || null,
      room_id: s(body.room, 60) || null,
      check_in: checkIn,
      check_out: checkOut,
      guests: Math.min(Math.max(parseInt(s(body.guests, 3)) || 1, 1), 30),
    };
  } else if (kind === "event") {
    const d = s(body.eventDate, 10);
    row = {
      ...row,
      event_type: s(body.eventType, 40) || "other",
      event_date: isDate(d) ? d : null,
      people: Math.min(Math.max(parseInt(s(body.people, 5)) || 1, 1), 5000),
    };
  } else {
    const amount = parseInt(s(body.amount, 9));
    if (!amount || amount < 1000 || amount > 1000000) return NextResponse.json({ ok: false, error: "required" }, { status: 400 });
    row = { ...row, amount_bdt: amount, recipient: s(body.recipient, 120) || null, message: s(body.message, 500) || null };
  }

  const sb = getSupabase();
  if (!sb) return NextResponse.json({ ok: true, stored: false }); // demo mode

  // Insert only; the anon role has no SELECT permission (see supabase/schema.sql).
  const { error } = await sb.from(TABLE[kind]).insert(row);
  if (error) {
    console.error("supabase insert failed", error.message);
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
  return NextResponse.json({ ok: true, stored: true });
}
