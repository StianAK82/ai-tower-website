import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/LandingPage";
import { getDictionary, isLocale, locales, type Locale } from "@/lib/i18n";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);
  const languages = Object.fromEntries(locales.map((entry) => [entry, `/${entry}`]));
  const ogLocaleMap: Record<Locale, string> = {
    en: "en_US",
    no: "nb_NO",
    sv: "sv_SE",
    da: "da_DK",
    de: "de_DE",
    fr: "fr_FR",
    es: "es_ES",
    nl: "nl_NL",
    it: "it_IT",
    pl: "pl_PL"
  };

  return {
    title: dictionary.meta.title,
    description: dictionary.meta.description,
    keywords: Array.from(dictionary.meta.keywords),
    alternates: {
      canonical: `/${locale}`,
      languages
    },
    openGraph: {
      title: dictionary.meta.title,
      description: dictionary.meta.description,
      url: `/${locale}`,
      siteName: "AI Tower",
      locale: ogLocaleMap[locale],
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title: dictionary.meta.title,
      description: dictionary.meta.description
    }
  };
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);

  return <LandingPage locale={locale} dictionary={dictionary} />;
}
