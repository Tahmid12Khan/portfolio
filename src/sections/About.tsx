import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./About.module.css";

export function About() {
  const { paragraphs, facts } = content.about;
  return (
    <Section id="about" num="01" title="About" pad="76px 0 56px">
      <div className={styles.grid}>
        <RevealOnScroll index={0}>
          <GlassCard popScale={1.04} className={styles.bio}>
            {paragraphs.map((p, i) => (
              <Rich key={i} as="p" html={p} className={styles.para} />
            ))}
          </GlassCard>
        </RevealOnScroll>

        <RevealOnScroll index={1}>
          <GlassCard popScale={1.04} className={styles.facts}>
            <ul>
              {facts.map((f) => (
                <li key={f.label} className={styles.fact}>
                  <span className={`mono ${styles.factLabel}`}>{f.label}</span>
                  <span className={styles.factValue}>{f.value}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </RevealOnScroll>
      </div>
    </Section>
  );
}
