import Link from "next/link";
import { LanguageSwitcher } from "@/components/landing/LanguageSwitcher";
import type { Dictionary } from "@/lib/dictionary";
import { type Locale } from "@/lib/i18n";

type LandingPageProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function LandingPage({ locale, dictionary }: LandingPageProps) {
  const navLinks = [
    { href: `/${locale}#${dictionary.problem.id}`, label: dictionary.nav.product },
    { href: `/${locale}#${dictionary.pricing.id}`, label: dictionary.nav.pricing },
    { href: `/${locale}#${dictionary.security.id}`, label: dictionary.nav.security },
    { href: dictionary.common.ctaDemoHref, label: dictionary.nav.contact }
  ];

  return (
    <div>
      <div className="page-shell">
        <div className="background-orb background-orb-left" />
        <div className="background-orb background-orb-right" />

        <header className="site-header">
          <div className="container nav-bar glass-panel">
            <Link href={`/${locale}`} className="brand-mark" aria-label={dictionary.common.brand}>
              <span className="brand-mark-icon">A</span>
              <span>{dictionary.common.brand}</span>
            </Link>

            <nav className="nav-links" aria-label={dictionary.common.navAria}>
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="nav-actions">
              <LanguageSwitcher
                locale={locale}
                label={dictionary.nav.language}
                menuLabel={dictionary.common.languageMenu}
              />
              <a href={dictionary.common.ctaDemoHref} className="button button-secondary">
                {dictionary.common.ctaDemo}
              </a>
              <a href={dictionary.common.ctaTrialHref} className="button button-primary">
                {dictionary.common.ctaTrial}
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="hero-section">
            <div className="container hero-grid">
              <div className="hero-copy">
                <p className="eyebrow">{dictionary.hero.eyebrow}</p>
                <h1>{dictionary.hero.title}</h1>
                <p className="hero-description">{dictionary.hero.description}</p>
                <div className="hero-actions">
                  <a href={dictionary.common.ctaTrialHref} className="button button-primary">
                    {dictionary.common.ctaTrial}
                  </a>
                  <a href={dictionary.common.ctaDemoHref} className="button button-secondary">
                    {dictionary.common.ctaDemo}
                  </a>
                </div>
                <ul className="hero-stats" aria-label={dictionary.common.highlightsAria}>
                  {dictionary.hero.stats.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="hero-visual glass-panel">
                <div className="visual-node node-request">{dictionary.hero.visual.request}</div>
                <div className="visual-connector" />
                <div className="visual-node node-layer">{dictionary.hero.visual.layer}</div>
                <div className="visual-split">
                  <div className="visual-branch allow">{dictionary.hero.visual.allow}</div>
                  <div className="visual-branch approval">{dictionary.hero.visual.approval}</div>
                  <div className="visual-branch block">{dictionary.hero.visual.block}</div>
                </div>
                <div className="visual-connector short" />
                <div className="visual-node node-provider">{dictionary.hero.visual.provider}</div>
                <div className="visual-audit">{dictionary.hero.visual.audit}</div>
              </div>
            </div>
          </section>

          <section id={dictionary.problem.id} className="section">
            <div className="container problem-grid">
              <div className="section-heading">
                <p className="section-kicker">{dictionary.problem.kicker}</p>
                <h2>{dictionary.problem.title}</h2>
                <p>{dictionary.problem.description}</p>
              </div>
              <div className="statement-panel glass-panel">
                <span className="signal signal-red" />
                <p>{dictionary.problem.description}</p>
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-heading narrow">
                <p className="section-kicker">{dictionary.solution.kicker}</p>
                <h2>{dictionary.solution.title}</h2>
                <p>{dictionary.solution.description}</p>
              </div>
              <div className="card-grid four">
                {dictionary.solution.cards.map((card, index) => (
                  <article key={card.title} className="feature-card glass-panel">
                    <span className={`card-signal signal-tone-${index + 1}`} />
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container smb-grid">
              <div className="section-heading">
                <p className="section-kicker">{dictionary.why.kicker}</p>
                <h2>{dictionary.why.title}</h2>
              </div>
              <div className="card-grid two compact-grid">
                {dictionary.why.cards.map((card, index) => (
                  <article key={card.title} className="compact-card glass-panel">
                    <span className={`card-signal signal-tone-${index + 1}`} />
                    <h3>{card.title}</h3>
                    <p>{card.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="section-heading narrow">
                <p className="section-kicker">{dictionary.who.kicker}</p>
                <h2>{dictionary.who.title}</h2>
              </div>
              <div className="card-grid two audience-grid">
                {dictionary.who.items.map((item) => (
                  <div key={item} className="capability-card glass-panel">
                    <span className="capability-icon" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id={dictionary.pricing.id} className="section">
            <div className="container">
              <div className="section-heading narrow">
                <p className="section-kicker">{dictionary.pricing.kicker}</p>
                <h2>{dictionary.pricing.title}</h2>
                <p>{dictionary.pricing.description}</p>
              </div>
              <div className="pricing-grid">
                {dictionary.pricing.plans.map((plan, index) => (
                  <article
                    key={plan.name}
                    className={`pricing-card glass-panel ${index === 1 ? "pricing-card-featured" : ""}`}
                  >
                    <div className="pricing-header">
                      <div>
                        <p className="pricing-badge">{plan.badge}</p>
                        <h3>{plan.name}</h3>
                      </div>
                    </div>
                    <p className="pricing-summary">{plan.summary}</p>
                    <a
                      href={index === 2 ? dictionary.common.ctaDemoHref : dictionary.common.ctaTrialHref}
                      className="button button-secondary wide"
                    >
                      {plan.cta}
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id={dictionary.security.id} className="section">
            <div className="container security-grid">
              <div className="section-heading">
                <p className="section-kicker">{dictionary.security.kicker}</p>
                <h2>{dictionary.security.title}</h2>
                <p>{dictionary.security.description}</p>
              </div>
              <div className="card-grid trust-grid">
                {dictionary.security.points.map((point) => (
                  <div key={point} className="trust-card glass-panel">
                    <span className="signal signal-cyan" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <div className="final-cta glass-panel">
                <div>
                  <p className="section-kicker">{dictionary.finalCta.kicker}</p>
                  <h2>{dictionary.finalCta.title}</h2>
                  <p>{dictionary.finalCta.description}</p>
                </div>
                <div className="final-cta-actions">
                  <a href={dictionary.common.ctaTrialHref} className="button button-primary">
                    {dictionary.common.ctaTrial}
                  </a>
                  <a href={dictionary.common.ctaDemoHref} className="button button-secondary">
                    {dictionary.common.ctaDemo}
                  </a>
                  <a href={dictionary.common.ctaPilotHref} className="button button-ghost">
                    {dictionary.common.ctaPilot}
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer id={dictionary.contact.id} className="site-footer">
          <div className="container footer-grid">
            <div>
              <p className="section-kicker">{dictionary.contact.kicker}</p>
              <h2>{dictionary.contact.title}</h2>
              <p>{dictionary.contact.description}</p>
            </div>
            <div className="footer-contact glass-panel">
              <a href={dictionary.contact.emailHref}>{dictionary.contact.email}</a>
              <a href={dictionary.contact.phoneHref}>{dictionary.contact.phoneDisplay}</a>
              <p>{dictionary.footer.rights}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
