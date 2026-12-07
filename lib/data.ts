// All room/price data lives here (sample data for the concept).
// Prices are SAMPLE values for the demo — replace with the resort's real rates.
// USD is always computed from ONE rate (NEXT_PUBLIC_USD_RATE) so prices never disagree.

export type Lang = "bn" | "en";
export const LANGS: Lang[] = ["bn", "en"];

export type Room = {
  id: string;
  resort: "coxsbazar" | "manikganj";
  name: { bn: string; en: string };
  desc: { bn: string; en: string };
  guests: number;
  priceBdt: number; // per night, sample
};

export const ROOMS: Room[] = [
  {
    id: "lakeside-cottage",
    resort: "manikganj",
    name: { bn: "লেকসাইড কটেজ", en: "Lakeside Cottage" },
    desc: { bn: "হ্রদ ও সবুজের দৃশ্য, প্রাইভেট ব্যালকনি।", en: "Lake and greenery views with a private balcony." },
    guests: 4,
    priceBdt: 15000,
  },
  {
    id: "hub-cottage",
    resort: "manikganj",
    name: { bn: "হাব কটেজ", en: "Hub Cottage" },
    desc: { bn: "পরিবার ও ছোট দলের জন্য প্রশস্ত কটেজ।", en: "A spacious cottage for families and small groups." },
    guests: 4,
    priceBdt: 15000,
  },
  {
    id: "golf-view-cottage",
    resort: "manikganj",
    name: { bn: "গল্‌ফ ভিউ কটেজ", en: "Golf View Cottage" },
    desc: { bn: "গল্‌ফ কোর্সমুখী কটেজ, সকালের নিরিবিলি পরিবেশ।", en: "Faces the golf course with quiet, early mornings." },
    guests: 3,
    priceBdt: 18000,
  },
  {
    id: "sea-view-tower",
    resort: "coxsbazar",
    name: { bn: "সি-ভিউ টাওয়ার রুম", en: "Sea View Tower Room" },
    desc: { bn: "ব্যালকনি থেকে সরাসরি সমুদ্র দেখা যায়।", en: "Sea views straight from your balcony." },
    guests: 2,
    priceBdt: 14000,
  },
  {
    id: "family-villa",
    resort: "coxsbazar",
    name: { bn: "ফ্যামিলি ভিলা", en: "Family Villa" },
    desc: { bn: "৪–৫ জনের পরিবারের জন্য আলাদা ভিলা।", en: "A separate villa for families of four to five." },
    guests: 5,
    priceBdt: 28000,
  },
  {
    id: "presidential-villa",
    resort: "coxsbazar",
    name: { bn: "প্রেসিডেনশিয়াল ভিলা", en: "Presidential Villa" },
    desc: { bn: "সবচেয়ে প্রশস্ত ভিলা, আলাদা লিভিং ও ডাইনিং।", en: "Our largest villa with separate living and dining." },
    guests: 6,
    priceBdt: 120000,
  },
];

export const RESORTS = {
  coxsbazar: {
    name: { bn: "কক্সবাজার (ইনানী)", en: "Cox’s Bazar (Inani)" },
    tagline: { bn: "সমুদ্রের পাশে নিরিবিলি ইনানী সৈকত", en: "The quiet Inani beach, right at the sea" },
    about: {
      bn: "ভিড়ভাট্টা থেকে দূরে ইনানী সৈকতের পাশে। সমুদ্র দেখা রুম, ইনফিনিটি পুল ও স্পা — সবই এক জায়গায়।",
      en: "Away from the crowds beside Inani beach, with sea-view rooms, an infinity pool and a spa in one place.",
    },
    highlights: {
      bn: ["সমুদ্রমুখী রুম", "ইনফিনিটি পুল", "স্পা", "সৈকতে সরাসরি প্রবেশ"],
      en: ["Sea-facing rooms", "Infinity pool", "Spa", "Direct beach access"],
    },
  },
  manikganj: {
    name: { bn: "মানিকগঞ্জ", en: "Manikganj" },
    tagline: { bn: "ঢাকা থেকে এক ঘণ্টায় সবুজ ও জলের বিশ্রাম", en: "Green and water, about an hour from Dhaka" },
    about: {
      bn: "ঢাকা থেকে প্রায় এক ঘণ্টার পথ। হ্রদ, গল্‌ফ কোর্স ও কটেজ — সপ্তাহান্তের ছুটির জন্য।",
      en: "About an hour’s drive from Dhaka, with a lake, a golf course and cottages for a weekend away.",
    },
    highlights: {
      bn: ["লেকসাইড কটেজ", "গল্‌ফ কোর্স", "ওয়েভ পুল", "কায়াকিং"],
      en: ["Lakeside cottages", "Golf course", "Wave pool", "Kayaking"],
    },
  },
} as const;

export const USD_RATE = Number(process.env.NEXT_PUBLIC_USD_RATE || 122);
export const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || "";
