import { z } from "zod";
import { planFlooring } from "../functions/planner.js";
import type { Flooring } from "../types.js";
import { annotations, lang, range, reply } from "./shared.js";

export const flooringTool = {
  name: "plan-flooring",
  description:
    "Shopping list to lay laminate flooring: planks, underlay, tools, quantities and total price. Needs the floor area: ask the user if it is unknown.",
  inputSchema: {
    area: z.number().positive().max(300).describe("Floor area in m², given by the user"),
    range,
    lang,
  },
  annotations: { title: "Plan a laminate flooring project", ...annotations },
  view: { component: "flooring", description: "Flooring project with products and total" },
} as const;

export const runFlooring = async (input: Flooring) => reply(planFlooring(input));
