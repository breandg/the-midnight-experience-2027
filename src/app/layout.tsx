import type { Metadata, Viewport } from "next";
import { Cinzel, Inter, Noto_Sans_Devanagari, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap"
});

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hindi",
  display: "swap"
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://the-midnight-experience-2027.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Happy New Year 2027 | AG Digital Studio",
  description:
    "AG Digital Studio की ओर से आपके लिए एक खास New Year 2027 message। Open करने के लिए royal seal पर tap करें।",
  applicationName: "AG Digital Studio — 2027",
  openGraph: {
    title: "Happy New Year 2027 | AG Digital Studio",
    description:
      "आपके नाम एक खास New Year 2027 wish तैयार है। Open करने के लिए tap करें।",
    type: "website",
    siteName: "AG Digital Studio",
    locale: "hi_IN"
  },
  twitter: {
    card: "summary_large_image",
    title: "Happy New Year 2027 | AG Digital Studio",
    description:
      "Golden fireworks, sky lantern wish और आपके नाम एक खास New Year 2027 greeting।"
  },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07070A",
  colorScheme: "dark"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="hi"
      className={`${playfair.variable} ${cinzel.variable} ${inter.variable} ${devanagari.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
