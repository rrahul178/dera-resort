"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/data";

export default function LangSwitch({ lang, label }: { lang: Lang; label: string }) {
  const path = usePathname() || `/${lang}`;
  const other: Lang = lang === "bn" ? "en" : "bn";
  const href = path.replace(/^\/(bn|en)/, `/${other}`);
  return (
    <Link href={href} className="lang" hrefLang={other} lang={other}>{label}</Link>
  );
}
