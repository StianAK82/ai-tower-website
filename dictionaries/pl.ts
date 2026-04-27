import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const pl: Dictionary = createDictionary(en, {
  meta: {
    title: "Kontroluj AI, zanim zacznie działać",
    description:
      "AI Tower to warstwa kontroli dla AI. Wymuszaj polityki, akceptację, blokowanie i audyt przed wykonaniem w modelu self-serve SaaS."
  },
  common: {
    ctaTrial: "Rozpocznij bezpłatny okres próbny",
    ctaPilot: "Poproś o pilota enterprise",
    languageMenu: "Wybierz język"
  },
  nav: {
    pricing: "Cennik",
    security: "Zaufanie",
    contact: "Kontakt",
    language: "Język"
  },
  hero: {
    eyebrow: "AI Tower | Warstwa kontroli dla AI",
    title: "Kontroluj AI, zanim zacznie działać",
    description:
      "AI Tower daje zespołom warstwę kontroli między ludźmi, narzędziami AI i dostawcami, aby polityki były egzekwowane zanim AI podejmie działanie.",
    stats: ["Polityka przed wykonaniem", "Akceptacja przy ryzyku", "Dowody gotowe do audytu"],
    visual: {
      request: "Żądanie użytkownika",
      layer: "Warstwa kontroli AI Tower",
      allow: "Zezwól",
      approval: "Zatwierdź",
      block: "Zablokuj",
      provider: "Dostawca AI",
      audit: "Audyt"
    }
  },
  problem: {
    kicker: "Problem",
    title: "Firmy wdrażają AI szybciej, niż są w stanie ją kontrolować.",
    description:
      "AI jest już używana na co dzień. Kontrola, akceptacja i audyt często nie istnieją tam, gdzie są najbardziej potrzebne."
  },
  solution: {
    kicker: "Rozwiązanie",
    title: "Warstwa kontroli z czterema jasnymi wynikami",
    description:
      "AI Tower ocenia żądania przed wykonaniem i zamienia governance w widoczną decyzję.",
    cards: [
      { title: "Zezwól", description: "Bezpieczna aktywność może przejść dalej." },
      { title: "Zatwierdź", description: "Działania o wyższym ryzyku czekają na akceptację człowieka." },
      { title: "Zablokuj", description: "Nieautoryzowane lub niebezpieczne żądania są zatrzymywane." },
      { title: "Audyt", description: "Każda decyzja zostawia ślad dowodowy." }
    ]
  },
  why: {
    kicker: "Dlaczego AI Tower",
    title: "Zaprojektowane, aby kontrola AI była praktyczna",
    cards: [
      {
        title: "Egzekwuj polityki zanim AI zadziała",
        description: "Umieść politykę tam, gdzie zapadają decyzje, a nie tylko w dokumentach."
      },
      {
        title: "Ludzka akceptacja przy ryzyku",
        description: "Utrzymuj wrażliwe lub wysoko wpływowe działania pod kontrolą człowieka."
      },
      {
        title: "Dowody gotowe do audytu",
        description: "Twórz wyraźny ślad decyzji, akceptacji i wyników."
      },
      {
        title: "Prosty model SaaS dla SMB",
        description: "Wystartuj szybko bez ciężkich projektów enterprise."
      }
    ]
  },
  who: {
    kicker: "Dla kogo",
    title: "Stworzone dla zespołów, które potrzebują kontroli bez złożoności",
    items: [
      "MŚP korzystające z AI",
      "Zespoły regulowane",
      "Finanse i sektor publiczny",
      "Firmy obsługujące dane wrażliwe"
    ]
  },
  pricing: {
    kicker: "Cennik",
    title: "Zacznij prosto. Skaluj, gdy będzie trzeba.",
    description: "Szczegółowe funkcje planów można później przenieść na osobną stronę.",
    plans: [
      {
        name: "Basic",
        badge: "Dla małych zespołów",
        cta: "Rozpocznij bezpłatny okres próbny",
        summary: "Podstawowa kontrola dla zespołów rozpoczynających pracę z AI."
      },
      {
        name: "Pro",
        badge: "Dla rosnących zespołów",
        cta: "Rozpocznij bezpłatny okres próbny",
        summary: "Większa głębia polityk, akceptacje i przestrzeń do skalowania."
      },
      {
        name: "Enterprise",
        badge: "Dla złożonych środowisk",
        cta: "Book demo",
        summary: "Bardziej zaawansowane wdrożenie, kontrola i wsparcie dla większych organizacji."
      }
    ]
  },
  security: {
    kicker: "Zaufanie",
    title: "Stworzone do odpowiedzialnego użycia AI",
    description:
      "AI Tower zostało zaprojektowane do odpowiedzialnej kontroli AI bez zbierania większej ilości danych niż to konieczne.",
    points: [
      "Architektura zorientowana na prywatność",
      "Klient zachowuje kontrolę nad danymi",
      "Metadane audytowe domyślnie"
    ]
  },
  finalCta: {
    kicker: "Zacznij",
    title: "Przejmij kontrolę nad AI, zanim stanie się ryzykiem",
    description: "Zacznij od self-serve workspace albo porozmawiaj z nami o szerszych potrzebach."
  },
  contact: {
    kicker: "Kontakt",
    title: "Porozmawiaj z AI Tower",
    description:
      "Rozpocznij bezpłatny okres próbny lub umów demo, aby dobrać odpowiedni model kontroli dla zespołu."
  }
});
