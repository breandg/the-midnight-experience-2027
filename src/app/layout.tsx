import type { Metadata, Viewport } from "next";
import "@fontsource/playfair-display/latin-400.css";
import "@fontsource/playfair-display/latin-500.css";
import "@fontsource/playfair-display/latin-600.css";
import "@fontsource/playfair-display/latin-700.css";
import "@fontsource/playfair-display/latin-400-italic.css";
import "@fontsource/playfair-display/latin-500-italic.css";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-500.css";
import "@fontsource/cinzel/latin-600.css";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource/inter/latin-300.css";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/noto-sans-devanagari/devanagari-400.css";
import "@fontsource/noto-sans-devanagari/devanagari-500.css";
import "@fontsource/noto-sans-devanagari/devanagari-600.css";
import "@fontsource/noto-sans-devanagari/devanagari-700.css";
import "@fontsource/noto-sans-devanagari/latin-400.css";
import "@fontsource/noto-sans-devanagari/latin-500.css";
import "@fontsource/noto-sans-devanagari/latin-600.css";
import "@fontsource/noto-sans-devanagari/latin-700.css";
import "./globals.css";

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
    <html lang="hi">
      <body>{children}</body>
    </html>
  );
}
