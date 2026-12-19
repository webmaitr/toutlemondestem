export const ENTITIES = {
  agropunk: {
    id: "https://agropunk.org/#organization",
    name: "Agropunk",
    alternateName: "Le Grand Mycélium",
    url: "https://agropunk.org",
    type: "NGO" as const,
  },
  troudever: {
    id: "https://thetroudever.com/#organization",
    name: "The Trou de Ver",
    url: "https://thetroudever.com",
    type: "Organization" as const,
  }
};

export interface SiteMeta {
  key: string;
  name: string;
  url: string;
  pole: 'cœur' | 'publics' | 'pédagogie' | 'économie';
  tagline: string;
  legalEntity: 'agropunk' | 'troudever' | 'hybrid';
}

export const SITES_REGISTRY: Record<string, SiteMeta> = {
  agropunk: {
    key: "agropunk",
    name: "Agropunk",
    url: "https://agropunk.org",
    pole: "cœur",
    tagline: "Communs, recherche-action participative et transition alimentaire (ODD2)",
    legalEntity: "agropunk"
  },
  thetroudever: {
    key: "thetroudever",
    name: "The Trou de Ver",
    url: "https://thetroudever.com",
    pole: "cœur",
    tagline: "SASU à mission : ingénierie pédagogique, web éco-conçu et RSE",
    legalEntity: "troudever"
  },
  llovr: {
    key: "llovr",
    name: "LLOVR",
    url: "https://llovr.fr",
    pole: "pédagogie",
    tagline: "Méthodes pédagogiques inclusives, capabilité éducative et droit de ne pas se former",
    legalEntity: "hybrid"
  },
  toutlemondestem: {
    key: "toutlemondestem",
    name: "Tout le Monde STEM",
    url: "https://toutlemondestem.fr",
    pole: "pédagogie",
    tagline: "Sciences, écologie poussée et permaculture pour tous",
    legalEntity: "hybrid"
  },
  sortirlatete: {
    key: "sortirlatete",
    name: "Sortir la Tête",
    url: "https://sortirlatete.fr",
    pole: "publics",
    tagline: "Hub de l'innovation sociale par les classes populaires et démocratie continue",
    legalEntity: "agropunk"
  },
  entredeuxsonneries: {
    key: "entredeuxsonneries",
    name: "Entre Deux Sonneries",
    url: "https://entredeuxsonneries.fr",
    pole: "publics",
    tagline: "Parentalité citoyenne et rôle politique des parents",
    legalEntity: "agropunk"
  },
  gpecpunk: {
    key: "gpecpunk",
    name: "GPECpunk",
    url: "https://gpecpunk.fr",
    pole: "pédagogie",
    tagline: "Parcours citoyen et socle de compétences via la vie associative",
    legalEntity: "agropunk"
  },
  lanimalim: {
    key: "lanimalim",
    name: "L'Animalim",
    url: "https://lanimalim.fr",
    pole: "pédagogie",
    tagline: "Alimentation durable pratique de la fourche à la fourchette",
    legalEntity: "agropunk"
  },
  lesnutons: {
    key: "lesnutons",
    name: "Les Nutons",
    url: "https://lesnutons.fr",
    pole: "publics",
    tagline: "Fictions solarpunk et récits des porte-parole du Mycélium",
    legalEntity: "agropunk"
  },
  labeillesolidaire: {
    key: "labeillesolidaire",
    name: "L'Abeille Solidaire",
    url: "https://labeillesolidaire.eu",
    pole: "économie",
    tagline: "Doughnut économie et économie sociale et solidaire internationale",
    legalEntity: "hybrid"
  },
  marasmesarcasme: {
    key: "marasmesarcasme",
    name: "Marasme, Sarcasme et Maracas",
    url: "https://marasme-sarcasme-et-maracas.fr",
    pole: "économie",
    tagline: "Chroniques satiriques sur l'inaction climatique et les discriminations",
    legalEntity: "agropunk"
  },
  fleplus: {
    key: "fleplus",
    name: "FLE Plus",
    url: "https://fle-plus.fr",
    pole: "pédagogie",
    tagline: "Accompagnement linguistique et citoyen pour les publics allophones",
    legalEntity: "agropunk"
  },
  businessetpoesie: {
    key: "businessetpoesie",
    name: "Business & Poésie",
    url: "https://businessetpoesie.fr",
    pole: "économie",
    tagline: "Ikigaï, bilans de compétences et entrepreneuriat couteau suisse",
    legalEntity: "hybrid"
  },
  renfort: {
    key: "renfort",
    name: "Renfort",
    url: "https://renfort.fr",
    pole: "publics",
    tagline: "Association d'aide alimentaire et laboratoire d'expériences solidaires",
    legalEntity: "agropunk"
  },
  ureic: {
    key: "ureic",
    name: "UREIC",
    url: "https://ureic.fr",
    pole: "pédagogie",
    tagline: "Université nomade de l'intelligence collective",
    legalEntity: "hybrid"
  }
};