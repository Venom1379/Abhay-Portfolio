import type { Metadata } from "next";
import { Syne, DM_Sans } from "next/font/google";
import "./hayley.css";
import { PROFILE } from "@/data/content";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-hayley-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-hayley-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PROFILE.name} — Web Developer | Editorial Portfolio`,
  description: PROFILE.introduction,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${PROFILE.name} — Web Developer | Editorial Portfolio`,
    description: PROFILE.introduction,
    type: "website",
    locale: "en_IN",
  },
};

export default function HayleyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`${syne.variable} ${dmSans.variable} hayley-theme min-h-screen bg-[#f6f4ef] text-[#111111]`}
    >
      {children}
    </div>
  );
}
