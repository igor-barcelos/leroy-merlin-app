// Every text shown to the user, in French (default) and English.
const fr = {
  planner: "Assistant projet",
  demo: "Démo",
  preparing: "Préparation de votre liste…",
  units: { L: "L", "m²": "m²", m: "m", pc: "pièce" },
  ranges: { budget: "Éco", standard: "Standard", premium: "Premium" },
  colors: { white: "blanc", linen: "lin", sage: "sauge", terracotta: "terracotta", navy: "bleu marine" },

  // Plan
  paintRoom: (length: string, width: string) => `Peindre une pièce de ${length} × ${width} m`,
  paintWall: (area: string) => `Peindre ${area} m² de mur`,
  paintCeiling: (area: string) => `Peindre ${area} m² de plafond`,
  layLaminate: (area: string) => `Poser du stratifié dans une pièce de ${area} m²`,
  wallStep: (perimeter: string, height: string, doors: number, windows: number, walls: string) =>
    `Murs : ${perimeter} m × ${height} m, moins ${doors} porte(s) et ${windows} fenêtre(s) = ${walls} m²`,
  wallPaintStep: (area: string, coats: number, coverage: number, litres: string) =>
    `Peinture murs : ${area} m² × ${coats} couches ÷ ${coverage} m² par litre = ${litres} L`,
  ceilingPaintStep: (area: string, coats: number, coverage: number, litres: string) =>
    `Peinture plafond : ${area} m² × ${coats} couches ÷ ${coverage} m² par litre = ${litres} L`,
  laminateStep: (area: string, waste: number, total: string) =>
    `Stratifié : ${area} m² + ${waste} % de chutes = ${total} m²`,

  // List
  wallColor: "Couleur des murs :",
  calculation: "Détail du calcul",
  allRanges: "Gamme pour toute la liste",
  need: (amount: string) => `besoin : ${amount}`,
  rangeOf: (label: string) => `Gamme : ${label}`,
  remove: (name: string) => `Retirer ${name}`,
  total: (count: number) => `Total, ${count} produit${count > 1 ? "s" : ""}`,
  toCheckout: "Commander",
  sample: "Catalogue d'exemple : produits et prix indicatifs.",

  // Search
  found: (count: number, query: string) =>
    count ? `${count} produit${count > 1 ? "s" : ""} pour « ${query} »` : `Aucun produit pour « ${query} »`,
  range: (name: string) => `Gamme ${name}`,
  from: "dès",

  // Checkout
  back: "Retour à la liste",
  checkout: "Votre commande",
  delivery: "Livraison",
  deliveries: {
    pickup: { label: "Retrait en magasin", detail: "Prêt en 2 h dans votre magasin" },
    home: { label: "Livraison à domicile", detail: "Livré sous 2 à 3 jours ouvrés" },
  },
  free: "Gratuit",
  card: "Carte se terminant par 4242",
  noPayment: "Démo : aucun paiement réel",
  failed: "Le paiement n'a pas abouti. Veuillez réessayer.",
  paying: "Paiement…",
  pay: (total: string) => `Payer ${total}`,
  confirmed: "Commande confirmée",
  order: "Commande",
  notCharged: "Commande de démo : rien n'a été débité et aucune commande n'a été créée.",
};

const en: typeof fr = {
  planner: "Project planner",
  demo: "Demo",
  preparing: "Preparing your list…",
  units: { L: "L", "m²": "m²", m: "m", pc: "pc" },
  ranges: { budget: "Budget", standard: "Standard", premium: "Premium" },
  colors: { white: "white", linen: "linen", sage: "sage", terracotta: "terracotta", navy: "navy" },

  paintRoom: (length, width) => `Paint a ${length} × ${width} m room`,
  paintWall: (area) => `Paint ${area} m² of wall`,
  paintCeiling: (area) => `Paint ${area} m² of ceiling`,
  layLaminate: (area) => `Lay laminate in a ${area} m² room`,
  wallStep: (perimeter, height, doors, windows, walls) =>
    `Walls: ${perimeter} m × ${height} m, minus ${doors} door(s) and ${windows} window(s) = ${walls} m²`,
  wallPaintStep: (area, coats, coverage, litres) =>
    `Wall paint: ${area} m² × ${coats} coats ÷ ${coverage} m² per litre = ${litres} L`,
  ceilingPaintStep: (area, coats, coverage, litres) =>
    `Ceiling paint: ${area} m² × ${coats} coats ÷ ${coverage} m² per litre = ${litres} L`,
  laminateStep: (area, waste, total) => `Laminate: ${area} m² + ${waste}% for cuts = ${total} m²`,

  wallColor: "Wall colour:",
  calculation: "How we calculated this",
  allRanges: "Range for the whole list",
  need: (amount) => `you need ${amount}`,
  rangeOf: (label) => `${label} range`,
  remove: (name) => `Remove ${name}`,
  total: (count) => `Total, ${count} product${count === 1 ? "" : "s"}`,
  toCheckout: "Checkout",
  sample: "Sample catalogue: products and prices are illustrative.",

  found: (count, query) =>
    count ? `${count} product${count === 1 ? "" : "s"} for “${query}”` : `No product found for “${query}”`,
  range: (name) => `${name} range`,
  from: "from",

  back: "Back to the list",
  checkout: "Checkout",
  delivery: "Delivery",
  deliveries: {
    pickup: { label: "Click & collect", detail: "Ready in 2 hours at your store" },
    home: { label: "Home delivery", detail: "Delivered in 2 to 3 working days" },
  },
  free: "Free",
  card: "Card ending 4242",
  noPayment: "Demo: no real payment is made",
  failed: "The payment did not go through. Please try again.",
  paying: "Paying…",
  pay: (total) => `Pay ${total}`,
  confirmed: "Order confirmed",
  order: "Order",
  notCharged: "Demo order: nothing was charged and no order was created.",
};

export const texts = { fr, en };
