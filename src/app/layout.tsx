import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Caveat,
  IBM_Plex_Sans,
  JetBrains_Mono,
} from "next/font/google";
import { SkipLink } from "@/components/layout/skip-link";
import { PortfolioMotionProvider } from "@/components/animations/motion-primitives";
import { siteConfig } from "@/data/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
  weight: ["400", "500", "600", "700", "800"],
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-sans",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  weight: ["400", "500"],
});

const caveat = Caveat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-caveat",
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.positioning,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.domain,
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.positioning,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.role}`,
    description: siteConfig.positioning,
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F3EC",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} ${caveat.variable}`}
    >
      <body className="font-sans antialiased">
        <PortfolioMotionProvider>
          <SkipLink />
          {children}
        </PortfolioMotionProvider>
      </body>
    </html>
  );
}
