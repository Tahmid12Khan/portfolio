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
   * data-pop-scale equivalent. focusScale = 1 + (popScale - 1) * tiltStrength.
   * Default 1.18; the About cards use 1.10 for a gentler pop.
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
  popScale = 1.18,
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
    "--pop-x": `${-18 * tilt}px`,
    "--pop-y": `${-22 * tilt}px`,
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
