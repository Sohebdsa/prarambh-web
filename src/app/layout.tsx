import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Serif, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { introBootScript } from "@/lib/intro";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Project Prarambh | RNisarg Foundation",
  description:
    "Project Prarambh is an empowerment program that enables students to drive positive community change through sustainability and road safety.",
  icons: { icon: "https://prarambh.rnisargfoundation.com/assets/prarambh-DEML3AYq.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Paint under the notch / home indicator; fixed UI pads itself back with env(safe-area-inset-*).
  viewportFit: "cover",
  // Android keyboard shrinks the layout viewport, so the contact form stays visible while typing.
  interactiveWidget: "resizes-content",
  // Status bar matches the dark hero (Monsoon indigo) at the top of the page.
  themeColor: "#18204a",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      // The intro boot script sets data-intro / --gp-r on <html> before React hydrates.
      suppressHydrationWarning
      className={`${bricolage.variable} ${instrument.variable} ${jakarta.variable} ${plexMono.variable}`}
    >
      <body>
        {/* A tab that has already watched the preloader skips it. */}
        <Script id="intro-boot" strategy="beforeInteractive">
          {introBootScript}
        </Script>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
