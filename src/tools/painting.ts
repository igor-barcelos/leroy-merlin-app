import { z } from "zod";
import { wallColors } from "../catalog.js";
import { planPainting } from "../functions/planner.js";
import type { Painting, WallColor } from "../types.js";
import { annotations, range, reply } from "./shared.js";

export const paintingTool = {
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
} as const;

export const runPainting = async (input: Painting) => reply(planPainting(input));
