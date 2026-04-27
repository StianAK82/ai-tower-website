import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const de: Dictionary = createDictionary(en, {
  meta: {
    title: "Kontrollieren Sie KI, bevor sie handelt",
    description:
      "AI Tower ist die Kontrollebene für KI. Erzwingen Sie Richtlinien, Freigaben, Blockierung und Audit vor der Ausführung in einer Self-Serve-SaaS."
  },
  common: {
    ctaTrial: "Kostenlose Testphase starten",
    ctaPilot: "Enterprise-Pilot anfragen",
    languageMenu: "Sprache wählen"
  },
  nav: {
    pricing: "Preise",
    security: "Vertrauen",
    contact: "Kontakt",
    language: "Sprache"
  },
  hero: {
    eyebrow: "AI Tower | Die Kontrollebene für KI",
    title: "Kontrollieren Sie KI, bevor sie handelt",
    description:
      "AI Tower gibt Teams eine Kontrollebene zwischen Menschen, KI-Tools und Anbietern, damit Richtlinien durchgesetzt werden, bevor KI aktiv wird.",
    stats: ["Richtlinien vor Ausführung", "Freigabe bei Risiko", "Audit-fähige Nachweise"],
    visual: {
      request: "Benutzeranfrage",
      layer: "AI Tower Kontrollebene",
      allow: "Erlauben",
      approval: "Freigeben",
      block: "Blockieren",
      provider: "KI-Anbieter",
      audit: "Audit"
    }
  },
  problem: {
    kicker: "Problem",
    title: "Unternehmen nutzen KI schneller, als sie sie kontrollieren können.",
    description:
      "KI ist bereits im täglichen Einsatz. Kontrolle, Freigabe und Audit fehlen oft genau dort, wo sie am wichtigsten sind."
  },
  solution: {
    kicker: "Lösung",
    title: "Eine Kontrollebene mit vier klaren Ergebnissen",
    description:
      "AI Tower bewertet Anfragen vor der Ausführung und macht Governance zu einer sichtbaren Entscheidung.",
    cards: [
      { title: "Erlauben", description: "Sichere Aktivitäten laufen weiter." },
      { title: "Freigeben", description: "Aktionen mit höherem Risiko warten auf menschliche Freigabe." },
      { title: "Blockieren", description: "Unzulässige oder unsichere Anfragen werden gestoppt." },
      { title: "Audit", description: "Jede Entscheidung hinterlässt Nachweise." }
    ]
  },
  why: {
    kicker: "Warum AI Tower",
    title: "Gebaut, um KI-Kontrolle praktikabel zu machen",
    cards: [
      {
        title: "Richtlinien durchsetzen, bevor KI handelt",
        description: "Platzieren Sie Richtlinien dort, wo Entscheidungen fallen, nicht nur in Dokumenten."
      },
      {
        title: "Menschliche Freigabe bei Risiko",
        description: "Behalten Sie sensible oder wirkungsstarke Aktionen unter menschlicher Kontrolle."
      },
      {
        title: "Audit-fähige Nachweise",
        description: "Schaffen Sie eine klare Spur von Entscheidungen, Freigaben und Ergebnissen."
      },
      {
        title: "Einfaches SaaS-Setup für SMBs",
        description: "Schnell starten, ohne schwere Enterprise-Projekte."
      }
    ]
  },
  who: {
    kicker: "Für wen es ist",
    title: "Gemacht für Teams, die Kontrolle ohne Komplexität brauchen",
    items: [
      "KMU mit KI-Nutzung",
      "Regulierte Teams",
      "Finanzwesen und öffentlicher Sektor",
      "Unternehmen mit sensiblen Daten"
    ]
  },
  pricing: {
    kicker: "Preise",
    title: "Einfach starten. Bei Bedarf skalieren.",
    description: "Detaillierte Planfunktionen können später auf eine eigene Seite ausgelagert werden.",
    plans: [
      {
        name: "Basic",
        badge: "Für kleine Teams",
        cta: "Kostenlose Testphase starten",
        summary: "Wesentliche Kontrolle für Teams, die mit KI beginnen."
      },
      {
        name: "Pro",
        badge: "Für wachsende Teams",
        cta: "Kostenlose Testphase starten",
        summary: "Mehr Richtlinientiefe, Freigaben und Raum zum Skalieren."
      },
      {
        name: "Enterprise",
        badge: "Für komplexe Umgebungen",
        cta: "Book demo",
        summary: "Erweiterte Einführung, Kontrolle und Support für größere Organisationen."
      }
    ]
  },
  security: {
    kicker: "Vertrauen",
    title: "Entwickelt für verantwortungsvollen KI-Einsatz",
    description:
      "AI Tower wurde für verantwortungsvolle KI-Kontrolle entwickelt, ohne mehr Daten als nötig zu sammeln.",
    points: [
      "Datenschutzorientierte Architektur",
      "Kunden behalten die Kontrolle über Daten",
      "Audit-Metadaten standardmäßig"
    ]
  },
  finalCta: {
    kicker: "Loslegen",
    title: "Übernehmen Sie die Kontrolle über KI, bevor sie zum Risiko wird",
    description: "Starten Sie mit einem Self-Serve-Workspace oder sprechen Sie mit uns über breitere Anforderungen."
  },
  contact: {
    kicker: "Kontakt",
    title: "Sprechen Sie mit AI Tower",
    description:
      "Starten Sie eine kostenlose Testphase oder buchen Sie eine Demo, um das passende Kontrollmodell für Ihr Team zu finden."
  }
});
