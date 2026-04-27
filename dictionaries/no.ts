import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const no: Dictionary = createDictionary(en, {
  meta: {
    title: "Kontroller AI før den handler",
    description:
      "AI Tower er kontrollaget for AI. Håndhev policy, godkjenning, blokkering og revisjon før utførelse i en selvbetjent SaaS-løsning.",
    keywords: [
      "AI-styring",
      "kontrollag for AI",
      "AI policyhåndheving",
      "AI godkjenninger",
      "AI revisjonsspor",
      "self-serve AI sikkerhet SaaS"
    ]
  },
  common: {
    brand: "AI Tower",
    ctaTrial: "Start gratis prøveperiode",
    ctaDemo: "Book demo",
    ctaPilot: "Be om enterprise-pilot",
    navAria: "Hovednavigasjon",
    highlightsAria: "Høydepunkter",
    languageMenu: "Velg språk"
  },
  nav: {
    product: "Produkt",
    pricing: "Priser",
    security: "Tillit",
    contact: "Kontakt",
    language: "Språk"
  },
  hero: {
    eyebrow: "AI Tower | Kontrollaget for AI",
    title: "Kontroller AI før den handler",
    description:
      "AI Tower gir team et kontrollag mellom mennesker, AI-verktøy og leverandører, slik at policy håndheves før AI får handle.",
    stats: [
      "Policy før utførelse",
      "Godkjenning ved risiko",
      "Revisjonsklar dokumentasjon"
    ],
    visual: {
      request: "Brukerforespørsel",
      layer: "AI Tower kontrollag",
      allow: "Tillat",
      approval: "Godkjenn",
      block: "Blokker",
      provider: "AI-leverandør",
      audit: "Revisjon"
    }
  },
  problem: {
    id: "product",
    kicker: "Problem",
    title: "Virksomheter tar i bruk AI raskere enn de klarer å kontrollere det.",
    description:
      "AI brukes allerede i hverdagen. Kontroll, godkjenning og revisjon mangler ofte der det betyr mest."
  },
  solution: {
    kicker: "Løsning",
    title: "Et kontrollag med fire tydelige utfall",
    description:
      "AI Tower vurderer forespørsler før utførelse og gjør styring til en synlig beslutning.",
    cards: [
      {
        title: "Tillat",
        description: "Trygg aktivitet går videre."
      },
      {
        title: "Godkjenn",
        description: "Handlinger med høyere risiko venter på menneskelig godkjenning."
      },
      {
        title: "Blokker",
        description: "Uautoriserte eller utrygge forespørsler stoppes."
      },
      {
        title: "Revisjon",
        description: "Hver beslutning etterlater dokumentasjon."
      }
    ]
  },
  why: {
    kicker: "Hvorfor AI Tower",
    title: "Bygget for å gjøre AI-kontroll praktisk",
    cards: [
      {
        title: "Håndhev policy før AI handler",
        description: "Plasser policy der beslutningene tas, ikke bare i dokumenter."
      },
      {
        title: "Menneskelig godkjenning ved risiko",
        description: "Hold sensitive eller høypåvirkende handlinger under menneskelig kontroll."
      },
      {
        title: "Revisjonsklar dokumentasjon",
        description: "Skap et tydelig spor av beslutninger, godkjenninger og utfall."
      },
      {
        title: "Enkel SaaS-oppsett for SMB",
        description: "Kom raskt i gang uten tunge enterprise-prosjekter."
      }
    ]
  },
  who: {
    kicker: "Hvem det er for",
    title: "Laget for team som trenger kontroll uten kompleksitet",
    items: [
      "SMB-er som bruker AI",
      "Regulerte team",
      "Finans og offentlig sektor",
      "Virksomheter som håndterer sensitiv data"
    ]
  },
  pricing: {
    id: "pricing",
    kicker: "Priser",
    title: "Start enkelt. Skaler ved behov.",
    description: "Detaljerte planfunksjoner kan komme på en egen side senere. Her holder vi prisbildet bevisst lett.",
    plans: [
      {
        name: "Basic",
        badge: "For små team",
        cta: "Start gratis prøveperiode",
        summary: "Grunnleggende kontroll for team som starter med AI."
      },
      {
        name: "Pro",
        badge: "For voksende team",
        cta: "Start gratis prøveperiode",
        summary: "Mer policy-dybde, godkjenninger og rom for å skalere."
      },
      {
        name: "Enterprise",
        badge: "For komplekse miljøer",
        cta: "Book demo",
        summary: "Mer avansert utrulling, kontroll og støtte for større organisasjoner."
      }
    ]
  },
  security: {
    id: "security",
    kicker: "Tillit",
    title: "Bygget for ansvarlig bruk av AI",
    description:
      "AI Tower er utviklet for ansvarlig AI-kontroll uten å overdrive eller samle inn mer enn nødvendig.",
    points: [
      "Personvernorientert arkitektur",
      "Kunden beholder kontroll over data",
      "Revisjonsmetadata som standard"
    ]
  },
  finalCta: {
    kicker: "Kom i gang",
    title: "Ta kontroll over AI før det blir en risiko",
    description:
      "Start med et selvbetjent workspace, eller snakk med oss om bredere behov for utrulling."
  },
  contact: {
    id: "contact",
    kicker: "Kontakt",
    title: "Snakk med AI Tower",
    description:
      "Start en gratis prøveperiode for praktisk tilgang, eller book en demo for å finne riktig kontrollmodell for teamet.",
    email: "stian@aitower.no",
    emailHref: "https://mail.google.com/mail/?view=cm&to=stian@aitower.no&su=Book%20AI%20Tower%20demo",
    phoneDisplay: "+47 994 32 100",
    phoneHref: "tel:+4799432100"
  },
  footer: {
    rights: "Kontroll, godkjenninger og revisjon for ansvarlig AI-drift."
  }
});
