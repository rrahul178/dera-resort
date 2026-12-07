import type { Lang } from "./data";

type Dict = Record<string, string>;

const bn: Dict = {
  site: "DERA Resort — রিডিজাইন কনসেপ্ট",
  banner: "এটি অননুমোদিত রিডিজাইন কনসেপ্ট (পোর্টফোলিও) — DERA Resort-এর অফিসিয়াল সাইট নয়। দাম ও তথ্য নমুনা; বুকিং ডেমো, কোনো পেমেন্ট নেওয়া হয় না।",
  home: "হোম", rooms: "রুম ও রেট", gallery: "গ্যালারি", book: "বুকিং অনুরোধ", events: "ইভেন্ট", vouchers: "গিফট ভাউচার",
  faq: "প্রশ্নোত্তর", gettingThere: "কীভাবে যাবেন", policies: "নীতিমালা", resorts: "রিসোর্ট",
  heroTitle: "নিরিবিলি ছুটি, সহজ বুকিং", heroSub: "কক্সবাজারের সমুদ্র কিংবা মানিকগঞ্জের হ্রদ — তারিখ বেছে অনুরোধ পাঠান, আমরা ফিরে ফোন বা WhatsApp-এ নিশ্চিত করব।",
  bookNow: "বুকিং অনুরোধ করুন", viewRooms: "সব রুম দেখুন",
  ourResorts: "দুটি রিসোর্ট", featuredRooms: "জনপ্রিয় রুম", whyTitle: "কেন সরাসরি বুকিং?",
  why1: "দাম আগেই দেখা যায়", why2: "বাংলা ও ইংরেজিতে সাইট", why3: "WhatsApp-এ দ্রুত উত্তর", why4: "পরিষ্কার বাতিলকরণ নীতি",
  perNight: "প্রতি রাত", guests: "জন পর্যন্ত", sample: "নমুনা মূল্য", plusTax: "VAT ও সার্ভিস চার্জ আলাদা",
  currency: "মুদ্রা", resort: "রিসোর্ট", room: "রুম", any: "যেকোনো",
  name: "নাম", phone: "ফোন নম্বর", email: "ইমেইল", checkIn: "চেক-ইন", checkOut: "চেক-আউট", guestCount: "অতিথি সংখ্যা", note: "বিশেষ অনুরোধ",
  send: "অনুরোধ পাঠান", sending: "পাঠানো হচ্ছে…",
  okTitle: "অনুরোধ গ্রহণ করা হয়েছে", okBody: "এটি ডেমো সাইট; বাস্তব বুকিং নিশ্চিত হয় না।",
  demoSaved: "(ডেমো মোড: Supabase সংযুক্ত নয়, তাই কোথাও সংরক্ষিত হয়নি।)",
  errGeneric: "পাঠানো যায়নি। কিছুক্ষণ পরে আবার চেষ্টা করুন।", errRequired: "নাম, ফোন ও প্রয়োজনীয় ঘর পূরণ করুন।", errDates: "চেক-আউট চেক-ইনের পরে হতে হবে।",
  eventType: "ইভেন্টের ধরন", eventDate: "সম্ভাব্য তারিখ", people: "আনুমানিক মানুষ",
  wedding: "বিয়ে/অনুষ্ঠান", corporate: "কর্পোরেট রিট্রিট", daylong: "ডে-লং প্রোগ্রাম", other: "অন্যান্য",
  eventsTitle: "ইভেন্ট ও কর্পোরেট ইনকোয়ারি", eventsLead: "বিয়ে, কর্পোরেট রিট্রিট বা ডে-লং প্রোগ্রাম — বিস্তারিত জানালে কোটেশন পাঠানো হবে।",
  voucherTitle: "গিফট ভাউচার", voucherLead: "প্রিয়জনকে একটি ছুটি উপহার দিন। ভাউচারের অনুরোধ পাঠান; পেমেন্ট ও ডেলিভারি আমাদের প্রতিনিধি নিশ্চিত করবেন (ডেমো)।",
  amount: "ভাউচারের মূল্য (টাকা)", recipient: "প্রাপকের নাম", message: "শুভেচ্ছা বার্তা",
  faqTitle: "প্রশ্নোত্তর", gtTitle: "কীভাবে যাবেন", galleryTitle: "গ্যালারি",
  galleryNote: "এখানে রিসোর্টের নিজস্ব ছবি বসবে। কপিরাইটের কারণে এই কনসেপ্টে আসল ছবি ব্যবহার করা হয়নি।",
  policyDraft: "খসড়া: এটি নমুনা লেখা। আসল ব্যবহারের আগে আইনজীবীর পরামর্শে চূড়ান্ত করুন।",
  footerNote: "অননুমোদিত রিডিজাইন কনসেপ্ট। কোনো প্রতিষ্ঠানের সঙ্গে সম্পর্কিত নয়।",
  cancellation: "বাতিলকরণ ও রিফান্ড", privacy: "গোপনীয়তা নীতি", terms: "শর্তাবলি",
  chat: "WhatsApp-এ কথা বলুন", langSwitch: "English",
  contactMeta: "তথ্য", highlights: "মূল আকর্ষণ", roomsHere: "এই রিসোর্টের রুম", close: "বন্ধ",
};

