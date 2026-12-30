import { z } from "zod";
import { deliveries } from "../catalog.js";
import { round } from "../functions/planner.js";
import type { Delivery, Order } from "../types.js";

// Simulated: no order is created and nothing is charged.
// Milestone 3 replaces this with the Leroy Merlin basket and payment page.
export const orderTool = {
  name: "place-order",
  description: "Places the order for the list shown in the view. Simulated in this proof of concept.",
  inputSchema: {
    lines: z
      .array(z.object({ name: z.string(), quantity: z.string(), price: z.number().nonnegative() }))
      .min(1),
    delivery: z.enum(Object.keys(deliveries) as [Delivery, ...Delivery[]]),
  },
  annotations: {
    title: "Place the order (simulated)",
    readOnlyHint: false,
    destructiveHint: false,
    openWorldHint: false,
  },
  // Only the view can call it: the user confirms with the Pay button.
  _meta: { ui: { visibility: ["app"] as ["app"] } },
} as const;

export const runOrder = async ({ lines, delivery }: Order) => {
  const products = lines.reduce((sum, line) => sum + line.price, 0);
  const receipt = {
    id: `LM-${Math.floor(100000 + Math.random() * 900000)}`,
    delivery,
    total: round(products + deliveries[delivery].price),
  };
  return {
    structuredContent: receipt,
    content: [{ type: "text" as const, text: `Simulated order ${receipt.id}, total €${receipt.total.toFixed(2)}` }],
  };
};
