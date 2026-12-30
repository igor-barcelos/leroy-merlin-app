import { wallColors } from "../catalog.js";
import { Frame } from "../components/frame.js";
import { Picture } from "../components/picture.js";
import { amount, euros } from "../functions/format.js";
import { useToolInfo } from "../helpers.js";
import { texts } from "../texts.js";

export default function Products() {
  const { output } = useToolInfo<"search-products">();
  if (!output) {
    return (
      <Frame>
        <p className="loading">{texts.fr.preparing}</p>
      </Frame>
    );
  }
  const { query, lang, results } = output;
  const text = texts[lang];

  return (
    <Frame lang={lang}>
      <p className="found" data-llm={`${results.length} products shown for "${query}"`}>
        {text.found(results.length, query)}
      </p>
      <ul className="lines">
        {results.map(({ id, range, name, unit, packs }) => (
          <li key={name}>
            <Picture id={id} color={wallColors.white} />
            <div className="product">
              <strong>{name}</strong>
              <span>{text.range(text.ranges[range])}</span>
              <span>{packs.map((pack) => `${amount(pack.size, unit, lang)} ${euros(pack.price, lang)}`).join(" · ")}</span>
            </div>
            <span className="price">
              <small>{text.from}</small> {euros(Math.min(...packs.map((pack) => pack.price)), lang)}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
