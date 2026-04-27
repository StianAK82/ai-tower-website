import Link from "next/link";
import { localeLabels, locales, type Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  menuLabel: string;
};

export function LanguageSwitcher({ locale, label, menuLabel }: LanguageSwitcherProps) {
  const currentLabel = localeLabels[locale];

  return (
    <details className="language-switcher">
      <summary aria-label={label}>
        <span className="language-code">{locale.toUpperCase()}</span>
        <span className="language-name">{currentLabel}</span>
      </summary>
      <div className="language-menu" aria-label={menuLabel}>
        {locales.map((entry) => (
          <Link key={entry} href={`/${entry}`} className={locale === entry ? "is-active" : undefined}>
            <span>{entry.toUpperCase()}</span>
            <span>{localeLabels[entry]}</span>
          </Link>
        ))}
      </div>
    </details>
  );
}
