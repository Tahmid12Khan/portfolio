import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./Leadership.module.css";

export function Leadership() {
  return (
    <Section id="leadership" num="04" title="Leadership & influence">
      <div className={styles.grid}>
        {content.leadership.map((item, i) => (
          <RevealOnScroll key={item.title} index={i}>
            <GlassCard className={styles.card}>
              <span className={`mono ${styles.tile}`} aria-hidden="true">
                {item.glyph}
              </span>
              <h3 className={styles.title}>{item.title}</h3>
              <Rich as="p" className={styles.body} html={item.body} />
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
