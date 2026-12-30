import type { Point, RoomProps } from "../types.js";

// Isometric projection: x goes right, y goes left, z goes up.
const project = ([x, y, z]: Point) => [(x - y) * 0.87, (x + y) * 0.5 - z] as const;
const points = (...corners: Point[]) => corners.map((corner) => project(corner).join(",")).join(" ");

/** The room, drawn to scale from its dimensions. */
export function Room({ room, wallColor, laminate, label }: RoomProps) {
  const { length, width, height, doors, windows } = room;
  const pad = 0.3;
  const left = -width * 0.87 - pad;
  const boxWidth = (length + width) * 0.87 + 2 * pad;
  const boxHeight = (length + width) * 0.5 + height + 2 * pad;
  const planks = Array.from({ length: Math.floor(width / 0.4) }, (_, index) => (index + 1) * 0.4);

  return (
    <svg
      className="room"
      viewBox={`${left} ${-height - pad} ${boxWidth} ${boxHeight}`}
      role="img"
      aria-label={label}
    >
      <polygon
        points={points([0, 0, 0], [length, 0, 0], [length, 0, height], [0, 0, height])}
        fill={wallColor}
        stroke="#c9c5bc"
        strokeWidth={0.02}
      />
      <polygon points={points([0, 0, 0], [0, width, 0], [0, width, height], [0, 0, height])} fill={wallColor} />
      {/* Shade one wall to give depth */}
      <polygon points={points([0, 0, 0], [0, width, 0], [0, width, height], [0, 0, height])} fill="#000" opacity={0.12} />
      <polygon
        points={points([0, 0, 0], [length, 0, 0], [length, width, 0], [0, width, 0])}
        fill={laminate ? "#c99a62" : "#d9d5cc"}
      />
      {laminate &&
        planks.map((y) => (
          <polyline
            key={y}
            points={points([0, y, 0], [length, y, 0])}
            stroke="#a87a45"
            strokeWidth={0.02}
          />
        ))}
      {windows > 0 && (
        <polygon
          points={points([length * 0.35, 0, 1], [length * 0.7, 0, 1], [length * 0.7, 0, 2], [length * 0.35, 0, 2])}
          fill="#cfe6f2"
          stroke="#fff"
          strokeWidth={0.07}
        />
      )}
      {doors > 0 && (
        <polygon
          points={points([0, width * 0.4, 0], [0, width * 0.4 + 0.8, 0], [0, width * 0.4 + 0.8, 2], [0, width * 0.4, 2])}
          fill="#fff"
          stroke="#c9c5bc"
          strokeWidth={0.03}
        />
      )}
    </svg>
  );
}
