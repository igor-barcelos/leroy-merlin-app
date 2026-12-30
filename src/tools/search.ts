import { z } from "zod";
import { ranges } from "../catalog.js";
import { euros } from "../functions/format.js";
import { searchProducts } from "../functions/search.js";
import type { Search } from "../types.js";
import { annotations } from "./shared.js";

export const searchTool = {
  name: "search-products",
  description:
    "Searches the Leroy Merlin catalogue and shows the matching products with pack sizes and prices. Use it for a question about a product, not to plan a whole project.",
  inputSchema: {
    query: z.string().describe("Keywords in English, for example: ceiling paint, underlay, masking tape"),
    range: z.enum(ranges).optional().describe("Only when the user asks for the cheapest (budget) or the best (premium)"),
  },
  annotations: { title: "Search products", ...annotations },
  view: { component: "products", description: "Matching products with pack sizes and prices" },
} as const;

export const runSearch = async ({ query, range }: Search) => {
  const results = searchProducts(query, range);
  const text = results
    .map(({ name, unit, packs }) => `- ${name}: ${packs.map((pack) => `${pack.size} ${unit} ${euros(pack.price)}`).join(", ")}`)
    .join("\n");
  return {
    structuredContent: { query, results },
    content: [{ type: "text" as const, text: text || `No product found for "${query}" in the sample catalogue.` }],
  };
};
