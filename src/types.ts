import type { ReactNode } from "react";
import type { catalog, deliveries, ranges, wallColors } from "./catalog.js";
import type { app } from "./server.js";

export type AppType = typeof app;

// Catalogue
export type Range = (typeof ranges)[number];
export type WallColor = keyof typeof wallColors;
export type ItemId = keyof typeof catalog;
export type Pack = { size: number; price: number };
export type Product = { name: string; packs: Pack[] };
export type Item = {
  label: string;
  unit: "L" | "m²" | "m" | "pc";
  products: Record<Range, Product>;
};

// Search
export type Search = { query: string; range?: Range };
export type Result = Product & { id: ItemId; label: string; unit: Item["unit"]; range: Range };

// Plan
export type Room = {
  length: number;
  width: number;
  height: number;
  doors: number;
  windows: number;
};
export type Painting = Omit<Room, "length" | "width"> & {
  length?: number;
  width?: number;
  area?: number;
  surfaces: "walls" | "ceiling" | "walls and ceiling";
  color: WallColor;
  range: Range;
};
export type Flooring = { area: number; range: Range };
export type Option = { range: Range; name: string; quantity: string; price: number };
export type Line = { id: ItemId; label: string; need: string; options: Option[] };
export type Plan = {
  project: "painting" | "flooring";
  title: string;
  room?: Room; // unknown when only a wall area is given
  color: WallColor;
  range: Range;
  steps: string[];
  lines: Line[];
};

// Order
export type Delivery = keyof typeof deliveries;
export type OrderLine = { name: string; quantity: string; price: number };
export type Order = { lines: OrderLine[]; delivery: Delivery };
export type Receipt = { id: string; delivery: Delivery; total: number };

// View
export type Point = [x: number, y: number, z: number];
export type FrameProps = { children: ReactNode };
export type ProjectProps = { plan?: Plan };
export type RoomProps = { room: Room; wallColor: string; laminate: boolean; label: string };
export type PictureProps = { id: ItemId; color: string };
export type WallProps = { color: string; label: string };
export type Choices = {
  color: WallColor;
  ranges: Partial<Record<ItemId, Range>>;
  removed: ItemId[];
  checkout: boolean;
  delivery: Delivery;
  receipt?: Receipt;
};
export type CheckoutProps = Order & {
  onDelivery: (delivery: Delivery) => void;
  onBack: () => void;
  onPaid: (receipt: Receipt) => void;
};
export type ConfirmationProps = { receipt: Receipt };
