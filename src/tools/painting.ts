import { z } from "zod";
import { wallColors } from "../catalog.js";
import { planPainting } from "../functions/planner.js";
import type { Painting, WallColor } from "../types.js";
import { annotations, lang, range, reply } from "./shared.js";

export const paintingTool = {
  name: "plan-painting",
  description:
    "Shopping list to paint a room, a wall or a ceiling: paint, tools, quantities and total price. Needs either the room length and width, or the area to paint: ask the user if both are unknown.",
  inputSchema: {
    length: z.number().positive().max(30).optional().describe("Room length in metres, given by the user"),
    width: z.number().positive().max(30).optional().describe("Room width in metres, given by the user"),
    area: z
      .number()
      .positive()
      .max(500)
      .optional()
      .describe("Area to paint in m², only when the user gives it instead of the room dimensions"),
    height: z.number().min(2).max(6).default(2.5).describe("Ceiling height in metres"),
    doors: z.number().int().min(0).max(5).default(1),
    windows: z.number().int().min(0).max(5).default(1),
    surfaces: z.enum(["walls", "ceiling", "walls and ceiling"]).default("walls and ceiling"),
    color: z
      .enum(Object.keys(wallColors) as [WallColor, ...WallColor[]])
      .default("white")
      .describe("Wall colour closest to what the user asked for"),
    range,
    lang,
  },
  annotations: { title: "Plan a painting project", ...annotations },
  view: { component: "painting", description: "Painting project with products and total" },
} as const;

export const runPainting = async (input: Painting) => reply(planPainting(input));
