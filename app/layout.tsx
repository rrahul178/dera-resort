import type { Metadata } from "next";
import "@fontsource/noto-sans-bengali/400.css";
import "@fontsource/noto-sans-bengali/600.css";
import "@fontsource/noto-sans-bengali/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DERA Resort — Redesign Concept (unofficial)",
  description: "Unofficial redesign concept / portfolio. Not the official DERA Resort website.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body>{children}</body>
    </html>
  );
}
