export type Dictionary = {
  meta: {
    title: string;
    description: string;
    keywords: string[];
  };
  common: {
    brand: string;
    ctaTrial: string;
    ctaTrialHref: string;
    ctaDemo: string;
    ctaDemoHref: string;
    ctaPilot: string;
    ctaPilotHref: string;
    navAria: string;
    highlightsAria: string;
    languageMenu: string;
  };
  nav: {
    product: string;
    pricing: string;
    security: string;
    contact: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    stats: string[];
    visual: {
      request: string;
      layer: string;
      allow: string;
      approval: string;
      block: string;
      provider: string;
      audit: string;
    };
  };
  problem: {
    id: string;
    kicker: string;
    title: string;
    description: string;
  };
  solution: {
    kicker: string;
    title: string;
    description: string;
    cards: Array<{
      title: string;
      description: string;
    }>;
  };
  why: {
    kicker: string;
    title: string;
    cards: Array<{
      title: string;
      description: string;
    }>;
  };
  who: {
    kicker: string;
    title: string;
    items: string[];
  };
  pricing: {
    id: string;
    kicker: string;
    title: string;
    description: string;
    plans: Array<{
      name: string;
      badge: string;
      cta: string;
      summary: string;
    }>;
  };
  security: {
    id: string;
    kicker: string;
    title: string;
    description: string;
    points: string[];
  };
  finalCta: {
    kicker: string;
    title: string;
    description: string;
  };
  contact: {
    id: string;
    kicker: string;
    title: string;
    description: string;
    email: string;
    emailHref: string;
    phoneDisplay: string;
    phoneHref: string;
  };
  footer: {
    rights: string;
  };
};

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends Array<infer U>
    ? Array<U extends object ? DeepPartial<U> : U>
    : T[K] extends object
      ? DeepPartial<T[K]>
      : T[K];
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function createDictionary<T>(base: T, overrides: DeepPartial<T>): T {
  const result = structuredClone(base);

  return merge(result, overrides);
}

function merge<T>(target: T, source: DeepPartial<T>): T {
  for (const key of Object.keys(source) as Array<keyof T>) {
    const sourceValue = source[key];

    if (sourceValue === undefined) {
      continue;
    }

    const targetValue = target[key];

    if (Array.isArray(sourceValue)) {
      target[key] = sourceValue as T[keyof T];
      continue;
    }

    if (isPlainObject(targetValue) && isPlainObject(sourceValue)) {
      target[key] = merge(
        structuredClone(targetValue) as T[keyof T],
        sourceValue as DeepPartial<T[keyof T]>
      );
      continue;
    }

    target[key] = sourceValue as T[keyof T];
  }

  return target;
}