const en: Dict = {
  site: "DERA Resort — Redesign Concept",
  banner: "This is an unofficial redesign concept (portfolio) — NOT the official DERA Resort website. Prices and details are samples; booking is a demo and no payment is taken.",
  home: "Home", rooms: "Rooms & rates", gallery: "Gallery", book: "Booking request", events: "Events", vouchers: "Gift vouchers",
  faq: "FAQ", gettingThere: "Getting there", policies: "Policies", resorts: "Resorts",
  heroTitle: "A quiet escape, easy to book", heroSub: "The sea at Cox’s Bazar or the lake at Manikganj — pick your dates and send a request; we will confirm by phone or WhatsApp.",
  bookNow: "Request a booking", viewRooms: "See all rooms",
  ourResorts: "Two resorts", featuredRooms: "Popular rooms", whyTitle: "Why book direct?",
  why1: "Prices visible up front", why2: "Site in Bangla and English", why3: "Quick answers on WhatsApp", why4: "A clear cancellation policy",
  perNight: "per night", guests: "guests max", sample: "sample price", plusTax: "VAT and service charge extra",
  currency: "Currency", resort: "Resort", room: "Room", any: "Any",
  name: "Name", phone: "Phone", email: "Email", checkIn: "Check-in", checkOut: "Check-out", guestCount: "Guests", note: "Special requests",
  send: "Send request", sending: "Sending…",
  okTitle: "Request received", okBody: "This is a demo site; no real booking is confirmed.",
  demoSaved: "(Demo mode: Supabase is not connected, so nothing was stored.)",
  errGeneric: "Could not send. Please try again shortly.", errRequired: "Please fill in your name, phone and the required fields.", errDates: "Check-out must be after check-in.",
  eventType: "Event type", eventDate: "Preferred date", people: "Approx. people",
  wedding: "Wedding / celebration", corporate: "Corporate retreat", daylong: "Day-long programme", other: "Other",
  eventsTitle: "Events & corporate enquiries", eventsLead: "Weddings, corporate retreats or day-long programmes — share the details and we will send a quotation.",
  voucherTitle: "Gift vouchers", voucherLead: "Give someone a getaway. Send a voucher request; payment and delivery would be confirmed by our team (demo).",
  amount: "Voucher value (BDT)", recipient: "Recipient name", message: "Greeting message",
  faqTitle: "Frequently asked questions", gtTitle: "Getting there", galleryTitle: "Gallery",
  galleryNote: "The resort’s own photos would go here. Real photos are not used in this concept because of copyright.",
  policyDraft: "Draft: sample text. Finalise with legal advice before real use.",
  footerNote: "Unofficial redesign concept. Not affiliated with any organisation.",
  cancellation: "Cancellation & refunds", privacy: "Privacy policy", terms: "Terms",
  chat: "Chat on WhatsApp", langSwitch: "বাংলা",
  contactMeta: "Details", highlights: "Highlights", roomsHere: "Rooms at this resort", close: "Close",
};

export const dict: Record<Lang, Dict> = { bn, en };
export const t = (lang: Lang, key: string) => dict[lang][key] ?? key;

