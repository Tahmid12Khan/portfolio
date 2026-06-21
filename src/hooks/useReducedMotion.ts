import { useEffect, useState } from "react";

/**
 * Master motion switch wired to prefers-reduced-motion. Returns `true` when the
 * user has NOT requested reduced motion (i.e. animation is allowed) — mirrors
 * the prototype's `motion` flag so call sites read naturally as `if (motion)`.
 */
export function useReducedMotion(): boolean {
  const query = "(prefers-reduced-motion: no-preference)";
  const [motion, setMotion] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return true;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = () => setMotion(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return motion;
}
