import { createDictionary, type Dictionary } from "@/lib/dictionary";
import { en } from "@/dictionaries/en";

export const es: Dictionary = createDictionary(en, {
  meta: {
    title: "Controle la IA antes de que actúe",
    description:
      "AI Tower es la capa de control para la IA. Aplique políticas, aprobaciones, bloqueo y auditoría antes de la ejecución en una solución SaaS autoservicio."
  },
  common: {
    ctaTrial: "Iniciar prueba gratuita",
    ctaPilot: "Solicitar piloto enterprise",
    languageMenu: "Seleccionar idioma"
  },
  nav: {
    pricing: "Precios",
    security: "Confianza",
    contact: "Contacto",
    language: "Idioma"
  },
  hero: {
    eyebrow: "AI Tower | La capa de control para la IA",
    title: "Controle la IA antes de que actúe",
    description:
      "AI Tower ofrece a los equipos una capa de control entre personas, herramientas de IA y proveedores, para que la política se aplique antes de que la IA actúe.",
    stats: ["Política antes de la ejecución", "Aprobación ante riesgo", "Evidencia lista para auditoría"],
    visual: {
      request: "Solicitud del usuario",
      layer: "Capa de control AI Tower",
      allow: "Permitir",
      approval: "Aprobar",
      block: "Bloquear",
      provider: "Proveedor de IA",
      audit: "Auditoría"
    }
  },
  problem: {
    kicker: "Problema",
    title: "Las empresas adoptan la IA más rápido de lo que pueden controlarla.",
    description:
      "La IA ya se usa a diario. El control, la aprobación y la auditoría suelen faltar donde más importan."
  },
  solution: {
    kicker: "Solución",
    title: "Una capa de control con cuatro resultados claros",
    description:
      "AI Tower evalúa las solicitudes antes de la ejecución y convierte la gobernanza en una decisión visible.",
    cards: [
      { title: "Permitir", description: "La actividad segura continúa." },
      { title: "Aprobar", description: "Las acciones de mayor riesgo esperan aprobación humana." },
      { title: "Bloquear", description: "Se detienen las solicitudes no autorizadas o inseguras." },
      { title: "Auditoría", description: "Cada decisión deja evidencia." }
    ]
  },
  why: {
    kicker: "Por qué AI Tower",
    title: "Diseñado para hacer práctico el control de la IA",
    cards: [
      {
        title: "Aplique políticas antes de que la IA actúe",
        description: "Lleve la política al punto donde se toman las decisiones, no solo a los documentos."
      },
      {
        title: "Aprobación humana ante el riesgo",
        description: "Mantenga las acciones sensibles o de alto impacto bajo control humano."
      },
      {
        title: "Evidencia lista para auditoría",
        description: "Genere un registro claro de decisiones, aprobaciones y resultados."
      },
      {
        title: "Configuración SaaS simple para pymes",
        description: "Empiece rápido sin proyectos enterprise pesados."
      }
    ]
  },
  who: {
    kicker: "Para quién es",
    title: "Hecho para equipos que necesitan control sin complejidad",
    items: [
      "Pymes que usan IA",
      "Equipos regulados",
      "Finanzas y sector público",
      "Empresas que manejan datos sensibles"
    ]
  },
  pricing: {
    kicker: "Precios",
    title: "Empiece simple. Escale cuando lo necesite.",
    description: "Las funciones detalladas de cada plan pueden moverse a una página aparte más adelante.",
    plans: [
      {
        name: "Basic",
        badge: "Para equipos pequeños",
        cta: "Iniciar prueba gratuita",
        summary: "Control esencial para equipos que comienzan con IA."
      },
      {
        name: "Pro",
        badge: "Para equipos en crecimiento",
        cta: "Iniciar prueba gratuita",
        summary: "Más profundidad de política, aprobaciones y espacio para escalar."
      },
      {
        name: "Enterprise",
        badge: "Para entornos complejos",
        cta: "Book demo",
        summary: "Despliegue, control y soporte avanzados para organizaciones más grandes."
      }
    ]
  },
  security: {
    kicker: "Confianza",
    title: "Diseñado para un uso responsable de la IA",
    description:
      "AI Tower está diseñado para un control responsable de la IA sin recopilar más datos de los necesarios.",
    points: [
      "Arquitectura orientada a la privacidad",
      "El cliente mantiene el control de los datos",
      "Metadatos de auditoría por defecto"
    ]
  },
  finalCta: {
    kicker: "Empezar",
    title: "Tome el control de la IA antes de que se convierta en un riesgo",
    description: "Empiece con un workspace autoservicio o hable con nosotros sobre necesidades más amplias."
  },
  contact: {
    kicker: "Contacto",
    title: "Hable con AI Tower",
    description:
      "Inicie una prueba gratuita o reserve una demo para definir el modelo de control adecuado para su equipo."
  }
});