export const FAQ: Record<Lang, { q: string; a: string }[]> = {
  bn: [
    { q: "চেক-ইন ও চেক-আউটের সময় কখন?", a: "নমুনা: চেক-ইন দুপুর ২টা, চেক-আউট দুপুর ১২টা। আসল সময় রিসোর্ট নির্ধারণ করবে।" },
    { q: "ঢাকা থেকে কীভাবে পৌঁছাব?", a: "'কীভাবে যাবেন' পেজে সড়ক ও বিমানপথের নির্দেশনা আছে।" },
    { q: "শিশুদের জন্য কোনো সুবিধা আছে?", a: "নমুনা: শিশুদের জন্য খেলার জায়গা ও পরিবারকেন্দ্রিক প্যাকেজ থাকতে পারে। আসল তথ্য রিসোর্ট দেবে।" },
    { q: "বাইরে থেকে খাবার আনা যাবে?", a: "নমুনা: সাধারণত রিসোর্টের নিজস্ব রেস্তোরাঁর খাবার প্রযোজ্য। নীতি রিসোর্ট নির্ধারণ করবে।" },
    { q: "বিয়ে বা কর্পোরেট ইভেন্ট করা যাবে?", a: "হ্যাঁ, 'ইভেন্ট' পেজের ফর্মে বিস্তারিত পাঠান।" },
    { q: "বুকিং বাতিল করলে টাকা ফেরত পাব?", a: "'নীতিমালা' অংশে বাতিলকরণ ও রিফান্ড নীতি দেখুন (খসড়া)।" },
    { q: "পেমেন্ট কীভাবে করব?", a: "এই ডেমোতে কোনো পেমেন্ট নেই। বাস্তব সাইটে bKash, Nagad ও কার্ড যুক্ত করা যাবে।" },
  ],
  en: [
    { q: "What are the check-in and check-out times?", a: "Sample: check-in 2 pm, check-out 12 noon. The resort sets the real times." },
    { q: "How do I get there from Dhaka?", a: "The ‘Getting there’ page covers road and air options." },
    { q: "Are there facilities for children?", a: "Sample: play areas and family packages may be offered. The resort will confirm the real details." },
    { q: "Can I bring food from outside?", a: "Sample: in-house dining usually applies. The resort sets the policy." },
    { q: "Can I hold a wedding or corporate event?", a: "Yes — send the details through the form on the Events page." },
    { q: "Do I get a refund if I cancel?", a: "See the cancellation and refund policy under Policies (draft)." },
    { q: "How do I pay?", a: "This demo takes no payments. A real site could add bKash, Nagad and cards." },
  ],
};

export const POLICIES: Record<string, Record<Lang, { title: string; body: string[] }>> = {
  cancellation: {
    bn: { title: "বাতিলকরণ ও রিফান্ড", body: ["চেক-ইনের ৭ দিন আগে বাতিল করলে অগ্রিম পুরো ফেরত (নমুনা)।", "৭ দিনের মধ্যে বাতিল করলে এক রাতের ভাড়া কাটা যাবে (নমুনা)।", "না এসে পৌঁছালে (no-show) অগ্রিম ফেরতযোগ্য নয় (নমুনা)।", "রিফান্ড ৭–১০ কর্মদিবসে একই মাধ্যমে ফেরত যাবে (নমুনা)।"] },
    en: { title: "Cancellation & refunds", body: ["Cancel 7+ days before check-in for a full refund of the advance (sample).", "Within 7 days, one night’s charge is retained (sample).", "No-shows forfeit the advance (sample).", "Refunds go back by the same method within 7–10 working days (sample)."] },
  },
  privacy: {
    bn: { title: "গোপনীয়তা নীতি", body: ["আমরা শুধু বুকিং অনুরোধ সম্পূর্ণ করতে নাম, ফোন, ইমেইল ও ভ্রমণের তথ্য নিই।", "তথ্য বিক্রি বা অন্য কাউকে দেওয়া হয় না, আইনি প্রয়োজন ছাড়া।", "আপনি যেকোনো সময় আপনার তথ্য মুছে ফেলতে অনুরোধ করতে পারেন।", "এই সাইট ডেমো; আসল ব্যবহারে বিস্তারিত নীতি লিখতে হবে।"] },
    en: { title: "Privacy policy", body: ["We collect name, phone, email and trip details only to handle your request.", "Data is not sold or shared, except where the law requires.", "You may ask us to delete your data at any time.", "This site is a demo; a real deployment needs a fuller policy."] },
  },
  terms: {
    bn: { title: "শর্তাবলি", body: ["সাইটে দেখানো দাম নমুনা এবং VAT ও সার্ভিস চার্জ আলাদা।", "বুকিং অনুরোধ নিশ্চিতকরণ না পাওয়া পর্যন্ত বাধ্যতামূলক নয়।", "রিসোর্ট আগাম নোটিশ ছাড়া অফার বদলাতে পারে।", "এই সাইট একটি রিডিজাইন কনসেপ্ট; কোনো প্রতিষ্ঠানের সঙ্গে সম্পর্কিত নয়।"] },
    en: { title: "Terms", body: ["Prices shown are samples; VAT and service charge are extra.", "A booking request is not binding until confirmed.", "Offers may change without notice.", "This site is a redesign concept and is not affiliated with any organisation."] },
  },
};
