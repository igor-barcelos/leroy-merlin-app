import type { WallProps } from "../types.js";

/** One wall, when only the area is known. Not to scale. */
export function Wall({ color, label }: WallProps) {
  return (
    <svg className="room" viewBox="0 0 4.4 3" role="img" aria-label={label}>
      <rect x={0.2} y={0.2} width={4} height={2.3} fill={color} stroke="#c9c5bc" strokeWidth={0.02} />
      <rect x={0.2} y={2.35} width={4} height={0.15} fill="#fff" stroke="#c9c5bc" strokeWidth={0.02} />
      <polygon points="0.2,2.5 4.2,2.5 4.4,2.9 0,2.9" fill="#d9d5cc" />
    </svg>
  );
}
