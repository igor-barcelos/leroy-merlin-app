import { catalog, ranges } from "../catalog.js";
import type { ItemId, Range, Result } from "../types.js";

/** Products whose name or type matches the most words of the query. */
export function searchProducts(query: string, range?: Range): Result[] {
  const words = query.toLowerCase().split(/\s+/).map((word) => word.replace(/s$/, "")).filter(Boolean);
  const scored = (Object.keys(catalog) as ItemId[]).flatMap((id) =>
    ranges
      .filter((one) => !range || one === range)
      .map((one) => {
        const { label, unit, products } = catalog[id];
        const text = `${label} ${products[one].name}`.toLowerCase();
        const score = words.filter((word) => text.includes(word)).length;
        return { score, result: { id, label, unit, range: one, ...products[one] } };
      }),
  );
  const best = Math.max(...scored.map(({ score }) => score));
  return best ? scored.filter(({ score }) => score === best).map(({ result }) => result) : [];
}
