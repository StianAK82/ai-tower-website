import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const da: Dictionary = createDictionary(en, {
  meta: {
    title: "Kontroller AI før den handler",
    description:
      "AI Tower er kontrollaget for AI. Håndhæv politik, godkendelse, blokering og revision før udførelse i en selvbetjent SaaS-løsning."
  },
  common: {
    ctaTrial: "Start gratis prøveperiode",
    ctaPilot: "Anmod om enterprise-pilot",
    highlightsAria: "Højdepunkter",
    languageMenu: "Vælg sprog"
  },
  nav: {
    pricing: "Priser",
    security: "Tillid",
    contact: "Kontakt",
    language: "Sprog"
  },
  hero: {
    eyebrow: "AI Tower | Kontrollaget for AI",
    title: "Kontroller AI før den handler",
    description:
      "AI Tower giver teams et kontrollag mellem mennesker, AI-værktøjer og leverandører, så politik håndhæves før AI får lov til at handle.",
    stats: ["Politik før udførelse", "Godkendelse ved risiko", "Revisionsklar dokumentation"],
    visual: {
      request: "Brugeranmodning",
      layer: "AI Tower kontrollag",
      allow: "Tillad",
      approval: "Godkend",
      block: "Blokér",
      provider: "AI-leverandør",
      audit: "Revision"
    }
  },
  problem: {
    kicker: "Problem",
    title: "Virksomheder tager AI i brug hurtigere, end de kan kontrollere det.",
    description:
      "AI bruges allerede i hverdagen. Kontrol, godkendelse og revision mangler ofte dér, hvor det betyder mest."
  },
  solution: {
    kicker: "Løsning",
    title: "Et kontrollag med fire tydelige udfald",
    description: "AI Tower vurderer anmodninger før udførelse og gør styring til en synlig beslutning.",
    cards: [
      { title: "Tillad", description: "Sikker aktivitet går videre." },
      { title: "Godkend", description: "Handlinger med højere risiko venter på menneskelig godkendelse." },
      { title: "Blokér", description: "Uautoriserede eller usikre anmodninger stoppes." },
      { title: "Revision", description: "Hver beslutning efterlader dokumentation." }
    ]
  },
  why: {
    kicker: "Hvorfor AI Tower",
    title: "Bygget til at gøre AI-kontrol praktisk",
    cards: [
      {
        title: "Håndhæv politik før AI handler",
        description: "Placér politik dér, hvor beslutninger træffes, ikke kun i dokumenter."
      },
      {
        title: "Menneskelig godkendelse ved risiko",
        description: "Hold følsomme eller højpåvirkende handlinger under menneskelig kontrol."
      },
      {
        title: "Revisionsklar dokumentation",
        description: "Skab et tydeligt spor af beslutninger, godkendelser og udfald."
      },
      {
        title: "Enkel SaaS-opsætning for SMB",
        description: "Kom hurtigt i gang uden tunge enterprise-projekter."
      }
    ]
  },
  who: {
    kicker: "Hvem det er til",
    title: "Skabt til teams, der har brug for kontrol uden kompleksitet",
    items: [
      "SMB'er der bruger AI",
      "Regulerede teams",
      "Finans og offentlig sektor",
      "Virksomheder med følsomme data"
    ]
  },
  pricing: {
    kicker: "Priser",
    title: "Start enkelt. Skalér efter behov.",
    description: "Detaljerede planfunktioner kan senere flyttes til en separat side.",
    plans: [
      {
        name: "Basic",
        badge: "Til små teams",
        cta: "Start gratis prøveperiode",
        summary: "Grundlæggende kontrol for teams, der begynder med AI."
      },
      {
        name: "Pro",
        badge: "Til voksende teams",
        cta: "Start gratis prøveperiode",
        summary: "Mere politikdybde, godkendelser og plads til at vokse."
      },
      {
        name: "Enterprise",
        badge: "Til komplekse miljøer",
        cta: "Book demo",
        summary: "Mere avanceret udrulning, kontrol og støtte til større organisationer."
      }
    ]
  },
  security: {
    kicker: "Tillid",
    title: "Bygget til ansvarlig brug af AI",
    description:
      "AI Tower er udviklet til ansvarlig AI-kontrol uden at indsamle mere end nødvendigt.",
    points: [
      "Privacy-first arkitektur",
      "Kunden bevarer kontrollen over data",
      "Revisionsmetadata som standard"
    ]
  },
  finalCta: {
    kicker: "Kom i gang",
    title: "Tag kontrol over AI, før det bliver en risiko",
    description: "Start med et selvbetjent workspace, eller tal med os om bredere behov."
  },
  contact: {
    kicker: "Kontakt",
    title: "Tal med AI Tower",
    description:
      "Start en gratis prøveperiode for praktisk adgang, eller book en demo for at finde den rette kontrolmodel for teamet."
  },
  footer: {
    rights: "Kontrol, godkendelser og revision til ansvarlig AI-drift."
  }
});
