export const euros = (price: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" }).format(price);
