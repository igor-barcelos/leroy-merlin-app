import { texts } from "../texts.js";
import type { Item, Lang } from "../types.js";

const locales = { fr: "fr-FR", en: "en-IE" };

export const euros = (price: number, lang: Lang) =>
  new Intl.NumberFormat(locales[lang], { style: "currency", currency: "EUR" }).format(price);

export const decimal = (value: number, lang: Lang) => new Intl.NumberFormat(locales[lang]).format(value);

export const amount = (value: number, unit: Item["unit"], lang: Lang) =>
  `${decimal(value, lang)} ${texts[lang].units[unit]}`;
