import { describe, expect, it } from "vitest";
import { searchProducts } from "../src/functions/search.js";

describe("searchProducts", () => {
  it("keeps the products that match the most words", () => {
    const results = searchProducts("ceiling paints");
    expect(results.map(({ id }) => id)).toEqual(["ceilingPaint", "ceilingPaint", "ceilingPaint"]);
  });

  it("filters by range", () => {
    expect(searchProducts("laminate", "budget").map(({ name }) => name)).toEqual(["Artens Napo laminate, 6 mm"]);
  });

  it("returns nothing for a product outside the catalogue", () => {
    expect(searchProducts("primer")).toEqual([]);
  });
});
