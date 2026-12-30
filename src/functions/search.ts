import { catalog, ranges } from "../catalog.js";
import type { ItemId, Range, Result, Search } from "../types.js";

// "Peintures" and "peinture" give the same word.
const simplify = (text: string) => text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

/** Products whose name or type matches the most words of the query, in French or English. */
export function searchProducts({ query, range, lang }: Search): Result[] {
  const words = simplify(query)
    .split(/\s+/)
    .filter((word) => word.length > 2)
    .map((word) => word.replace(/[sx]$/, ""));
  const scored = (Object.keys(catalog) as ItemId[]).flatMap((id) =>
    ranges
      .filter((one: Range) => !range || one === range)
      .map((one) => {
        const { label, unit, products } = catalog[id];
        const { name, packs } = products[one];
        const text = simplify([label.fr, label.en, name.fr, name.en].join(" "));
        const score = words.filter((word) => text.includes(word)).length;
        return { score, result: { id, unit, range: one, name: name[lang], packs } };
      }),
  );
  const best = Math.max(...scored.map(({ score }) => score));
  return best ? scored.filter(({ score }) => score === best).map(({ result }) => result) : [];
}
