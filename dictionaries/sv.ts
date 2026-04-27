import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const sv: Dictionary = createDictionary(en, {
  meta: {
    title: "Kontrollera AI innan den agerar",
    description:
      "AI Tower är kontrollagret för AI. Tillämpa policy, godkännande, blockering och revision före körning i en självbetjänad SaaS-lösning."
  },
  common: {
    ctaTrial: "Starta gratis provperiod",
    ctaPilot: "Begär enterprise-pilot",
    highlightsAria: "Höjdpunkter",
    languageMenu: "Välj språk"
  },
  nav: {
    pricing: "Priser",
    security: "Tillit",
    contact: "Kontakt",
    language: "Språk"
  },
  hero: {
    eyebrow: "AI Tower | Kontrollagret för AI",
    title: "Kontrollera AI innan den agerar",
    description:
      "AI Tower ger team ett kontrollager mellan människor, AI-verktyg och leverantörer, så att policy tillämpas innan AI får agera.",
    stats: ["Policy före körning", "Godkännande vid risk", "Revisionsklar dokumentation"],
    visual: {
      request: "Användarförfrågan",
      layer: "AI Tower kontrollager",
      allow: "Tillåt",
      approval: "Godkänn",
      block: "Blockera",
      provider: "AI-leverantör",
      audit: "Revision"
    }
  },
  problem: {
    kicker: "Problem",
    title: "Företag använder AI snabbare än de hinner kontrollera den.",
    description:
      "AI används redan i vardagen. Kontroll, godkännande och revision saknas ofta där det betyder mest."
  },
  solution: {
    kicker: "Lösning",
    title: "Ett kontrollager med fyra tydliga utfall",
    description:
      "AI Tower utvärderar förfrågningar före körning och gör styrning till ett synligt beslut.",
    cards: [
      { title: "Tillåt", description: "Säker aktivitet går vidare." },
      { title: "Godkänn", description: "Åtgärder med högre risk väntar på mänskligt godkännande." },
      { title: "Blockera", description: "Otillåtna eller osäkra förfrågningar stoppas." },
      { title: "Revision", description: "Varje beslut lämnar spår efter sig." }
    ]
  },
  why: {
    kicker: "Varför AI Tower",
    title: "Byggt för att göra AI-kontroll praktisk",
    cards: [
      {
        title: "Tillämpa policy innan AI agerar",
        description: "Placera policy där besluten faktiskt tas, inte bara i dokument."
      },
      {
        title: "Mänskligt godkännande vid risk",
        description: "Behåll känsliga eller högriskåtgärder under mänsklig kontroll."
      },
      {
        title: "Revisionsklar dokumentation",
        description: "Skapa ett tydligt spår av beslut, godkännanden och utfall."
      },
      {
        title: "Enkel SaaS-setup för SMB",
        description: "Kom igång snabbt utan tunga enterprise-projekt."
      }
    ]
  },
  who: {
    kicker: "Vem det är för",
    title: "Skapat för team som behöver kontroll utan komplexitet",
    items: [
      "SMB som använder AI",
      "Reglerade team",
      "Finans och offentlig sektor",
      "Företag som hanterar känslig data"
    ]
  },
  pricing: {
    kicker: "Priser",
    title: "Börja enkelt. Skala vid behov.",
    description: "Detaljerade planfunktioner kan flyttas till en separat sida senare.",
    plans: [
      {
        name: "Basic",
        badge: "För små team",
        cta: "Starta gratis provperiod",
        summary: "Grundläggande kontroll för team som börjar med AI."
      },
      {
        name: "Pro",
        badge: "För växande team",
        cta: "Starta gratis provperiod",
        summary: "Mer policydjup, godkännanden och utrymme att växa."
      },
      {
        name: "Enterprise",
        badge: "För komplexa miljöer",
        cta: "Book demo",
        summary: "Mer avancerad utrullning, kontroll och stöd för större organisationer."
      }
    ]
  },
  security: {
    kicker: "Tillit",
    title: "Byggt för ansvarsfull användning av AI",
    description:
      "AI Tower är utformat för ansvarsfull AI-kontroll utan att samla in mer än nödvändigt.",
    points: [
      "Integritetsfokuserad arkitektur",
      "Kunden behåller kontroll över data",
      "Revisionsmetadata som standard"
    ]
  },
  finalCta: {
    kicker: "Kom igång",
    title: "Ta kontroll över AI innan det blir en risk",
    description: "Starta med en självbetjänad workspace, eller prata med oss om bredare behov."
  },
  contact: {
    kicker: "Kontakt",
    title: "Prata med AI Tower",
    description:
      "Starta en gratis provperiod för praktisk åtkomst, eller boka en demo för att hitta rätt kontrollmodell för teamet."
  },
  footer: {
    rights: "Kontroll, godkännanden och revision för ansvarsfull AI-drift."
  }
});
