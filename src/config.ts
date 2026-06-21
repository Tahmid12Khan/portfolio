/**
 * Tweakable parameters that were editor props in the design prototype.
 * Change `accent` to recolour links/CTAs/eyebrows AND the WebGL crystal in one
 * place; `tiltStrength` scales the focus-on-hover pop.
 */

export type AccentName = "Cyan" | "Green" | "Violet";

export interface AccentDef {
  /** CSS colour written to --ac. */
  css: string;
  /** Accent at 0.14 alpha, written to --ac-soft (glow fills). */
  soft: string;
  /** Hex for Three.js materials (core lines + dust). */
  three: number;
}

export const ACCENTS: Record<AccentName, AccentDef> = {
  Cyan: { css: "#00A9DC", soft: "rgba(0,169,220,0.14)", three: 0x00a9dc },
  Green: { css: "#57A11F", soft: "rgba(87,161,31,0.14)", three: 0x57a11f },
  Violet: { css: "#8b6df0", soft: "rgba(139,109,240,0.14)", three: 0x8b6df0 },
};

export const siteConfig = {
  /** Default accent. Cyan = the signature look. */
  accent: "Cyan" as AccentName,
  /** Pop multiplier, 0–1.6 (1 = design default). */
  tiltStrength: 1,
};

export const accent: AccentDef = ACCENTS[siteConfig.accent];
