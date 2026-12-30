import { catalog, ranges } from "../catalog.js";
import type { Flooring, ItemId, Line, Pack, Painting, Plan } from "../types.js";

// To be validated by a Leroy Merlin expert (see SOW.md).
const coats = 2;
const coverage = 10; // m² per litre
const doorArea = 1.6;
const windowArea = 1.4;
const waste = 0.1;

const round = (value: number) => Math.round(value * 100) / 100;

/** Cheapest combination of packs that covers the need. */
export function cheapestPacks(need: number, [pack, ...others]: Pack[]) {
  const max = Math.ceil(need / pack.size);
  let best = { counts: [max], price: round(max * pack.price) };
  if (others.length === 0) return best;

  for (let count = 0; count <= max; count++) {
    const rest = cheapestPacks(Math.max(0, round(need - count * pack.size)), others);
    const price = round(count * pack.price + rest.price);
    if (price < best.price) best = { counts: [count, ...rest.counts], price };
  }
  return best;
}

function toLine(id: ItemId, amount: number): Line {
  const { label, unit, products } = catalog[id];
  const need = round(amount);
  return {
    id,
    label,
    need: `${need} ${unit}`,
    options: ranges.map((range) => {
      const { name, packs } = products[range];
      const { counts, price } = cheapestPacks(need, packs);
      const quantity = counts
        .map((count, index) => (count > 0 ? `${count} × ${packs[index].size} ${unit}` : ""))
        .filter(Boolean)
        .join(" + ");
      return { range, name, quantity: unit === "pc" ? `${need} pc` : quantity, price };
    }),
  };
}

export function planPainting({ surfaces, color, range, ...room }: Painting): Plan {
  const { length, width, height, doors, windows } = room;
  const perimeter = 2 * (length + width);
  const floor = round(length * width);
  const walls = round(perimeter * height - doors * doorArea - windows * windowArea);
  const litres = (area: number) => round((area * coats) / coverage);

  const steps: string[] = [];
  const lines: Line[] = [];
  if (surfaces !== "ceiling") {
    steps.push(
      `Walls: ${round(perimeter)} m × ${height} m, minus ${doors} door(s) and ${windows} window(s) = ${walls} m²`,
      `Wall paint: ${walls} m² × ${coats} coats ÷ ${coverage} m² per litre = ${litres(walls)} L`,
    );
    lines.push(toLine("wallPaint", litres(walls)));
  }
  if (surfaces !== "walls") {
    steps.push(
      `Ceiling paint: ${floor} m² × ${coats} coats ÷ ${coverage} m² per litre = ${litres(floor)} L`,
    );
    lines.push(toLine("ceilingPaint", litres(floor)));
  }
  lines.push(toLine("roller", 1), toLine("tape", perimeter), toLine("dustSheet", floor));

  return {
    project: "painting",
    title: `Paint a ${length} × ${width} m room`,
    room,
    color,
    range,
    steps,
    lines,
  };
}

export function planFlooring({ area, range }: Flooring): Plan {
  const total = round(area * (1 + waste));
  const side = round(Math.sqrt(area));
  return {
    project: "flooring",
    title: `Lay laminate in a ${area} m² room`,
    // Only the area is known, so the room is drawn as a square.
    room: { length: side, width: side, height: 2.5, doors: 1, windows: 1 },
    color: "white",
    range,
    steps: [`Laminate: ${area} m² + ${waste * 100}% for cuts = ${total} m²`],
    lines: [toLine("laminate", total), toLine("underlay", area), toLine("fittingKit", 1)],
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
