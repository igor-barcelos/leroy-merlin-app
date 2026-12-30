// Sample catalogue, based on the Leroy Merlin range. Prices are indicative.
// Milestone 2 replaces this file with the Leroy Merlin product API.
import type { Item } from "./types.js";

export const ranges = ["budget", "standard", "premium"] as const;

export const catalog = {
  wallPaint: {
    label: "Wall paint",
    unit: "L",
    products: {
      budget: {
        name: "Luxens Classique matt wall paint",
        packs: [{ size: 0.5, price: 6.9 }, { size: 1, price: 9.9 }, { size: 2.5, price: 16.9 }, { size: 5, price: 21.9 }, { size: 10, price: 27.9 }],
      },
      standard: {
        name: "Luxens Couvrant matt wall paint",
        packs: [{ size: 0.5, price: 9.9 }, { size: 1, price: 14.9 }, { size: 2.5, price: 24.9 }, { size: 5, price: 39.9 }, { size: 10, price: 44.9 }],
      },
      premium: {
        name: "Dulux Valentine Architecte matt paint",
        packs: [{ size: 0.5, price: 16.9 }, { size: 1, price: 27.9 }, { size: 2.5, price: 49.9 }, { size: 5, price: 69.9 }, { size: 10, price: 89.9 }],
      },
    },
  },
  ceilingPaint: {
    label: "Ceiling paint",
    unit: "L",
    products: {
      budget: {
        name: "Luxens refresh ceiling paint",
        packs: [{ size: 2.5, price: 24.9 }],
      },
      standard: {
        name: "Luxens matt ceiling paint",
        packs: [{ size: 2.5, price: 29.9 }, { size: 5, price: 39.9 }, { size: 10, price: 54.9 }],
      },
      premium: {
        name: "Dulux Valentine Performance ceiling paint",
        packs: [{ size: 2.5, price: 64.9 }, { size: 5, price: 94.9 }],
      },
    },
  },
  roller: {
    label: "Roller kit",
    unit: "pc",
    products: {
      budget: {
        name: "Dexter roller set, 180 mm",
        packs: [{ size: 1, price: 11.9 }],
      },
      standard: {
        name: "Dexter roller set with tray, 180 mm",
        packs: [{ size: 1, price: 15.49 }],
      },
      premium: {
        name: "17-piece kit with extension pole",
        packs: [{ size: 1, price: 31.03 }],
      },
    },
  },
  tape: {
    label: "Masking tape",
    unit: "m",
    products: {
      budget: {
        name: "Dexter masking tape, 38 mm",
        packs: [{ size: 50, price: 5.5 }],
      },
      standard: {
        name: "Dexter masking tape, 48 mm",
        packs: [{ size: 50, price: 6 }],
      },
      premium: {
        name: "Scotch Premium masking tape, 48 mm",
        packs: [{ size: 50, price: 12.9 }],
      },
    },
  },
  dustSheet: {
    label: "Dust sheet",
    unit: "m²",
    products: {
      budget: {
        name: "Plastic sheet, 4 × 5 m",
        packs: [{ size: 20, price: 2.5 }],
      },
      standard: {
        name: "Dexter thick sheet, 4 × 5 m",
        packs: [{ size: 20, price: 9.99 }],
      },
      premium: {
        name: "Dexter absorbent felt",
        packs: [{ size: 9, price: 15.9 }],
      },
    },
  },
  laminate: {
    label: "Laminate flooring",
    unit: "m²",
    products: {
      budget: {
        name: "Artens Napo laminate, 6 mm",
        packs: [{ size: 2.73, price: 15.02 }],
      },
      standard: {
        name: "Artens Irene laminate, 8 mm",
        packs: [{ size: 1.99, price: 32.84 }],
      },
      premium: {
        name: "Artens Malte oak laminate, 12 mm",
        packs: [{ size: 1.44, price: 35.91 }],
      },
    },
  },
  underlay: {
    label: "Underlay",
    unit: "m²",
    products: {
      budget: {
        name: "Axton Silence underlay, 2 mm",
        packs: [{ size: 15, price: 35.85 }],
      },
      standard: {
        name: "Axton wood fibre underlay, 3 mm",
        packs: [{ size: 9.32, price: 26.88 }],
      },
      premium: {
        name: "Axton Thermo underlay, 5 mm",
        packs: [{ size: 5.5, price: 20.85 }],
      },
    },
  },
  fittingKit: {
    label: "Fitting kit",
    unit: "pc",
    products: {
      budget: {
        name: "Dexter fitting kit",
        packs: [{ size: 1, price: 9.99 }],
      },
      standard: {
        name: "Wolfcraft fitting kit",
        packs: [{ size: 1, price: 12.9 }],
      },
      premium: {
        name: "Quick-Step fitting kit",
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
  pickup: { label: "Click & collect", detail: "Ready in 2 hours at your store", price: 0 },
  home: { label: "Home delivery", detail: "Delivered in 2 to 3 working days", price: 9.9 },
} as const;
