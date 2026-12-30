import { describe, expect, it } from "vitest";
import { runOrder } from "../src/tools/order.js";
import { cheapestPacks, describePlan, planFlooring, planPainting } from "../src/functions/planner.js";

const bedroom = {
  length: 4,
  width: 3,
  height: 2.5,
  doors: 1,
  windows: 1,
  surfaces: "walls and ceiling",
  color: "white",
  range: "standard",
  lang: "en",
} as const;

const needs = (plan: ReturnType<typeof planPainting>) =>
  Object.fromEntries(plan.lines.map((line) => [line.id, line.need]));

describe("cheapestPacks", () => {
  it("mixes pack sizes when it is cheaper", () => {
    const packs = [{ size: 2.5, price: 30 }, { size: 5, price: 50 }];
    expect(cheapestPacks(6.4, packs)).toEqual({ counts: [1, 1], price: 80 });
  });
  it("buys a bigger pack when it costs less", () => {
    const packs = [{ size: 2.5, price: 20 }, { size: 10, price: 45 }];
    expect(cheapestPacks(6.4, packs)).toEqual({ counts: [0, 1], price: 45 });
  });
});

describe("painting (SoW scenario 1)", () => {
  it("needs 6.4 L for the walls and 2.4 L for the ceiling", () => {
    expect(needs(planPainting(bedroom))).toMatchObject({ wallPaint: "6.4 L", ceilingPaint: "2.4 L" });
  });
  it("leaves out ceiling paint when only the walls are painted", () => {
    expect(needs(planPainting({ ...bedroom, surfaces: "walls" }))).not.toHaveProperty("ceilingPaint");
  });
});

describe("painting from an area", () => {
  const wall = { ...bedroom, length: undefined, width: undefined, area: 4 };

  it("needs 0.8 L for a 4 m² wall, and no ceiling paint", () => {
    const [paint, ...others] = planPainting(wall).lines;
    expect(paint).toMatchObject({ id: "wallPaint", need: "0.8 L" });
    expect(paint.options[1].quantity).toBe("1 × 1 L");
    expect(others.map((line) => line.id)).not.toContain("ceilingPaint");
  });
  it("uses ceiling paint when the area is a ceiling", () => {
    expect(planPainting({ ...wall, surfaces: "ceiling" }).lines[0].id).toBe("ceilingPaint");
  });
  it("asks for the size when it is missing (SoW scenario 3)", () => {
    expect(() => planPainting({ ...wall, area: undefined })).toThrow("Ask the user");
  });
  it("stays fast for the biggest room", () => {
    const start = performance.now();
    planPainting({ ...bedroom, length: 30, width: 30, height: 6 });
    expect(performance.now() - start).toBeLessThan(1000);
  });
});

describe("flooring (SoW scenario 2)", () => {
  it("adds 10% for cuts and rounds up to full packs", () => {
    const [laminate] = planFlooring({ area: 20, range: "standard", lang: "en" }).lines;
    expect(laminate.need).toBe("22 m²");
    expect(laminate.options[1].quantity).toBe("12 × 1.99 m²");
  });
});

it("adds the delivery fee to a simulated order", async () => {
  const lines = [{ name: "Paint", quantity: "1 × 1 L", price: 14.9 }];
  const { structuredContent } = await runOrder({ lines, delivery: "home" });
  expect(structuredContent.total).toBe(24.8);
  expect(structuredContent.id).toMatch(/^LM-\d{6}$/);
});

it("gives the model a total for the chosen range", () => {
  const total = (range: "budget" | "premium") =>
    Number(describePlan(planPainting({ ...bedroom, range })).split("€").at(-1));
  expect(total("budget")).toBeLessThan(total("premium"));
});

it("writes the plan in French", () => {
  const plan = planPainting({ ...bedroom, lang: "fr" });
  expect(plan.title).toBe("Peindre une pièce de 4 × 3 m");
  expect(plan.lines[0]).toMatchObject({ label: "Peinture murs", need: "6,4 L" });
});
