import { content } from "../content";
import { Section } from "../components/Section";
import { RevealOnScroll } from "../components/RevealOnScroll";
import styles from "./Stack.module.css";

export function Stack() {
  return (
    <Section id="stack" num="06" title="Tech stack">
      <div className={styles.grid}>
        {content.stack.map((group, i) => (
          <RevealOnScroll key={group.category} index={i}>
            {/* Flat cards — no focus-on-hover pop, by design. */}
            <div className={styles.card}>
              <h3 className={`mono ${styles.cat}`}>{group.category}</h3>
              <div className={styles.chips}>
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
