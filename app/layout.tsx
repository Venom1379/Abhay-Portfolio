import type { Metadata } from "next";
import { Rajdhani, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/content";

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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://abhaypatel.dev";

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
      data-theme="light"
      suppressHydrationWarning
      className={`${rajdhani.variable} ${plusJakarta.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('abhay-portfolio-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t);}else{document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-screen bg-[#09090c] text-[#f5f5f7] selection:bg-[#ff0f55] selection:text-white">
        {children}
      </body>
    </html>
  );
}
