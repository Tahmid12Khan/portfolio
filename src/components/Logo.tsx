import styles from "./Logo.module.css";

/** The three 7px rounded-square lockup (green / accent / steel-blue). */
export function LogoDots() {
  return (
    <span className={styles.dots} aria-hidden="true">
      <i style={{ background: "var(--green)" }} />
      <i style={{ background: "var(--ac)" }} />
      <i style={{ background: "#4d7aaa" }} />
    </span>
  );
}

/** Nav brand: dot lockup + ~/tahmid.khan wordmark, links to top. */
export function Logo() {
  return (
    <a href="#top" className={styles.logo} aria-label="Home">
      <LogoDots />
      <span className={`mono ${styles.word}`}>
        <span className="hl">~/</span>tahmid<span className="hl">.</span>khan
      </span>
    </a>
  );
}
