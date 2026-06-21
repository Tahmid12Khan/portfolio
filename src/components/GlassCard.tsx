import {
  createElement,
  useId,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import { useFocusGroup } from "./FocusContext";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { siteConfig } from "../config";
import styles from "./GlassCard.module.css";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /**
   * Focus scale = 1 + (popScale - 1) * tiltStrength. Default 1.05 (a gentle,
   * centred grow). Wide/full-width cards pass 1 to skip scaling entirely.
   */
  popScale?: number;
  /** Element to render (default div; work cards use "article"). */
  as?: ElementType;
  style?: CSSProperties;
}

/**
 * The single most reused primitive: the glass surface + the focus-on-hover pop.
 * Hovering sets .focused (springy pop in) and tells the FocusProvider, which
 * dims siblings. Driven by CSS classes + custom properties so the entrance
 * transition can never clobber the pop transition.
 */
export function GlassCard({
  children,
  className,
  popScale = 1.05,
  as = "div",
  style,
}: GlassCardProps) {
  const id = useId();
  const group = useFocusGroup();
  const motion = useReducedMotion();
  const tilt = siteConfig.tiltStrength;

  const isFocused = motion && group?.focusedKey === id;
  const isDimmed =
    motion && !!group && group.focusedKey !== null && group.focusedKey !== id;

  const focusScale = 1 + (popScale - 1) * tilt;
  const popStyle = {
    // No horizontal slide — the pop grows in place (centred) and lifts gently.
    "--pop-x": "0px",
    "--pop-y": `${-6 * tilt}px`,
    "--pop-scale": `${focusScale}`,
    ...style,
  } as CSSProperties;

  const handlers = motion
    ? {
        onMouseEnter: () => group?.focus(id),
        onMouseLeave: () => group?.clear(),
      }
    : {};

  const cls = [
    styles.card,
    isFocused && styles.focused,
    isDimmed && styles.dimmed,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return createElement(as, { className: cls, style: popStyle, ...handlers }, children);
}
