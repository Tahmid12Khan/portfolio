import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./Experience.module.css";

export function Experience() {
  const { intro, roles } = content.experience;
  return (
    <Section id="experience" num="03" title="Experience">
      <RevealOnScroll className={styles.intro}>
        <Rich as="h3" className={styles.company} html={intro.company} />
        <p className={`mono ${styles.introDates}`}>{intro.dates}</p>
        <p className={styles.introDesc}>{intro.description}</p>
      </RevealOnScroll>

      <div className={styles.timeline}>
        {roles.map((role, i) => (
          <RevealOnScroll key={role.title} index={i} className={styles.item}>
            <span className={styles.dot} aria-hidden="true" />
            <GlassCard popScale={1} className={styles.roleCard}>
              <div className={styles.roleHead}>
                <h4 className={styles.roleTitle}>{role.title}</h4>
                <span className={`mono ${styles.roleDate}`}>{role.dates}</span>
              </div>
              <ul className={styles.bullets}>
                {role.bullets.map((b, j) => (
                  <Rich key={j} as="li" html={b} />
                ))}
              </ul>
            </GlassCard>
          </RevealOnScroll>
        ))}
      </div>
    </Section>
  );
}
