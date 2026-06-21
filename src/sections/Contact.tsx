import { content } from "../content";
import { FocusProvider } from "../components/FocusContext";
import { GlassCard } from "../components/GlassCard";
import { RevealOnScroll } from "../components/RevealOnScroll";
import styles from "./Contact.module.css";

export function Contact() {
  const { contact, links } = content;
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <FocusProvider>
          <RevealOnScroll>
            <GlassCard
              popScale={1}
              className={styles.panel}
              style={{
                background: "linear-gradient(150deg, rgba(0,64,129,0.85), #0a1320)",
                borderColor: "rgba(0,169,220,0.25)",
                borderRadius: 24,
              }}
            >
              <span className={styles.blob} aria-hidden="true" />
              <span className={styles.dots} aria-hidden="true" />
              <div className={styles.inner}>
                <span className={`mono ${styles.eyebrow}`}>08</span>
                <h2 className={styles.title}>{contact.title}</h2>
                <p className={styles.body}>{contact.body}</p>
                <div className={styles.cta}>
                  <a className={styles.email} href={`mailto:${links.email}`}>
                    {links.email}
                  </a>
                  <a className={styles.ghost} href={links.linkedin} target="_blank" rel="noopener">
                    LinkedIn
                  </a>
                  <a className={styles.ghost} href={links.github} target="_blank" rel="noopener">
                    GitHub
                  </a>
                  <a className={styles.ghost} href={links.cv} download>
                    Download CV
                  </a>
                </div>
              </div>
            </GlassCard>
          </RevealOnScroll>
        </FocusProvider>
      </div>
    </section>
  );
}
