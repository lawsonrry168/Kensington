import type { Metadata } from "next";
import { Cormorant_Garamond, Source_Sans_3, Noto_Serif_TC, Noto_Sans_TC } from "next/font/google";
import { HtmlLang } from "@/components/HtmlLang";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source",
  display: "swap",
});

const notoSerif = Noto_Serif_TC({
  weight: ["400", "500", "600"],
  variable: "--font-noto-serif",
  display: "swap",
  preload: false,
});

const notoSans = Noto_Sans_TC({
  weight: ["400", "500"],
  variable: "--font-noto-sans",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.kensingtonchambers.hk"),
  title: {
    default: "Kensington Chambers | Barristers’ Chambers in Hong Kong",
    template: "%s | Kensington Chambers",
  },
  description:
    "Kensington Chambers is a barristers’ chambers in Central, Hong Kong. Members accept instructions in civil, commercial, and criminal matters.",
  keywords: [
    "Kensington Chambers",
    "Hong Kong barristers",
    "barristers chambers Hong Kong",
    "instruct counsel Hong Kong",
    "commercial litigation Hong Kong",
    "white collar crime barrister",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sourceSans.variable} ${notoSerif.variable} ${notoSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col antialiased" suppressHydrationWarning>
        <HtmlLang />
        {children}
      </body>
    </html>
  );
}
