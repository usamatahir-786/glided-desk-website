import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_CONFIG } from "@/data/site";
import { MotionProvider } from "@/components/MotionPrimitives";
import "./globals.css";

const plusJakarta = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  weight: "400 700",
  variable: "--font-jakarta",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/instrument-serif-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/instrument-serif-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/jetbrains-mono.woff2",
  weight: "400 600",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Glided Desk — Coworking Space & Private Offices in DHA Raya, Lahore",
    template: "%s — Glided Desk",
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  keywords: [
    "Glided Desk",
    "coworking space Lahore",
    "DHA Raya Phase 6 coworking",
    "private offices DHA Lahore",
    "meeting rooms Lahore",
    "dedicated desks Lahore",
    "24/7 coworking Lahore",
  ],
  openGraph: {
    title: "Glided Desk — Find Your Space. Focus on What Matters.",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    locale: "en_PK",
    type: "website",
    images: [
      {
        url: "/images/spaces/reception.webp",
        width: 2200,
        height: 1467,
        alt: "Glided Desk reception and lounge in DHA Raya, Phase 6, Lahore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glided Desk — Coworking Space & Private Offices in DHA Raya, Lahore",
    description: SITE_CONFIG.description,
    images: ["/images/spaces/reception.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F4EE] text-[#181816]">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
