// Sample catalogue, based on the Leroy Merlin range. Prices are indicative.
// Milestone 2 replaces this file with the Leroy Merlin product API.
import type { Item } from "./types.js";

export const ranges = ["budget", "standard", "premium"] as const;

export const catalog = {
  wallPaint: {
    label: { fr: "Peinture murs", en: "Wall paint" },
    unit: "L",
    products: {
      budget: {
        name: { fr: "Peinture murs mate Luxens Classique", en: "Luxens Classique matt wall paint" },
        packs: [{ size: 0.5, price: 6.9 }, { size: 1, price: 9.9 }, { size: 2.5, price: 16.9 }, { size: 5, price: 21.9 }, { size: 10, price: 27.9 }],
      },
      standard: {
        name: { fr: "Peinture murs mate Luxens Couvrant", en: "Luxens Couvrant matt wall paint" },
        packs: [{ size: 0.5, price: 9.9 }, { size: 1, price: 14.9 }, { size: 2.5, price: 24.9 }, { size: 5, price: 39.9 }, { size: 10, price: 44.9 }],
      },
      premium: {
        name: { fr: "Peinture mate Dulux Valentine Architecte", en: "Dulux Valentine Architecte matt paint" },
        packs: [{ size: 0.5, price: 16.9 }, { size: 1, price: 27.9 }, { size: 2.5, price: 49.9 }, { size: 5, price: 69.9 }, { size: 10, price: 89.9 }],
      },
    },
  },
  ceilingPaint: {
    label: { fr: "Peinture plafond", en: "Ceiling paint" },
    unit: "L",
    products: {
      budget: {
        name: { fr: "Peinture plafond rénovation Luxens", en: "Luxens refresh ceiling paint" },
        packs: [{ size: 2.5, price: 24.9 }],
      },
      standard: {
        name: { fr: "Peinture plafond mate Luxens", en: "Luxens matt ceiling paint" },
        packs: [{ size: 2.5, price: 29.9 }, { size: 5, price: 39.9 }, { size: 10, price: 54.9 }],
      },
      premium: {
        name: { fr: "Peinture plafond Dulux Valentine Performance", en: "Dulux Valentine Performance ceiling paint" },
        packs: [{ size: 2.5, price: 64.9 }, { size: 5, price: 94.9 }],
      },
    },
  },
  roller: {
    label: { fr: "Kit rouleau", en: "Roller kit" },
    unit: "pc",
    products: {
      budget: {
        name: { fr: "Set rouleau Dexter, 180 mm", en: "Dexter roller set, 180 mm" },
        packs: [{ size: 1, price: 11.9 }],
      },
      standard: {
        name: { fr: "Set rouleau et bac Dexter, 180 mm", en: "Dexter roller set with tray, 180 mm" },
        packs: [{ size: 1, price: 15.49 }],
      },
      premium: {
        name: { fr: "Kit 17 pièces avec perche", en: "17-piece kit with extension pole" },
        packs: [{ size: 1, price: 31.03 }],
      },
    },
  },
  tape: {
    label: { fr: "Ruban de masquage", en: "Masking tape" },
    unit: "m",
    products: {
      budget: {
        name: { fr: "Ruban de masquage Dexter, 38 mm", en: "Dexter masking tape, 38 mm" },
        packs: [{ size: 50, price: 5.5 }],
      },
      standard: {
        name: { fr: "Ruban de masquage Dexter, 48 mm", en: "Dexter masking tape, 48 mm" },
        packs: [{ size: 50, price: 6 }],
      },
      premium: {
        name: { fr: "Ruban de masquage Scotch Premium, 48 mm", en: "Scotch Premium masking tape, 48 mm" },
        packs: [{ size: 50, price: 12.9 }],
      },
    },
  },
  dustSheet: {
    label: { fr: "Bâche de protection", en: "Dust sheet" },
    unit: "m²",
    products: {
      budget: {
        name: { fr: "Bâche plastique, 4 × 5 m", en: "Plastic sheet, 4 × 5 m" },
        packs: [{ size: 20, price: 2.5 }],
      },
      standard: {
        name: { fr: "Bâche épaisse Dexter, 4 × 5 m", en: "Dexter thick sheet, 4 × 5 m" },
        packs: [{ size: 20, price: 9.99 }],
      },
      premium: {
        name: { fr: "Feutre absorbant Dexter", en: "Dexter absorbent felt" },
        packs: [{ size: 9, price: 15.9 }],
      },
    },
  },
  laminate: {
    label: { fr: "Sol stratifié", en: "Laminate flooring" },
    unit: "m²",
    products: {
      budget: {
        name: { fr: "Stratifié Artens Napo, 6 mm", en: "Artens Napo laminate, 6 mm" },
        packs: [{ size: 2.73, price: 15.02 }],
      },
      standard: {
        name: { fr: "Stratifié Artens Irene, 8 mm", en: "Artens Irene laminate, 8 mm" },
        packs: [{ size: 1.99, price: 32.84 }],
      },
      premium: {
        name: { fr: "Stratifié chêne Artens Malte, 12 mm", en: "Artens Malte oak laminate, 12 mm" },
        packs: [{ size: 1.44, price: 35.91 }],
      },
    },
  },
  underlay: {
    label: { fr: "Sous-couche", en: "Underlay" },
    unit: "m²",
    products: {
      budget: {
        name: { fr: "Sous-couche Axton Silence, 2 mm", en: "Axton Silence underlay, 2 mm" },
        packs: [{ size: 15, price: 35.85 }],
      },
      standard: {
        name: { fr: "Sous-couche fibre de bois Axton, 3 mm", en: "Axton wood fibre underlay, 3 mm" },
        packs: [{ size: 9.32, price: 26.88 }],
      },
      premium: {
        name: { fr: "Sous-couche Axton Thermo, 5 mm", en: "Axton Thermo underlay, 5 mm" },
        packs: [{ size: 5.5, price: 20.85 }],
      },
    },
  },
  fittingKit: {
    label: { fr: "Kit de pose", en: "Fitting kit" },
    unit: "pc",
    products: {
      budget: {
        name: { fr: "Kit de pose Dexter", en: "Dexter fitting kit" },
        packs: [{ size: 1, price: 9.99 }],
      },
      standard: {
        name: { fr: "Kit de pose Wolfcraft", en: "Wolfcraft fitting kit" },
        packs: [{ size: 1, price: 12.9 }],
      },
      premium: {
        name: { fr: "Kit de pose Quick-Step", en: "Quick-Step fitting kit" },
        packs: [{ size: 1, price: 18.99 }],
      },
    },
  },
} satisfies Record<string, Item>;

export const wallColors = {
  white: "#f7f5f0",
  linen: "#e6d9c3",
  sage: "#a9b99a",
  terracotta: "#cf8260",
  navy: "#3d5474",
} as const;

// Example delivery options.
export const deliveries = {
  pickup: { price: 0 },
  home: { price: 9.9 },
} as const;
