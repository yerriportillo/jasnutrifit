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
  title: "JAS Nutri-Fit | Community Gym in Lynn, MA",
  description: "Real journeys. Real feedback. Real results. Bilingual fitness community offering training, nutrition guidance, and personalized coaching.",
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
