import type { ReactNode } from "react";
import { FocusProvider } from "./FocusContext";
import { RevealOnScroll } from "./RevealOnScroll";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  /** Literal eyebrow number, "01"–"08". */
  num: string;
  title: string;
  /** Optional one-line note under the title. */
  note?: ReactNode;
  /** Extra class on the <section> (spacing modifiers). */
  className?: string;
  /** Override vertical padding, e.g. "90px 0 70px" (inline, beats bundle order). */
  pad?: string;
  children: ReactNode;
}

/** Shared section wrapper: top hairline, numbered eyebrow + title, focus group. */
export function Section({ id, num, title, note, className, pad, children }: SectionProps) {
  const cls = [styles.section, className].filter(Boolean).join(" ");
  return (
    <section id={id} className={cls} style={pad ? { padding: pad } : undefined}>
      <div className="container">
        <RevealOnScroll className={styles.headReveal}>
          <header className={styles.head}>
            <span className={`mono ${styles.num}`}>{num}</span>
            <h2 className={styles.title}>{title}</h2>
          </header>
        </RevealOnScroll>
        {note ? (
          <RevealOnScroll className={styles.noteReveal}>
            <p className={styles.note}>{note}</p>
          </RevealOnScroll>
        ) : null}
        <FocusProvider>{children}</FocusProvider>
      </div>
    </section>
  );
}
