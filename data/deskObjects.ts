export type DeskMode = "chaos" | "clean";

export type DeskTransform = {
  x: number;
  y: number;
  w: number;
  h: number;
  rotate: number;
  scale?: number;
  z: number;
};

export type DeskObjectId =
  | "lamp"
  | "plant-trailing"
  | "sticky-note"
  | "framed-art"
  | "potted-plant"
  | "headphones"
  | "sketchbook"
  | "purple-book"
  | "crt-monitor"
  | "project-polaroid"
  | "stamps"
  | "camera"
  | "croissant"
  | "coffee"
  | "journal"
  | "paper-scrap";

export type InteractionId =
  | "monitor"
  | "sketchbook"
  | "lamp"
  | "headphones"
  | "architecture"
  | "journal"
  | "book"
  | "camera"
  | "none";

export type DeskObjectConfig = {
  id: DeskObjectId;
  label: string;
  kind:
    | "lamp"
    | "plant"
    | "sticky"
    | "frame"
    | "headphones"
    | "sketchbook"
    | "book"
    | "monitor"
    | "polaroid"
    | "stamps"
    | "camera"
    | "croissant"
    | "coffee"
    | "journal"
    | "scrap";
  chaos: DeskTransform;
  clean: DeskTransform;
  interaction: InteractionId;
  ariaLabel: string;
};

export const CANVAS = { width: 1672, height: 941 };

export const deskObjects: DeskObjectConfig[] = [
  {
    id: "lamp",
    label: "Desk lamp",
    kind: "lamp",
    interaction: "lamp",
    ariaLabel: "Toggle warm lamp glow",
    chaos: { x: 300, y: 0, w: 190, h: 160, rotate: -4, z: 12 },
    clean: { x: 220, y: 10, w: 180, h: 150, rotate: 0, z: 12 },
  },
  {
    id: "plant-trailing",
    label: "Trailing plant",
    kind: "plant",
    interaction: "none",
    ariaLabel: "Decorative trailing plant",
    chaos: { x: 205, y: 0, w: 135, h: 225, rotate: -6, z: 8 },
    clean: { x: 210, y: 8, w: 125, h: 210, rotate: 0, z: 8 },
  },
  {
    id: "sticky-note",
    label: "Sticky note",
    kind: "sticky",
    interaction: "none",
    ariaLabel: "Decorative sticky note",
    chaos: { x: 468, y: 103, w: 151, h: 139, rotate: -8, z: 20 },
    clean: { x: 420, y: 120, w: 145, h: 132, rotate: -2, z: 20 },
  },
  {
    id: "framed-art",
    label: "Framed artwork placeholder",
    kind: "frame",
    interaction: "none",
    ariaLabel: "Framed artwork placeholder",
    chaos: { x: 195, y: 192, w: 218, h: 278, rotate: -7, z: 10 },
    clean: { x: 215, y: 205, w: 205, h: 262, rotate: -2, z: 10 },
  },
  {
    id: "potted-plant",
    label: "Potted plant",
    kind: "plant",
    interaction: "none",
    ariaLabel: "Decorative potted plant",
    chaos: { x: 320, y: 316, w: 169, h: 220, rotate: 2, z: 18 },
    clean: { x: 350, y: 350, w: 160, h: 210, rotate: 0, z: 18 },
  },
  {
    id: "headphones",
    label: "Lavender headphones",
    kind: "headphones",
    interaction: "headphones",
    ariaLabel: "Open creative interests",
    chaos: { x: 190, y: 490, w: 217, h: 247, rotate: -10, z: 24 },
    clean: { x: 225, y: 545, w: 205, h: 235, rotate: -3, z: 24 },
  },
  {
    id: "sketchbook",
    label: "Sketchbook",
    kind: "sketchbook",
    interaction: "sketchbook",
    ariaLabel: "Open artwork gallery placeholder",
    chaos: { x: 327, y: 586, w: 282, h: 202, rotate: 8, z: 26 },
    clean: { x: 430, y: 640, w: 270, h: 192, rotate: 0, z: 26 },
  },
  {
    id: "purple-book",
    label: "Purple book",
    kind: "book",
    interaction: "book",
    ariaLabel: "Open learning and technologies",
    chaos: { x: 1141, y: 65, w: 185, h: 195, rotate: 7, z: 16 },
    clean: { x: 1185, y: 85, w: 175, h: 185, rotate: 0, z: 16 },
  },
  {
    id: "crt-monitor",
    label: "Vintage monitor",
    kind: "monitor",
    interaction: "monitor",
    ariaLabel: "Open developer desktop",
    chaos: { x: 1390, y: 87, w: 282, h: 291, rotate: 3, z: 14 },
    clean: { x: 1360, y: 95, w: 270, h: 278, rotate: 0, z: 14 },
  },
  {
    id: "project-polaroid",
    label: "TS Architecture project print",
    kind: "polaroid",
    interaction: "architecture",
    ariaLabel: "Open TS Architecture project details",
    chaos: { x: 1110, y: 302, w: 280, h: 245, rotate: -6, z: 22 },
    clean: { x: 1140, y: 330, w: 265, h: 232, rotate: 0, z: 22 },
  },
  {
    id: "stamps",
    label: "Decorative stamps",
    kind: "stamps",
    interaction: "none",
    ariaLabel: "Decorative stamps",
    chaos: { x: 1408, y: 359, w: 153, h: 111, rotate: 10, z: 15 },
    clean: { x: 1435, y: 395, w: 145, h: 105, rotate: 2, z: 15 },
  },
  {
    id: "camera",
    label: "Instant camera",
    kind: "camera",
    interaction: "camera",
    ariaLabel: "Trigger camera flash effect",
    chaos: { x: 1427, y: 475, w: 211, h: 126, rotate: -8, z: 23 },
    clean: { x: 1420, y: 505, w: 200, h: 120, rotate: 0, z: 23 },
  },
  {
    id: "croissant",
    label: "Croissant",
    kind: "croissant",
    interaction: "none",
    ariaLabel: "Decorative croissant",
    chaos: { x: 1122, y: 589, w: 170, h: 107, rotate: -5, z: 21 },
    clean: { x: 1115, y: 640, w: 162, h: 102, rotate: 0, z: 21 },
  },
  {
    id: "coffee",
    label: "Coffee cup",
    kind: "coffee",
    interaction: "none",
    ariaLabel: "Decorative coffee cup",
    chaos: { x: 1280, y: 592, w: 157, h: 151, rotate: 6, z: 25 },
    clean: { x: 1260, y: 635, w: 150, h: 144, rotate: 0, z: 25 },
  },
  {
    id: "journal",
    label: "Leather journal",
    kind: "journal",
    interaction: "journal",
    ariaLabel: "Open about me journal",
    chaos: { x: 1434, y: 604, w: 205, h: 209, rotate: -5, z: 19 },
    clean: { x: 1435, y: 640, w: 195, h: 198, rotate: 0, z: 19 },
  },
  {
    id: "paper-scrap",
    label: "Paper scrap",
    kind: "scrap",
    interaction: "none",
    ariaLabel: "Decorative paper scrap",
    chaos: { x: 1168, y: 733, w: 86, h: 57, rotate: 16, z: 13 },
    clean: { x: 1185, y: 760, w: 82, h: 54, rotate: 0, z: 13 },
  },
];
