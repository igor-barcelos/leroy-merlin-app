import { ArrowLeft, CircleCheck, CreditCard } from "lucide-react";
import { deliveries } from "../catalog.js";
import { euros } from "../functions/format.js";
import { useCallTool } from "../helpers.js";
import { texts } from "../texts.js";
import type { CheckoutProps, ConfirmationProps, Delivery } from "../types.js";

/** Order summary, delivery choice and a simulated payment. */
export function Checkout({ lines, delivery, lang, onDelivery, onBack, onPaid }: CheckoutProps) {
  const text = texts[lang];
  const { callTool, isPending, isError } = useCallTool("place-order");
  const products = lines.reduce((sum, line) => sum + line.price, 0);
  const total = products + deliveries[delivery].price;

  const pay = () =>
    callTool({ lines, delivery }, { onSuccess: (data) => onPaid(data.structuredContent) });

  return (
    <section className="checkout" data-llm={`Checkout open, not paid yet. Total: ${euros(total, lang)}`}>
      <button className="back" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden />
        {text.back}
      </button>
      <h1>{text.checkout}</h1>

      <ul className="summary">
        {lines.map((line) => (
          <li key={line.name}>
            <span>
              {line.name}
              <small>{line.quantity}</small>
            </span>
            <span className="price">{euros(line.price, lang)}</span>
          </li>
        ))}
      </ul>

      <fieldset className="deliveries">
        <legend>{text.delivery}</legend>
        {(Object.keys(deliveries) as Delivery[]).map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="delivery"
              checked={delivery === option}
              onChange={() => onDelivery(option)}
            />
            <span>
              {text.deliveries[option].label}
              <small>{text.deliveries[option].detail}</small>
            </span>
            <span className="price">
              {deliveries[option].price ? euros(deliveries[option].price, lang) : text.free}
            </span>
          </label>
        ))}
      </fieldset>

      <p className="card">
        <CreditCard size={20} aria-hidden />
        <span>
          {text.card}
          <small>{text.noPayment}</small>
        </span>
      </p>

      {isError && (
        <p className="error" role="alert">
          {text.failed}
        </p>
      )}
      <button className="pay" type="button" disabled={isPending} onClick={pay}>
        {isPending ? text.paying : text.pay(euros(total, lang))}
      </button>
    </section>
  );
}

export function Confirmation({ receipt, lang }: ConfirmationProps) {
  const text = texts[lang];
  const { label, detail } = text.deliveries[receipt.delivery];
  return (
    <section
      className="confirmation"
      data-llm={`Simulated order ${receipt.id} confirmed. Total: ${euros(receipt.total, lang)}. ${label}`}
    >
      <CircleCheck size={44} aria-hidden />
      <h1>{text.confirmed}</h1>
      <p>
        {text.order} {receipt.id} · <strong>{euros(receipt.total, lang)}</strong>
      </p>
      <p>
        {label} · {detail}
      </p>
      <small>{text.notCharged}</small>
    </section>
  );
}
