import type { ReactNode } from "react";
import type { ItemId, PictureProps } from "../types.js";

const line = "#8a8d86";

const can = (color: string) => (
  <>
    <path d="M12 18 Q24 5 36 18" fill="none" stroke={line} strokeWidth={1.5} />
    <rect x={10} y={17} width={28} height={25} rx={2} fill="#eef0ea" stroke={line} />
    <rect x={10} y={24} width={28} height={12} fill={color} stroke={line} strokeWidth={0.5} />
    <ellipse cx={24} cy={17} rx={14} ry={3} fill="#d5d8d0" stroke={line} />
  </>
);

// Our own drawings: product photos need Leroy Merlin's approval.
const drawings: Record<ItemId, (color: string) => ReactNode> = {
  wallPaint: can,
  ceilingPaint: () => can("#f7f5f0"),
  roller: () => (
    <>
      <rect x={8} y={9} width={28} height={11} rx={5.5} fill="#78be20" />
      <path d="M36 14.5 H41 V26 H24 V31" fill="none" stroke={line} strokeWidth={2} />
      <rect x={21.5} y={30} width={5} height={12} rx={2} fill="#3a3a38" />
    </>
  ),
  tape: () => (
    <>
      <circle cx={24} cy={24} r={15} fill="#edd58a" stroke="#c9ac52" />
      <circle cx={24} cy={24} r={7} fill="var(--soft)" stroke="#c9ac52" />
    </>
  ),
  dustSheet: () => (
    <>
      <path d="M8 14 L34 10 L40 34 L14 38 Z" fill="#cfe3ee" stroke="#8fb1c4" />
      <path d="M21 12 L27 36 M10.5 24 L37 20" fill="none" stroke="#8fb1c4" strokeWidth={0.8} />
    </>
  ),
  laminate: () => (
    <>
      <path d="M6 30 L30 22 L42 27 L18 35 Z" fill="#b98950" />
      <path d="M6 23 L30 15 L42 20 L18 28 Z" fill="#c99a62" />
      <path d="M6 16 L30 8 L42 13 L18 21 Z" fill="#d9ad76" />
    </>
  ),
  underlay: () => (
    <>
      <rect x={10} y={14} width={26} height={20} fill="#b9c9a8" />
      <ellipse cx={10} cy={24} rx={5} ry={10} fill="#b9c9a8" />
      <ellipse cx={36} cy={24} rx={5} ry={10} fill="#9fb38b" />
      <ellipse cx={36} cy={24} rx={2} ry={4} fill="var(--soft)" />
    </>
  ),
  fittingKit: () => (
    <>
      <rect x={8} y={11} width={22} height={9} rx={2} fill="#78be20" />
      <path d="M10 30 H34 V24 H38 V34 H10 Z" fill={line} />
      <path d="M20 42 l4 -6 l4 6 Z M31 42 l4 -6 l4 6 Z" fill="#e0a13c" />
    </>
  ),
};

/** Drawing of a product type. Wall paint takes the chosen wall colour. */
export function Picture({ id, color }: PictureProps) {
  return (
    <svg className="picture" viewBox="0 0 48 48" aria-hidden>
      {drawings[id](color)}
    </svg>
  );
}
