import { content } from "../content";
import { LogoDots } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  const { footer } = content;
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.left}>
          <LogoDots />
          <span className="mono">
            © {year} {footer.copyright}
          </span>
        </p>
        <p className={`mono ${styles.note}`}>{footer.note}</p>
      </div>
    </footer>
  );
}
