import type { Dictionary } from "@/lib/dictionary";

export const en: Dictionary = {
  meta: {
    title: "Control AI before it acts",
    description:
      "AI Tower is the control layer for AI. Enforce policy, approval, blocking, and audit before execution with a premium self-serve SaaS experience.",
    keywords: [
      "AI governance",
      "AI control layer",
      "AI policy enforcement",
      "AI approvals",
      "AI audit trail",
      "self-serve AI security SaaS"
    ]
  },
  common: {
    brand: "AI Tower",
    ctaTrial: "Start free trial",
    ctaTrialHref:
      "https://mail.google.com/mail/?view=cm&to=stian@aitower.no&su=Start%20AI%20Tower%20trial",
    ctaDemo: "Book demo",
    ctaDemoHref:
      "https://mail.google.com/mail/?view=cm&to=stian@aitower.no&su=Book%20AI%20Tower%20demo",
    ctaPilot: "Request enterprise pilot",
    ctaPilotHref:
      "https://mail.google.com/mail/?view=cm&to=stian@aitower.no&su=Enterprise%20pilot%20request",
    navAria: "Primary navigation",
    highlightsAria: "Highlights",
    languageMenu: "Select language"
  },
  nav: {
    product: "Product",
    pricing: "Pricing",
    security: "Trust",
    contact: "Contact",
    language: "Language"
  },
  hero: {
    eyebrow: "AI Tower | The control layer for AI",
    title: "Control AI before it acts",
    description:
      "AI Tower gives teams a control layer between people, AI tools, and providers, so policy is enforced before AI takes action.",
    stats: [
      "Policy before execution",
      "Approval for risk",
      "Audit-ready evidence"
    ],
    visual: {
      request: "User request",
      layer: "AI Tower control layer",
      allow: "Allow",
      approval: "Approve",
      block: "Block",
      provider: "AI provider",
      audit: "Audit"
    }
  },
  problem: {
    id: "product",
    kicker: "Problem",
    title: "Companies are using AI faster than they can control it.",
    description:
      "AI is already in daily use. Control, approval, and audit are often still missing where it matters most."
  },
  solution: {
    kicker: "Solution",
    title: "A control layer with four clear outcomes",
    description:
      "AI Tower evaluates requests before execution and turns governance into a visible decision.",
    cards: [
      {
        title: "Allow",
        description: "Safe activity moves forward."
      },
      {
        title: "Approve",
        description: "Higher-risk actions wait for human sign-off."
      },
      {
        title: "Block",
        description: "Unauthorized or unsafe requests are stopped."
      },
      {
        title: "Audit",
        description: "Every decision leaves evidence behind."
      }
    ]
  },
  why: {
    kicker: "Why AI Tower",
    title: "Built to make AI control practical",
    cards: [
      {
        title: "Enforce policies before AI acts",
        description: "Put policy where decisions happen, not just in documents."
      },
      {
        title: "Human approval for risk",
        description: "Keep sensitive or high-impact actions under human control."
      },
      {
        title: "Audit-ready evidence",
        description: "Create a clear record of decisions, approvals, and outcomes."
      },
      {
        title: "Simple SaaS setup for SMBs",
        description: "Get started quickly without enterprise-heavy rollout work."
      }
    ]
  },
  who: {
    kicker: "Who it is for",
    title: "Made for teams that need control without complexity",
    items: [
      "SMBs using AI",
      "Regulated teams",
      "Finance and public sector",
      "Companies handling sensitive data"
    ]
  },
  pricing: {
    id: "pricing",
    kicker: "Pricing",
    title: "Start simple. Scale when needed.",
    description: "Detailed plan features can expand later. The homepage keeps pricing intentionally light.",
    plans: [
      {
        name: "Basic",
        badge: "For small teams",
        cta: "Start free trial",
        summary: "Essential control for teams getting started with AI."
      },
      {
        name: "Pro",
        badge: "For growing teams",
        cta: "Start free trial",
        summary: "More policy depth, approvals, and room to scale."
      },
      {
        name: "Enterprise",
        badge: "For complex environments",
        cta: "Book demo",
        summary: "Advanced rollout, control, and support for larger organizations."
      }
    ]
  },
  security: {
    id: "security",
    kicker: "Trust",
    title: "Built for responsible AI use",
    description:
      "AI Tower is designed to support responsible AI control without overclaiming or overcollecting.",
    points: [
      "Privacy-first architecture",
      "Customer keeps control of data",
      "Audit metadata by default"
    ]
  },
  finalCta: {
    kicker: "Get started",
    title: "Take control of AI before it becomes a risk",
    description:
      "Start with a self-serve workspace, or talk to us about broader rollout needs."
  },
  contact: {
    id: "contact",
    kicker: "Contact",
    title: "Talk to AI Tower",
    description:
      "Start a free trial for hands-on access, or book a demo to discuss the right control model for your team.",
    email: "stian@aitower.no",
    emailHref: "https://mail.google.com/mail/?view=cm&to=stian@aitower.no&su=Book%20AI%20Tower%20demo",
    phoneDisplay: "+47 994 32 100",
    phoneHref: "tel:+4799432100"
  },
  footer: {
    rights: "Control, approvals, and audit for responsible AI operations."
  }
} as const;
