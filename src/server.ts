import { Skybridge } from "skybridge/server";
import { z } from "zod";
import { ranges, wallColors } from "./catalog.js";
import { describePlan, planFlooring, planPainting } from "./planner.js";
import type { Plan, WallColor } from "./types.js";

const range = z
  .enum(ranges)
  .default("standard")
  .describe("Product range. Use budget or premium only if the user asks for cheaper or better products.");

const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

const reply = (plan: Plan) => ({
  structuredContent: plan,
  content: [{ type: "text" as const, text: describePlan(plan) }],
});

export const app = new Skybridge({
  name: "leroy-merlin-app",
  version: "0.1.0",
  instructions: `Turns a home project into a Leroy Merlin shopping list with quantities and prices.
Only two projects are covered: painting a room and laying laminate flooring. For anything else, especially electrical, gas or structural work, say it is not covered and do not call a tool.
If the room dimensions are missing, ask for them. Never guess them.
The view already shows the products, quantities and total: do not repeat the list, add one short piece of advice instead.`,
  handler: (server) =>
    server
      .registerTool(
        {
          name: "plan-painting",
          description:
            "Shopping list to paint a room: paint, tools, quantities and total price. Needs the room length and width: ask the user if they are unknown.",
          inputSchema: {
            length: z.number().positive().max(30).describe("Room length in metres, given by the user"),
            width: z.number().positive().max(30).describe("Room width in metres, given by the user"),
            height: z.number().min(2).max(6).default(2.5).describe("Ceiling height in metres"),
            doors: z.number().int().min(0).max(5).default(1),
            windows: z.number().int().min(0).max(5).default(1),
            surfaces: z.enum(["walls", "ceiling", "walls and ceiling"]).default("walls and ceiling"),
            color: z
              .enum(Object.keys(wallColors) as [WallColor, ...WallColor[]])
              .default("white")
              .describe("Wall colour closest to what the user asked for"),
            range,
          },
          annotations: { title: "Plan a painting project", ...annotations },
          view: { component: "painting", description: "Painting project with products and total" },
        },
        async (input) => reply(planPainting(input)),
      )
      .registerTool(
        {
          name: "plan-flooring",
          description:
            "Shopping list to lay laminate flooring: planks, underlay, tools, quantities and total price. Needs the floor area: ask the user if it is unknown.",
          inputSchema: {
            area: z.number().positive().max(300).describe("Floor area in m², given by the user"),
            range,
          },
          annotations: { title: "Plan a laminate flooring project", ...annotations },
          view: { component: "flooring", description: "Flooring project with products and total" },
        },
        async (input) => reply(planFlooring(input)),
      ),
});
