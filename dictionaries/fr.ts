import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const fr: Dictionary = createDictionary(en, {
  meta: {
    title: "Contrôlez l'IA avant qu'elle n'agisse",
    description:
      "AI Tower est la couche de contrôle pour l'IA. Appliquez politiques, approbations, blocages et audit avant l'exécution dans une offre SaaS en libre-service."
  },
  common: {
    ctaTrial: "Démarrer l'essai gratuit",
    ctaPilot: "Demander un pilote enterprise",
    highlightsAria: "Points clés",
    languageMenu: "Choisir la langue"
  },
  nav: {
    pricing: "Tarifs",
    security: "Confiance",
    contact: "Contact",
    language: "Langue"
  },
  hero: {
    eyebrow: "AI Tower | La couche de contrôle pour l'IA",
    title: "Contrôlez l'IA avant qu'elle n'agisse",
    description:
      "AI Tower donne aux équipes une couche de contrôle entre les personnes, les outils d'IA et les fournisseurs, afin que la politique soit appliquée avant que l'IA n'agisse.",
    stats: ["Politique avant exécution", "Approbation en cas de risque", "Preuves prêtes pour audit"],
    visual: {
      request: "Demande utilisateur",
      layer: "Couche de contrôle AI Tower",
      allow: "Autoriser",
      approval: "Approuver",
      block: "Bloquer",
      provider: "Fournisseur d'IA",
      audit: "Audit"
    }
  },
  problem: {
    kicker: "Problème",
    title: "Les entreprises adoptent l'IA plus vite qu'elles ne la contrôlent.",
    description:
      "L'IA est déjà utilisée au quotidien. Le contrôle, l'approbation et l'audit manquent souvent là où ils comptent le plus."
  },
  solution: {
    kicker: "Solution",
    title: "Une couche de contrôle avec quatre résultats clairs",
    description:
      "AI Tower évalue les demandes avant exécution et transforme la gouvernance en décision visible.",
    cards: [
      { title: "Autoriser", description: "Les activités sûres avancent." },
      { title: "Approuver", description: "Les actions plus risquées attendent une validation humaine." },
      { title: "Bloquer", description: "Les demandes non autorisées ou risquées sont stoppées." },
      { title: "Audit", description: "Chaque décision laisse une preuve exploitable." }
    ]
  },
  why: {
    kicker: "Pourquoi AI Tower",
    title: "Conçu pour rendre le contrôle de l'IA concret",
    cards: [
      {
        title: "Appliquer les politiques avant que l'IA n'agisse",
        description: "Placez la politique là où les décisions sont prises, pas seulement dans des documents."
      },
      {
        title: "Validation humaine en cas de risque",
        description: "Gardez les actions sensibles ou à fort impact sous contrôle humain."
      },
      {
        title: "Preuves prêtes pour audit",
        description: "Créez une trace claire des décisions, validations et résultats."
      },
      {
        title: "Mise en place SaaS simple pour les PME",
        description: "Démarrez rapidement sans projet enterprise lourd."
      }
    ]
  },
  who: {
    kicker: "Pour qui",
    title: "Pensé pour les équipes qui veulent du contrôle sans complexité",
    items: [
      "PME utilisant l'IA",
      "Équipes réglementées",
      "Finance et secteur public",
      "Entreprises traitant des données sensibles"
    ]
  },
  pricing: {
    kicker: "Tarifs",
    title: "Commencez simplement. Évoluez quand il le faut.",
    description: "Les détails complets des offres pourront vivre sur une page dédiée plus tard.",
    plans: [
      {
        name: "Basic",
        badge: "Pour petites équipes",
        cta: "Démarrer l'essai gratuit",
        summary: "Le contrôle essentiel pour les équipes qui démarrent avec l'IA."
      },
      {
        name: "Pro",
        badge: "Pour équipes en croissance",
        cta: "Démarrer l'essai gratuit",
        summary: "Plus de profondeur de politique, d'approbations et de capacité à évoluer."
      },
      {
        name: "Enterprise",
        badge: "Pour environnements complexes",
        cta: "Book demo",
        summary: "Déploiement, contrôle et accompagnement avancés pour les grandes organisations."
      }
    ]
  },
  security: {
    kicker: "Confiance",
    title: "Conçu pour un usage responsable de l'IA",
    description:
      "AI Tower est conçu pour un contrôle responsable de l'IA sans collecter plus de données que nécessaire.",
    points: [
      "Architecture orientée confidentialité",
      "Le client garde le contrôle des données",
      "Métadonnées d'audit par défaut"
    ]
  },
  finalCta: {
    kicker: "Commencer",
    title: "Prenez le contrôle de l'IA avant qu'elle ne devienne un risque",
    description:
      "Commencez avec un workspace en libre-service, ou contactez-nous pour des besoins plus larges."
  },
  contact: {
    kicker: "Contact",
    title: "Parlez à AI Tower",
    description:
      "Démarrez un essai gratuit ou réservez une démo pour définir le bon modèle de contrôle pour votre équipe."
  }
});
