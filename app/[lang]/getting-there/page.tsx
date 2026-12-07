import type { Lang } from "@/lib/data";
import { t } from "@/lib/i18n";

const C = {
  bn: {
    cox: ["কক্সবাজার (ইনানী)", ["ঢাকা থেকে বিমানে কক্সবাজার বিমানবন্দর; সেখান থেকে গাড়িতে মেরিন ড্রাইভ ধরে ইনানী (নমুনা: প্রায় ৪৫ মিনিট)।", "সড়কপথে: ঢাকা–চট্টগ্রাম–কক্সবাজার–ইনানী; যাত্রা দীর্ঘ, তাই বিমান বা রাতের বাস সুবিধাজনক।", "বিমানবন্দর পিকআপ: আগে থেকে জানালে ব্যবস্থা করা যায় (নমুনা)।"]],
    man: ["মানিকগঞ্জ", ["ঢাকা থেকে গাড়িতে প্রায় এক ঘণ্টা (যানজট ছাড়া, নমুনা)।", "আরিচা রোড ধরে মানিকগঞ্জ; সপ্তাহান্তে সকাল সকাল রওনা দিলে যানজট এড়ানো যায়।", "নিজস্ব গাড়ি না থাকলে ভাড়া গাড়ির ব্যবস্থা করা যায় (নমুনা)।"]],
    note: "রুট ও সময় নমুনা; আসল তথ্য রিসোর্ট থেকে নিশ্চিত করুন।",
  },
  en: {
    cox: ["Cox’s Bazar (Inani)", ["Fly Dhaka to Cox’s Bazar airport, then drive along Marine Drive to Inani (sample: about 45 minutes).", "By road: Dhaka–Chattogram–Cox’s Bazar–Inani. It is a long trip, so flying or an overnight bus is easier.", "Airport pickup can be arranged in advance (sample)."]],
    man: ["Manikganj", ["About an hour by car from Dhaka without traffic (sample).", "Take the Aricha road to Manikganj; leaving early on weekends avoids the worst traffic.", "A hired car can be arranged if you do not have your own (sample)."]],
    note: "Routes and times are samples; confirm the real details with the resort.",
  },
};

export default async function GettingThere({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Lang;
  const c = C[lang];
  return (
    <section className="wrap section narrow">
      <h1>{t(lang, "gtTitle")}</h1>
      {[c.cox, c.man].map(([title, items]) => (
        <div key={title as string}>
          <h2>{title as string}</h2>
          <ul className="ticks">{(items as string[]).map((i) => (<li key={i}>{i}</li>))}</ul>
        </div>
      ))}
      <p className="muted">{c.note}</p>
    </section>
  );
}
