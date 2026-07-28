import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Hanken_Grotesk } from "next/font/google";

// Fonts for the v2 design comp. Self-hosted via next/font (the source design
// used a runtime <link> to Google Fonts) and scoped to this wrapper so they do
// not affect the rest of the site, which keeps Barlow Condensed / DM Sans.
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Same Day Courier — Homepage v2 (design comp)",
  description:
    "Design exploration: dedicated same-day and European transport across the UK and Europe. One vehicle, one job, collection within the hour, 24/7 dispatch.",
  robots: { index: false, follow: false },
};

export default function V2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`${grotesk.variable} ${mono.variable} ${hanken.variable}`}
      style={{
        fontFamily: "var(--font-hanken), sans-serif",
        background: "#FAF8F3",
        color: "#0E1B2D",
        lineHeight: 1.55,
      }}
    >
      {children}
    </div>
  );
}
