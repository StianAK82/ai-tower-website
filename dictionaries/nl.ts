import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const nl: Dictionary = createDictionary(en, {
  meta: {
    title: "Beheer AI voordat het handelt",
    description:
      "AI Tower is de control-laag voor AI. Pas beleid, goedkeuring, blokkering en audit toe vóór uitvoering in een self-serve SaaS-oplossing."
  },
  common: {
    ctaTrial: "Start gratis proefperiode",
    ctaPilot: "Vraag enterprise-pilot aan",
    languageMenu: "Taal kiezen"
  },
  nav: {
    pricing: "Prijzen",
    security: "Vertrouwen",
    contact: "Contact",
    language: "Taal"
  },
  hero: {
    eyebrow: "AI Tower | De control-laag voor AI",
    title: "Beheer AI voordat het handelt",
    description:
      "AI Tower geeft teams een control-laag tussen mensen, AI-tools en aanbieders, zodat beleid wordt afgedwongen voordat AI handelt.",
    stats: ["Beleid vóór uitvoering", "Goedkeuring bij risico", "Auditklare bewijsvoering"],
    visual: {
      request: "Gebruikersverzoek",
      layer: "AI Tower control-laag",
      allow: "Toestaan",
      approval: "Goedkeuren",
      block: "Blokkeren",
      provider: "AI-provider",
      audit: "Audit"
    }
  },
  problem: {
    kicker: "Probleem",
    title: "Bedrijven gebruiken AI sneller dan ze het kunnen beheersen.",
    description:
      "AI wordt al dagelijks gebruikt. Controle, goedkeuring en audit ontbreken vaak waar het het belangrijkst is."
  },
  solution: {
    kicker: "Oplossing",
    title: "Een control-laag met vier duidelijke uitkomsten",
    description:
      "AI Tower beoordeelt verzoeken vóór uitvoering en maakt governance tot een zichtbare beslissing.",
    cards: [
      { title: "Toestaan", description: "Veilige activiteit gaat door." },
      { title: "Goedkeuren", description: "Acties met hoger risico wachten op menselijke goedkeuring." },
      { title: "Blokkeren", description: "Ongeautoriseerde of onveilige verzoeken worden gestopt." },
      { title: "Audit", description: "Elke beslissing laat bewijs achter." }
    ]
  },
  why: {
    kicker: "Waarom AI Tower",
    title: "Gebouwd om AI-controle praktisch te maken",
    cards: [
      {
        title: "Dwing beleid af voordat AI handelt",
        description: "Plaats beleid waar beslissingen worden genomen, niet alleen in documenten."
      },
      {
        title: "Menselijke goedkeuring bij risico",
        description: "Houd gevoelige of impactvolle acties onder menselijke controle."
      },
      {
        title: "Auditklare bewijsvoering",
        description: "Creëer een duidelijk spoor van beslissingen, goedkeuringen en uitkomsten."
      },
      {
        title: "Eenvoudige SaaS-setup voor mkb",
        description: "Snel starten zonder zware enterprise-projecten."
      }
    ]
  },
  who: {
    kicker: "Voor wie",
    title: "Gemaakt voor teams die controle nodig hebben zonder complexiteit",
    items: [
      "Mkb's die AI gebruiken",
      "Gereguleerde teams",
      "Financiële sector en publieke sector",
      "Bedrijven met gevoelige data"
    ]
  },
  pricing: {
    kicker: "Prijzen",
    title: "Begin eenvoudig. Schaal wanneer nodig.",
    description: "Gedetailleerde planfuncties kunnen later naar een aparte pagina verhuizen.",
    plans: [
      {
        name: "Basic",
        badge: "Voor kleine teams",
        cta: "Start gratis proefperiode",
        summary: "Essentiële controle voor teams die met AI beginnen."
      },
      {
        name: "Pro",
        badge: "Voor groeiende teams",
        cta: "Start gratis proefperiode",
        summary: "Meer beleidsdiepte, goedkeuringen en ruimte om op te schalen."
      },
      {
        name: "Enterprise",
        badge: "Voor complexe omgevingen",
        cta: "Book demo",
        summary: "Geavanceerde uitrol, controle en ondersteuning voor grotere organisaties."
      }
    ]
  },
  security: {
    kicker: "Vertrouwen",
    title: "Gebouwd voor verantwoord AI-gebruik",
    description:
      "AI Tower is ontworpen voor verantwoorde AI-controle zonder meer data te verzamelen dan nodig.",
    points: [
      "Privacygerichte architectuur",
      "De klant behoudt controle over data",
      "Auditmetadata standaard ingeschakeld"
    ]
  },
  finalCta: {
    kicker: "Aan de slag",
    title: "Krijg controle over AI voordat het een risico wordt",
    description: "Begin met een self-serve workspace of praat met ons over bredere behoeften."
  },
  contact: {
    kicker: "Contact",
    title: "Praat met AI Tower",
    description:
      "Start een gratis proefperiode of boek een demo om het juiste control-model voor je team te bepalen."
  }
});
