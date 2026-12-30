import { catalog, ranges } from "../catalog.js";
import { texts } from "../texts.js";
import type { Flooring, ItemId, Lang, Line, Pack, Painting, Plan } from "../types.js";
import { amount, decimal } from "./format.js";

// To be validated by a Leroy Merlin expert (see SOW.md).
const coats = 2;
const coverage = 10; // m² per litre
const doorArea = 1.6;
const windowArea = 1.4;
const waste = 0.1;

export const round = (value: number) => Math.round(value * 100) / 100;

/** Cheapest combination of packs that covers the need. */
export function cheapestPacks(need: number, packs: Pack[]) {
  // Best purchase for every amount up to the need, in steps of 0.01.
  const best = [{ counts: packs.map(() => 0), price: 0 }];
  const steps = Math.round(need * 100);

  for (let step = 1; step <= steps; step++) {
    const options = packs.map((pack, index) => {
      const rest = best[Math.max(0, step - Math.round(pack.size * 100))];
      return {
        counts: rest.counts.map((count, other) => (other === index ? count + 1 : count)),
        price: round(rest.price + pack.price),
      };
    });
    best.push(options.reduce((low, option) => (option.price < low.price ? option : low)));
  }
  return best[steps];
}

function toLine(id: ItemId, value: number, lang: Lang): Line {
  const { label, unit, products } = catalog[id];
  const need = round(value);
  return {
    id,
    label: label[lang],
    need: amount(need, unit, lang),
    options: ranges.map((range) => {
      const { name, packs } = products[range];
      const { counts, price } = cheapestPacks(need, packs);
      const quantity = counts
        .map((count, index) => (count > 0 ? `${count} × ${amount(packs[index].size, unit, lang)}` : ""))
        .filter(Boolean)
        .join(" + ");
      return { range, name: name[lang], quantity: unit === "pc" ? amount(need, unit, lang) : quantity, price };
    }),
  };
}

const litres = (area: number) => round((area * coats) / coverage);
const paintStep = (surface: "wall" | "ceiling", area: number, lang: Lang) =>
  texts[lang][`${surface}PaintStep`](decimal(area, lang), coats, coverage, decimal(litres(area), lang));

export function planPainting(input: Painting): Plan {
  const { length, width, area, surfaces, color, range, lang } = input;
  if (area) return planArea(area, input);
  if (!length || !width) {
    throw new Error("Size missing. Ask the user for the room length and width, or the area to paint.");
  }

  const { height, doors, windows } = input;
  const perimeter = 2 * (length + width);
  const floor = round(length * width);
  const walls = round(perimeter * height - doors * doorArea - windows * windowArea);

  const steps: string[] = [];
  const lines: Line[] = [];
  if (surfaces !== "ceiling") {
    steps.push(
      texts[lang].wallStep(decimal(perimeter, lang), decimal(height, lang), doors, windows, decimal(walls, lang)),
      paintStep("wall", walls, lang),
    );
    lines.push(toLine("wallPaint", litres(walls), lang));
  }
  if (surfaces !== "walls") {
    steps.push(paintStep("ceiling", floor, lang));
    lines.push(toLine("ceilingPaint", litres(floor), lang));
  }
  lines.push(toLine("roller", 1, lang), toLine("tape", perimeter, lang), toLine("dustSheet", floor, lang));

  return {
    project: "painting",
    lang,
    title: texts[lang].paintRoom(decimal(length, lang), decimal(width, lang)),
    room: { length, width, height, doors, windows },
    color,
    range,
    steps,
    lines,
  };
}

/** Painting plan when the user gives an area instead of the room dimensions. */
function planArea(area: number, { surfaces, height, color, range, lang }: Painting): Plan {
  const ceiling = surfaces === "ceiling";
  const side = round(Math.sqrt(area));
  return {
    project: "painting",
    lang,
    title: texts[lang][ceiling ? "paintCeiling" : "paintWall"](decimal(area, lang)),
    room: ceiling ? { length: side, width: side, height, doors: 1, windows: 1 } : undefined,
    color,
    range,
    steps: [paintStep(ceiling ? "ceiling" : "wall", area, lang)],
    lines: [
      toLine(ceiling ? "ceilingPaint" : "wallPaint", litres(area), lang),
      toLine("roller", 1, lang),
      // The shape is unknown: assume a square to tape around.
      toLine("tape", 4 * side, lang),
      // For a wall, protect a 1 m strip of floor along it.
      toLine("dustSheet", ceiling ? area : area / height, lang),
    ],
  };
}

export function planFlooring({ area, range, lang }: Flooring): Plan {
  const total = round(area * (1 + waste));
  const side = round(Math.sqrt(area));
  return {
    project: "flooring",
    lang,
    title: texts[lang].layLaminate(decimal(area, lang)),
    // Only the area is known, so the room is drawn as a square.
    room: { length: side, width: side, height: 2.5, doors: 1, windows: 1 },
    color: "white",
    range,
    steps: [texts[lang].laminateStep(decimal(area, lang), waste * 100, decimal(total, lang))],
    lines: [toLine("laminate", total, lang), toLine("underlay", area, lang), toLine("fittingKit", 1, lang)],
  };
}

/** Same plan as text, for the model. */
export function describePlan({ title, steps, lines, range }: Plan) {
  const items = lines.map(({ label, options }) => ({
    label,
    ...options.find((option) => option.range === range)!,
  }));
  const total = round(items.reduce((sum, item) => sum + item.price, 0));
  return [
    title,
    ...steps,
    ...items.map((item) => `- ${item.label}: ${item.name}, ${item.quantity}, €${item.price.toFixed(2)}`),
    `Total (${range} range): €${total.toFixed(2)}`,
  ].join("\n");
}
