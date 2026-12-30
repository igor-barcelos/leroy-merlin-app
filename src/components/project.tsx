import { Trash2 } from "lucide-react";
import { useViewState } from "skybridge/web";
import { ranges, wallColors } from "../catalog.js";
import { euros } from "../functions/format.js";
import { texts } from "../texts.js";
import type { Choices, ItemId, Plan, ProjectProps, Range, WallColor } from "../types.js";
import { Checkout, Confirmation } from "./checkout.js";
import { Frame } from "./frame.js";
import { Picture } from "./picture.js";
import { Room } from "./room.js";
import { Wall } from "./wall.js";

export function Project({ plan }: ProjectProps) {
  return (
    <Frame lang={plan?.lang}>
      {plan ? <PlanView plan={plan} /> : <p className="loading">{texts.fr.preparing}</p>}
    </Frame>
  );
}

function PlanView({ plan }: { plan: Plan }) {
  const { lang } = plan;
  const text = texts[lang];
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

  if (choices.receipt) return <Confirmation receipt={choices.receipt} lang={lang} />;
  if (choices.checkout) {
    return (
      <Checkout
        lines={lines.map(({ product }) => product)}
        delivery={choices.delivery}
        lang={lang}
        onDelivery={(delivery) => save({ delivery })}
        onBack={() => save({ checkout: false })}
        onPaid={(receipt) => save({ receipt })}
      />
    );
  }

  return (
    <div data-llm={`${plan.title}. To buy: ${summary}. Total: ${euros(total, lang)}`}>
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
              <legend>{text.wallColor} {text.colors[choices.color]}</legend>
              {(Object.keys(wallColors) as WallColor[]).map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={text.colors[color]}
                  aria-pressed={choices.color === color}
                  style={{ background: wallColors[color] }}
                  onClick={() => save({ color })}
                />
              ))}
            </fieldset>
          )}
          <details>
            <summary>{text.calculation}</summary>
            <ul>
              {plan.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </details>
        </div>
      </section>

      <fieldset className="ranges">
        <legend>{text.allRanges}</legend>
        {ranges.map((range) => (
          <button
            key={range}
            type="button"
            aria-pressed={sharedRange === range}
            onClick={() => setAll(range)}
          >
            {text.ranges[range]}
          </button>
        ))}
      </fieldset>

      <ul className="lines">
        {lines.map(({ id, label, need, options, range, product }) => (
          <li key={id}>
            <Picture id={id} color={wallColors[choices.color]} />
            <div className="product">
              <strong>{product.name}</strong>
              <span>
                {product.quantity} · {text.need(need)}
              </span>
              <select
                aria-label={text.rangeOf(label)}
                value={range}
                onChange={(event) => setOne(id, event.target.value as Range)}
              >
                {options.map((option) => (
                  <option key={option.range} value={option.range}>
                    {text.ranges[option.range]}, {euros(option.price, lang)}
                  </option>
                ))}
              </select>
            </div>
            <span className="price">{euros(product.price, lang)}</span>
            <button
              className="remove"
              type="button"
              aria-label={text.remove(product.name)}
              onClick={() => remove(id)}
            >
              <Trash2 size={18} aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <footer>
        <div>
          <span>{text.total(lines.length)}</span>
          <strong aria-live="polite">{euros(total, lang)}</strong>
        </div>
        <button
          className="pay"
          type="button"
          disabled={lines.length === 0}
          onClick={() => save({ checkout: true })}
        >
          {text.toCheckout}
        </button>
        <small>{text.sample}</small>
      </footer>
    </div>
  );
}
