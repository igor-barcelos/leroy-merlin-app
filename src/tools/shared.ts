import { z } from "zod";
import { ranges } from "../catalog.js";
import { describePlan } from "../functions/planner.js";
import { texts } from "../texts.js";
import type { Lang, Plan } from "../types.js";

export const range = z
  .enum(ranges)
  .default("standard")
  .describe("Product range. Use budget or premium only if the user asks for cheaper or better products.");

export const lang = z
  .enum(Object.keys(texts) as [Lang, ...Lang[]])
  .default("fr")
  .describe("Language the user writes in: fr for French, en for any other language");

export const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };

/** The plan as data for the view, and as text for the model. */
export const reply = (plan: Plan) => ({
  structuredContent: plan,
  content: [{ type: "text" as const, text: describePlan(plan) }],
});
