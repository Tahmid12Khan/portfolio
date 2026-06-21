import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";
import styles from "./RevealOnScroll.module.css";

interface RevealOnScrollProps {
  children: ReactNode;
  /** Stagger seed — entrance delay is (index % 5) * 50ms. */
  index?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Entrance wrapper: starts hidden + translated, reveals when it scrolls into
 * view. Kept on a wrapper element (not the card itself) so its transform never
 * fights the GlassCard pop transform. Reveals immediately under reduced motion.
 */
export function RevealOnScroll({ children, index = 0, className, style }: RevealOnScrollProps) {
  const motion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!motion);

  useEffect(() => {
    if (!motion) {
      setVisible(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [motion]);

  const mergedStyle: CSSProperties = {
    ...style,
    ...(motion ? { transitionDelay: `${(index % 5) * 50}ms` } : null),
  };

  const cls = [styles.reveal, visible && styles.visible, className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={cls} style={mergedStyle}>
      {children}
    </div>
  );
}
