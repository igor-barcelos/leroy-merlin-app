import { wallColors } from "../catalog.js";
import { Frame } from "../components/frame.js";
import { Picture } from "../components/picture.js";
import { euros } from "../functions/format.js";
import { useToolInfo } from "../helpers.js";

export default function Products() {
  const { output } = useToolInfo<"search-products">();
  if (!output) {
    return (
      <Frame>
        <p className="loading">Searching…</p>
      </Frame>
    );
  }
  const { query, results } = output;

  return (
    <Frame>
      <p className="found" data-llm={`${results.length} products shown for "${query}"`}>
        {results.length ? `${results.length} products for “${query}”` : `No product found for “${query}”`}
      </p>
      <ul className="lines">
        {results.map(({ id, range, name, unit, packs }) => (
          <li key={name}>
            <Picture id={id} color={wallColors.white} />
            <div className="product">
              <strong>{name}</strong>
              <span className="range">{range} range</span>
              <span>{packs.map((pack) => `${pack.size} ${unit} ${euros(pack.price)}`).join(" · ")}</span>
            </div>
            <span className="price">
              <small>from</small> {euros(Math.min(...packs.map((pack) => pack.price)))}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}
