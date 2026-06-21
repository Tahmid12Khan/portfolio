import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./Education.module.css";

export function Education() {
  const { education, certifications, competitive } = content.education;
  return (
    <Section id="education" num="07" title="Education & achievements">
      <div className={styles.grid}>
        <RevealOnScroll index={0}>
          <GlassCard className={styles.card}>
            <h3 className={styles.title}>{education.title}</h3>
            <div className={styles.eduRow}>
              <strong>{education.degree}</strong>
              <span className={`mono ${styles.eduDate}`}>{education.dates}</span>
            </div>
            <Rich as="p" className={styles.detail} html={education.detail} />
          </GlassCard>
        </RevealOnScroll>

        <RevealOnScroll index={1}>
          <GlassCard className={styles.card}>
            <h3 className={styles.title}>{certifications.title}</h3>
            <ul className={styles.bullets}>
              {certifications.items.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </GlassCard>
        </RevealOnScroll>

        <RevealOnScroll index={2}>
          <GlassCard className={`${styles.card} ${styles.cp}`}>
            <h3 className={`${styles.title} ${styles.cpTitle}`}>{competitive.title}</h3>
            <ul className={styles.awards}>
              {competitive.items.map((it) => (
                <li key={it.text}>
                  <span className={`mono ${styles.rank}`}>{it.rank}</span>
                  <span>{it.text}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </RevealOnScroll>
      </div>
    </Section>
  );
}
