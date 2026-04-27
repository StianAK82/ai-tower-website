import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const it: Dictionary = createDictionary(en, {
  meta: {
    title: "Controlla l'AI prima che agisca",
    description:
      "AI Tower è il livello di controllo per l'AI. Applica policy, approvazione, blocco e audit prima dell'esecuzione in una soluzione SaaS self-serve."
  },
  common: {
    ctaTrial: "Avvia prova gratuita",
    ctaPilot: "Richiedi pilot enterprise",
    languageMenu: "Seleziona lingua"
  },
  nav: {
    pricing: "Prezzi",
    security: "Affidabilità",
    contact: "Contatto",
    language: "Lingua"
  },
  hero: {
    eyebrow: "AI Tower | Il livello di controllo per l'AI",
    title: "Controlla l'AI prima che agisca",
    description:
      "AI Tower offre ai team un livello di controllo tra persone, strumenti AI e provider, così che la policy venga applicata prima che l'AI agisca.",
    stats: ["Policy prima dell'esecuzione", "Approvazione in caso di rischio", "Evidenza pronta per audit"],
    visual: {
      request: "Richiesta utente",
      layer: "Livello di controllo AI Tower",
      allow: "Consenti",
      approval: "Approva",
      block: "Blocca",
      provider: "Provider AI",
      audit: "Audit"
    }
  },
  problem: {
    kicker: "Problema",
    title: "Le aziende adottano l'AI più velocemente di quanto riescano a controllarla.",
    description:
      "L'AI è già usata ogni giorno. Controllo, approvazione e audit spesso mancano proprio dove servono di più."
  },
  solution: {
    kicker: "Soluzione",
    title: "Un livello di controllo con quattro esiti chiari",
    description:
      "AI Tower valuta le richieste prima dell'esecuzione e rende la governance una decisione visibile.",
    cards: [
      { title: "Consenti", description: "Le attività sicure procedono." },
      { title: "Approva", description: "Le azioni a rischio più alto aspettano l'approvazione umana." },
      { title: "Blocca", description: "Le richieste non autorizzate o non sicure vengono fermate." },
      { title: "Audit", description: "Ogni decisione lascia evidenza." }
    ]
  },
  why: {
    kicker: "Perché AI Tower",
    title: "Progettato per rendere pratico il controllo dell'AI",
    cards: [
      {
        title: "Applica le policy prima che l'AI agisca",
        description: "Porta la policy dove vengono prese le decisioni, non solo nei documenti."
      },
      {
        title: "Approvazione umana per il rischio",
        description: "Mantieni sotto controllo umano le azioni sensibili o ad alto impatto."
      },
      {
        title: "Evidenza pronta per audit",
        description: "Crea una traccia chiara di decisioni, approvazioni e risultati."
      },
      {
        title: "Setup SaaS semplice per PMI",
        description: "Parti rapidamente senza progetti enterprise pesanti."
      }
    ]
  },
  who: {
    kicker: "Per chi è pensato",
    title: "Pensato per team che vogliono controllo senza complessità",
    items: [
      "PMI che usano l'AI",
      "Team regolamentati",
      "Finanza e settore pubblico",
      "Aziende che gestiscono dati sensibili"
    ]
  },
  pricing: {
    kicker: "Prezzi",
    title: "Parti in modo semplice. Scala quando serve.",
    description: "Le funzionalità dettagliate dei piani possono spostarsi in una pagina separata in seguito.",
    plans: [
      {
        name: "Basic",
        badge: "Per piccoli team",
        cta: "Avvia prova gratuita",
        summary: "Controllo essenziale per i team che iniziano con l'AI."
      },
      {
        name: "Pro",
        badge: "Per team in crescita",
        cta: "Avvia prova gratuita",
        summary: "Più profondità nelle policy, approvazioni e spazio per crescere."
      },
      {
        name: "Enterprise",
        badge: "Per ambienti complessi",
        cta: "Book demo",
        summary: "Rollout, controllo e supporto più avanzati per organizzazioni più grandi."
      }
    ]
  },
  security: {
    kicker: "Affidabilità",
    title: "Progettato per un uso responsabile dell'AI",
    description:
      "AI Tower è progettato per un controllo responsabile dell'AI senza raccogliere più dati del necessario.",
    points: [
      "Architettura orientata alla privacy",
      "Il cliente mantiene il controllo dei dati",
      "Metadati di audit per impostazione predefinita"
    ]
  },
  finalCta: {
    kicker: "Inizia",
    title: "Prendi il controllo dell'AI prima che diventi un rischio",
    description: "Inizia con un workspace self-serve oppure parlaci di esigenze più ampie."
  },
  contact: {
    kicker: "Contatto",
    title: "Parla con AI Tower",
    description:
      "Avvia una prova gratuita o prenota una demo per definire il giusto modello di controllo per il tuo team."
  }
});
