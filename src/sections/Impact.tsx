import type { CSSProperties } from "react";
import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./Impact.module.css";

export function Impact() {
  const { cards } = content.impact;
  return (
    <Section id="impact" num="02" title="Impact by the numbers">
      <div className={styles.grid}>
        {cards.map((c, i) => (
          <RevealOnScroll
            key={i}
            index={i}
            className={styles.cell}
            style={{ "--span": c.span } as CSSProperties}
          >
            <GlassCard className={styles.card} style={{ minHeight: c.minHeight }}>
              <span
                className={styles.glow}
                style={{ background: `radial-gradient(circle, ${c.glow}, transparent 70%)` }}
                aria-hidden="true"
              />
              <span
                className={`mono ${styles.value}`}
                style={{ color: c.color, fontSize: c.fontSize }}
              >
                {c.value}
                {c.unit && <span className={styles.unit}>{c.unit}</span>}
              </span>
              <Rich as="p" className={styles.desc} html={c.desc} />
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
