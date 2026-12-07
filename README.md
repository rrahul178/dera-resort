# DERA Resort — Redesign Concept (Next.js + Supabase + Vercel)

> **এটি অননুমোদিত রিডিজাইন কনসেপ্ট / পোর্টফোলিও।** DERA Resort-এর অফিসিয়াল সাইট নয়। দাম, নীতিমালা ও তথ্য নমুনা; কোনো পেমেন্ট নেই। সাইটে ব্যানার ও ফুটারে এই কথা লেখা আছে — **এগুলো সরাবেন না**, যতক্ষণ না DERA কর্তৃপক্ষের লিখিত অনুমতি পান।

বাংলা/ইংরেজি দুই ভাষা, রুম ও রেট (BDT/USD টগল), দুই রিসোর্টের পেজ, গ্যালারি (ছবির স্থান), বুকিং অনুরোধ, ইভেন্ট ইনকোয়ারি, গিফট ভাউচার অনুরোধ, FAQ, কীভাবে যাবেন, নীতিমালা (খসড়া), WhatsApp বাটন।

ফর্মগুলো Supabase-এ জমা হয়। Supabase যুক্ত না করলে সাইট **ডেমো মোডে** চলে (ফর্ম কাজ করে, কিন্তু কিছু সংরক্ষণ হয় না)।

## ১. কম্পিউটারে চালান

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run dev                    # http://localhost:3000
```

## ২. Supabase সেটআপ (বিনামূল্যের প্ল্যানে চলে)

1. [supabase.com](https://supabase.com) → **New project**।
2. **SQL Editor** খুলে `supabase/schema.sql` ফাইলের পুরো লেখা পেস্ট করে **Run** চাপুন।
   - তিনটি টেবিল তৈরি হবে: `booking_requests`, `event_inquiries`, `voucher_requests`।
   - Row Level Security চালু; পাবলিক কী দিয়ে শুধু **নতুন সারি যোগ** করা যায়, পড়া/বদলানো/মোছা যায় না।
3. **Project Settings → API** থেকে `Project URL` ও `anon public` key নিন।
4. `.env.local` ফাইলে বসান:
   ```
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   ```
5. ফর্ম পাঠিয়ে **Table Editor**-এ সারি দেখুন।

> **`service_role` key কখনো `NEXT_PUBLIC_` নামে বা GitHub-এ রাখবেন না।** এই প্রজেক্টে শুধু `anon` key লাগে।

## ৩. GitHub-এ তুলুন

```bash
git init
git add .
git commit -m "DERA redesign concept"
git branch -M main
git remote add origin https://github.com/<আপনার-ইউজারনেম>/dera-concept.git
git push -u origin main
```

`.env.local` ফাইলটি `.gitignore`-এ আছে, তাই GitHub-এ যাবে না।

## ৪. Vercel-এ ডিপ্লয়

1. [vercel.com](https://vercel.com) → **Add New → Project** → GitHub রিপো বেছে নিন (Framework: Next.js নিজে ধরবে)।
2. **Environment Variables**-এ যোগ করুন:

| নাম | মান |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key |
| `NEXT_PUBLIC_WHATSAPP` | **আপনার নিজের** নম্বর, শুধু অঙ্ক, দেশ কোডসহ (যেমন `8801XXXXXXXXX`)। ফাঁকা রাখলে বাটন লুকানো থাকে |
| `NEXT_PUBLIC_USD_RATE` | ১ ডলার = কত টাকা (বাজারদর দেখে বসান) |

3. **Deploy** চাপুন। পরে কোড GitHub-এ পুশ করলেই Vercel নিজে আবার ডিপ্লয় করবে।

> `NEXT_PUBLIC_` মান বিল্ডের সময় কোডে বসে যায়; বদলালে **Redeploy** করতে হবে।

## ৫. আসল ব্যবহারের আগে যা বদলাতে হবে

- `lib/data.ts` — রুমের নাম, দাম, বর্ণনা (এখন সব **নমুনা**)।
- `lib/i18n.ts` — FAQ ও নীতিমালা (খসড়া; আইনজীবীকে দিয়ে দেখান)।
- গ্যালারি/রুমের ছবি — কপিরাইটের কারণে আসল ছবি ব্যবহার করা হয়নি। নিজের বা অনুমতি-নেওয়া ছবি `public/` ফোল্ডারে দিয়ে `ph` ব্লকের জায়গায় `<Image>` বসান।
- **ফর্মে স্প্যাম:** এখন শুধু লুকানো ফিল্ড (honeypot) আছে। বাস্তব সাইটে CAPTCHA (যেমন Cloudflare Turnstile) ও রেট লিমিট যোগ করুন।
- **পেমেন্ট:** নেই। যোগ করলে bKash/Nagad/SSLCommerz-এর মতো সেবা ও সার্ভার-সাইড যাচাই লাগবে।
- **অ্যাডমিন:** আপাতত Supabase Table Editor-এ অনুরোধ দেখুন। নিজস্ব অ্যাডমিন পেজ বানালে Supabase Auth ও নতুন RLS নীতি লাগবে।

## ফোল্ডার

```
app/[lang]/…        পেজ (bn / en)
app/api/submit      ফর্ম API (যাচাই + Supabase insert)
components/         RequestForm, RoomList, LangSwitch
lib/                data.ts (রুম), i18n.ts (লেখা), supabase.ts
supabase/schema.sql টেবিল ও নিরাপত্তা নিয়ম
```
