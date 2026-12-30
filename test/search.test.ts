import { describe, expect, it } from "vitest";
import { searchProducts } from "../src/functions/search.js";

describe("searchProducts", () => {
  it("keeps the products that match the most words", () => {
    const results = searchProducts({ query: "ceiling paints", lang: "en" });
    expect(results.map(({ id }) => id)).toEqual(["ceilingPaint", "ceilingPaint", "ceilingPaint"]);
  });

  it("understands French, with or without accents", () => {
    const names = searchProducts({ query: "baches epaisses", lang: "fr" }).map(({ name }) => name);
    expect(names).toEqual(["Bâche épaisse Dexter, 4 × 5 m"]);
  });

  it("filters by range", () => {
    expect(searchProducts({ query: "laminate", range: "budget", lang: "en" }).map(({ name }) => name)).toEqual(["Artens Napo laminate, 6 mm"]);
  });

  it("returns nothing for a product outside the catalogue", () => {
    expect(searchProducts({ query: "primer", lang: "en" })).toEqual([]);
  });
});
