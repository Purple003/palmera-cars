import type { Metadata } from "next";
import { Fraunces, Manrope, Tajawal } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import "../globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import {
  getDictionary,
  hasLocale,
  isRtl,
  locales,
  type Locale,
} from "@/lib/i18n/messages";
import { cn } from "@/lib/utils";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://palmeracars.com";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});
const arabic = Tajawal({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "700", "800"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const localeTag = lang === "ar" ? "ar_MA" : lang === "en" ? "en_US" : "fr_MA";

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        fr: "/fr",
        en: "/en",
        ar: "/ar",
        "x-default": "/fr",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Palmera Cars",
      title: dict.meta.title,
      description: dict.meta.description,
      url: `/${lang}`,
      locale: localeTag,
      images: [
        {
          url: `/${lang}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "Palmera Cars",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [`/${lang}/opengraph-image`],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={isRtl(locale) ? "rtl" : "ltr"}
      suppressHydrationWarning
      className={cn(
        "dark bg-[#081c17] antialiased",
        display.variable,
        sans.variable,
        arabic.variable,
      )}
    >
      <body className="min-h-svh bg-[#081c17] text-[#efe7d3]">
        <ThemeProvider defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <SiteHeader locale={locale} dict={dict} />
          <main>{children}</main>
          <SiteFooter locale={locale} dict={dict} />
          <WhatsAppFab dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
