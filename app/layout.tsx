import type { Metadata } from "next";
import { Rajdhani, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/content";
import ThemeProvider from "@/components/ThemeProvider";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-rajdhani",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://abhay-portfolio-bw1f6.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${PROFILE.name} — ${PROFILE.role}`,
  description: PROFILE.introduction,
  keywords: [
    "Abhay Patel",
    "Web Developer",
    "Laravel Developer",
    "PHP Developer",
    "CodeIgniter",
    "React Developer",
    "Node.js",
    "MySQL",
    "Gujarat India",
  ],
  authors: [{ name: PROFILE.name }],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.introduction,
    url: siteUrl,
    siteName: `${PROFILE.name} Portfolio`,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.introduction,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${rajdhani.variable} ${plusJakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#09090c] text-[#f5f5f7] selection:bg-[#ff0f55] selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
