import type { Metadata } from "next";
import localFont from "next/font/local";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n";
import "../globals.css";

// Strichpunkt Sans - Variable font perfect for dynamic typography
// Variable axes: wdth (width: 75-125), wght (weight: 100-900)
// Perfect for a gym - modern, bold, energetic, with dynamic customization potential
const strichpunkt = localFont({
  src: "../../public/fonts/StrichpunktSans-VF.woff2",
  variable: "--font-strichpunkt",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jas-nutrifit.vercel.app"),
  title: {
    default: "JAS Nutri-Fit | Community Gym in Lynn, MA",
    template: "%s | JAS Nutri-Fit",
  },
  description: "Real journeys. Real feedback. Real results. Bilingual fitness community offering training, nutrition guidance, and personalized coaching in Lynn, Massachusetts.",
  keywords: [
    "gym Lynn MA",
    "bilingual fitness",
    "Spanish-speaking gym",
    "personal training Lynn",
    "nutrition coaching",
    "community fitness",
    "JAS Nutri-Fit",
    "Lynn Massachusetts gym",
    "culturally inclusive fitness",
    "affordable gym membership",
  ],
  authors: [{ name: "JAS Nutri-Fit" }],
  creator: "JAS Nutri-Fit",
  publisher: "JAS Nutri-Fit",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["es_ES"],
    url: "https://jas-nutrifit.vercel.app",
    title: "JAS Nutri-Fit | Community Gym in Lynn, MA",
    description: "Real journeys. Real feedback. Real results. Bilingual fitness community offering training, nutrition guidance, and personalized coaching.",
    siteName: "JAS Nutri-Fit",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "JAS Nutri-Fit - Fitness & Nutrition for Our Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JAS Nutri-Fit | Community Gym in Lynn, MA",
    description: "Real journeys. Real feedback. Real results. Bilingual fitness community offering training, nutrition guidance, and personalized coaching.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add Google Search Console verification token here when available
    // google: "your-verification-token",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  // Ensure that the incoming `locale` is valid
  if (!locales.includes(locale as Locale)) {
    notFound();
  }

  // Providing all messages to the client side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${strichpunkt.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
