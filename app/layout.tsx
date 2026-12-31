import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import "./globals.css";

const body = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const hand = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-hand",
  weight: ["400", "500", "600", "700"],
  style: ["italic", "normal"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thanuja Shree G. | Aspiring AI Developer | UI/UX Designer",
  description:
    "Portfolio of Thanuja Shree G. — Aspiring AI Developer, M.Sc. Artificial Intelligence student, and UI/UX Designer based in Tiruchirappalli, Tamil Nadu, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${body.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
