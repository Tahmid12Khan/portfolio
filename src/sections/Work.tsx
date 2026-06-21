import { content } from "../content";
import { Section } from "../components/Section";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import { Rich } from "../components/Rich";
import styles from "./Work.module.css";

export function Work() {
  const { note, groups } = content.work;
  return (
    <Section id="work" num="05" title="Selected work" note={note}>
      {groups.map((group) => (
        <div key={group.category} className={styles.group}>
          <RevealOnScroll className={styles.groupHead}>
            <span className={`mono ${styles.slash}`}>//</span>
            <span className={`mono ${styles.cat}`}>{group.category}</span>
            <span className={styles.rule} aria-hidden="true" />
          </RevealOnScroll>

          {group.note && (
            <RevealOnScroll>
              <p className={styles.groupNote}>{group.note}</p>
            </RevealOnScroll>
          )}

          <div className={styles.cards}>
            {group.projects.map((p, i) => (
              <RevealOnScroll key={p.title} index={i}>
                <GlassCard as="article" className={styles.card}>
                  <h4 className={styles.cardTitle}>{p.title}</h4>
                  <Rich as="p" className={styles.cardDesc} html={p.description} />
                  <div className={styles.tags}>
                    {p.tags.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
}
