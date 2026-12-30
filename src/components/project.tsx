import {
  Hammer,
  Layers,
  type LucideIcon,
  PaintBucket,
  PaintRoller,
  Rows3,
  ScrollText,
  Tag,
  Trash2,
} from "lucide-react";
import { useUser, useViewState } from "skybridge/web";
import { ranges, wallColors } from "../catalog.js";
import { euros } from "../functions/format.js";
import type { Choices, ItemId, Plan, ProjectProps, Range, WallColor } from "../types.js";
import { Checkout, Confirmation } from "./checkout.js";
import "./project.css";
import { Room } from "./room.js";
import { Wall } from "./wall.js";

const icons: Record<ItemId, LucideIcon> = {
  wallPaint: PaintBucket,
  ceilingPaint: PaintBucket,
  roller: PaintRoller,
  tape: Tag,
  dustSheet: ScrollText,
  laminate: Rows3,
  underlay: Layers,
  fittingKit: Hammer,
};

export function Project({ plan }: ProjectProps) {
  const { theme } = useUser();

  return (
    <main className="app" data-theme={theme}>
      <header className="brand">
        <strong>LEROY MERLIN</strong>
        <span>Project planner</span>
      </header>
      {plan ? <PlanView plan={plan} /> : <p className="loading">Preparing your list…</p>}
    </main>
  );
}

function PlanView({ plan }: { plan: Plan }) {
  // Shared with the model, so it knows what the user picked.
  // Defaults are applied here because data-llm can fill this state before the user does.
  const [saved, setSaved] = useViewState<Partial<Choices>>({});
  const choices: Choices = { color: plan.color, ranges: {}, removed: [],
    checkout: false,
    delivery: "pickup",
    ...saved,
  };
  const save = (change: Partial<Choices>) => setSaved({ ...choices, ...change });

  const lines = plan.lines
    .filter((line) => !choices.removed.includes(line.id))
    .map((line) => {
      const range = choices.ranges[line.id] ?? plan.range;
      return { ...line, range, product: line.options.find((option) => option.range === range)! };
    });
  const total = lines.reduce((sum, line) => sum + line.product.price, 0);
  const sharedRange = ranges.find((range) => lines.every((line) => line.range === range));

  const setAll = (range: Range) =>
    save({ ranges: Object.fromEntries(plan.lines.map((line) => [line.id, range])) });
  const setOne = (id: ItemId, range: Range) => save({ ranges: { ...choices.ranges, [id]: range } });
  const remove = (id: ItemId) => save({ removed: [...choices.removed, id] });

  const summary = lines.map(({ product }) => `${product.name} (${product.quantity})`).join(", ");

  if (choices.receipt) return <Confirmation receipt={choices.receipt} />;
  if (choices.checkout) {
    return (
      <Checkout
        lines={lines.map(({ product }) => product)}
        delivery={choices.delivery}
        onDelivery={(delivery) => save({ delivery })}
        onBack={() => save({ checkout: false })}
        onPaid={(receipt) => save({ receipt })}
      />
    );
  }

  return (
    <div data-llm={`${plan.title}. To buy: ${summary}. Total: ${euros(total)}`}>
      <section className="project">
        {plan.room ? (
          <Room
            room={plan.room}
            wallColor={wallColors[choices.color]}
            laminate={plan.project === "flooring"}
            label={plan.title}
          />
        ) : (
          <Wall color={wallColors[choices.color]} label={plan.title} />
        )}
        <div>
          <h1>{plan.title}</h1>
          {plan.lines.some((line) => line.id === "wallPaint") && (
            <fieldset className="colors">
              <legend>Wall colour: {choices.color}</legend>
              {(Object.keys(wallColors) as WallColor[]).map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={color}
                  aria-pressed={choices.color === color}
                  style={{ background: wallColors[color] }}
                  onClick={() => save({ color })}
                />
              ))}
            </fieldset>
          )}
          <details>
            <summary>How we calculated this</summary>
            <ul>
              {plan.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <fieldset className="ranges">
        <legend>Range for the whole list</legend>
        {ranges.map((range) => (
          <button
            key={range}
            type="button"
            aria-pressed={sharedRange === range}
            onClick={() => setAll(range)}
          >
            {range}
          </button>
        ))}
      </fieldset>

      <ul className="lines">
        {lines.map(({ id, label, need, options, range, product }) => {
          const Icon = icons[id];
          return (
            <li key={id}>
              <Icon className="icon" aria-hidden />
              <div className="product">
                <strong>{product.name}</strong>
                <span>
                  {product.quantity} · you need {need}
                </span>
                <select
                  aria-label={`${label} range`}
                  value={range}
                  onChange={(event) => setOne(id, event.target.value as Range)}
                >
                  {options.map((option) => (
                    <option key={option.range} value={option.range}>
                      {option.range}, {euros(option.price)}
                    </option>
                  ))}
                </select>
              </div>
              <span className="price">{euros(product.price)}</span>
              <button
                className="remove"
                type="button"
                aria-label={`Remove ${product.name}`}
                onClick={() => remove(id)}
              >
                <Trash2 size={18} aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>

      <footer>
        <div>
          <span>Total, {lines.length} products</span>
          <strong aria-live="polite">{euros(total)}</strong>
        </div>
        <button
          className="pay"
          type="button"
          disabled={lines.length === 0}
          onClick={() => save({ checkout: true })}
        >
          Checkout
        </button>
        <small>Sample catalogue: products and prices are illustrative.</small>
      </footer>
    </div>
  );
}
