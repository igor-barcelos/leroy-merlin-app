import { ArrowLeft, CircleCheck, CreditCard } from "lucide-react";
import { deliveries } from "../catalog.js";
import { euros } from "../functions/format.js";
import { useCallTool } from "../helpers.js";
import type { CheckoutProps, ConfirmationProps, Delivery } from "../types.js";

/** Order summary, delivery choice and a simulated payment. */
export function Checkout({ lines, delivery, onDelivery, onBack, onPaid }: CheckoutProps) {
  const { callTool, isPending, isError } = useCallTool("place-order");
  const products = lines.reduce((sum, line) => sum + line.price, 0);
  const total = products + deliveries[delivery].price;

  const pay = () =>
    callTool({ lines, delivery }, { onSuccess: (data) => onPaid(data.structuredContent) });

  return (
    <section className="checkout" data-llm={`Checkout open, not paid yet. Total: ${euros(total)}`}>
      <button className="back" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden />
        Back to the list
      </button>
      <h1>Checkout</h1>

      <ul className="summary">
        {lines.map((line) => (
          <li key={line.name}>
            <span>
              {line.name}
              <small>{line.quantity}</small>
            </span>
            <span className="price">{euros(line.price)}</span>
          </li>
        ))}
      </ul>

      <fieldset className="deliveries">
        <legend>Delivery</legend>
        {(Object.keys(deliveries) as Delivery[]).map((option) => (
          <label key={option}>
            <input
              type="radio"
              name="delivery"
              checked={delivery === option}
              onChange={() => onDelivery(option)}
            />
            <span>
              {deliveries[option].label}
              <small>{deliveries[option].detail}</small>
            </span>
            <span className="price">
              {deliveries[option].price ? euros(deliveries[option].price) : "Free"}
            </span>
          </label>
        ))}
      </fieldset>

      <p className="card">
        <CreditCard size={20} aria-hidden />
        <span>
          Test card ending 4242
          <small>Demo: no real payment is made</small>
        </span>
      </p>

      {isError && (
        <p className="error" role="alert">
          The payment did not go through. Please try again.
        </p>
      )}
      <button className="pay" type="button" disabled={isPending} onClick={pay}>
        {isPending ? "Paying…" : `Pay ${euros(total)}`}
      </button>
    </section>
  );
}

export function Confirmation({ receipt }: ConfirmationProps) {
  const { label, detail } = deliveries[receipt.delivery];
  return (
    <section
      className="confirmation"
      data-llm={`Simulated order ${receipt.id} confirmed. Total: ${euros(receipt.total)}. ${label}`}
    >
      <CircleCheck size={44} aria-hidden />
      <h1>Order confirmed</h1>
      <p>
        Order {receipt.id} · <strong>{euros(receipt.total)}</strong>
      </p>
      <p>
        {label}: {detail.toLowerCase()}
      </p>
      <small>Demo order: nothing was charged and no order was created.</small>
    </section>
  );
}
