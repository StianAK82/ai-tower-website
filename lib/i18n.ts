import type { Dictionary } from "@/lib/dictionary";
import { da } from "@/dictionaries/da";
import { de } from "@/dictionaries/de";
import { en } from "@/dictionaries/en";
import { es } from "@/dictionaries/es";
import { fr } from "@/dictionaries/fr";
import { it } from "@/dictionaries/it";
import { nl } from "@/dictionaries/nl";
import { no } from "@/dictionaries/no";
import { pl } from "@/dictionaries/pl";
import { sv } from "@/dictionaries/sv";

export const locales = ["en", "no", "sv", "da", "de", "fr", "es", "nl", "it", "pl"] as const;
export const defaultLocale = "en" as const;

export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  no: "Norsk",
  sv: "Svenska",
  da: "Dansk",
  de: "Deutsch",
  fr: "Français",
  es: "Español",
  nl: "Nederlands",
  it: "Italiano",
  pl: "Polski"
};

const dictionaries: Record<Locale, Dictionary> = {
  en,
  no,
  sv,
  da,
  de,
  fr,
  es,
  nl,
  it,
  pl
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function getPreferredLocale(acceptLanguage: string | null) {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const candidates = acceptLanguage
    .split(",")
    .map((entry) => entry.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean);

  for (const candidate of candidates) {
    const base = candidate.split("-")[0];

    if (base && isLocale(base)) {
      return base;
    }
  }

  return defaultLocale;
}
