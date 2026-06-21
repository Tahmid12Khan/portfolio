import { createElement, type ElementType } from "react";

/**
 * Renders author-trusted RichText (may contain <strong>, <span class="hl">…).
 * Content comes only from content.ts, never user input.
 */
export function Rich({
  html,
  as = "span",
  className,
}: {
  html: string;
  as?: ElementType;
  className?: string;
}) {
  return createElement(as, { className, dangerouslySetInnerHTML: { __html: html } });
}
