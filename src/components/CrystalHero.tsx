import { Fragment, useEffect, useRef } from "react";
import type { CrystalHandle } from "../three/initCrystal";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../theme/useTheme";
import { accent } from "../config";
import { content } from "../content";
import styles from "./CrystalHero.module.css";

export function CrystalHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const handleRef = useRef<CrystalHandle | null>(null);
  const motion = useReducedMotion();
  const { theme } = useTheme();

  // Build the scene once (and rebuild only if the motion preference flips,
  // since that switches the animation loop on/off). Theme recolours in place.
  // Three.js is loaded lazily so it stays off the critical render path — the
  // hero text/scrims paint immediately and the crystal fades in once ready.
  useEffect(() => {
    let cancelled = false;
    let handle: CrystalHandle | null = null;
    import("../three/initCrystal")
      .then(({ initCrystal }) => {
        const canvas = canvasRef.current;
        if (cancelled || !canvas) return;
        handle = initCrystal(canvas, { theme, accent: accent.three, motion });
        handleRef.current = handle;
      })
      .catch((err) => {
        // No WebGL / load failure — the scrims + bg still read fine without it.
        console.warn("WebGL crystal unavailable:", err);
      });
    return () => {
      cancelled = true;
      handle?.dispose();
      handleRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion]);

  // Recolour on theme change without rebuilding.
  useEffect(() => {
    handleRef.current?.setTheme(theme, accent.three);
  }, [theme]);

  const { hero, links } = content;

  return (
    <section className={styles.hero}>
      <div className={styles.canvasWrap}>
        <canvas ref={canvasRef} className={styles.canvas} />
      </div>
      <div className={styles.scrims} aria-hidden="true" />

      <div className={`container ${styles.contentWrap}`}>
       <div className={styles.content}>
        <p className={styles.badge}>
          <span className="status-dot" />
          {hero.statusBadge}
        </p>

        <h1 className={styles.name}>
          {hero.nameLines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>

        <p className={styles.subtitle}>{hero.subtitle}</p>

        <p className={styles.body}>{hero.body}</p>

        <div className={styles.cta}>
          <a href={`mailto:${links.email}`} className="btn btn--primary">
            Email me
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener" className="btn btn--ghost">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener" className="btn btn--ghost">
            GitHub
          </a>
        </div>

        <dl className={styles.stats}>
          {hero.stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dd className={`mono ${styles.statValue}`}>{s.value}</dd>
              <dt className={styles.statLabel}>{s.label}</dt>
            </div>
          ))}
        </dl>
       </div>
      </div>

      <div className={styles.scrollHint} aria-hidden="true">
        scroll <span className={styles.arrow}>↓</span>
      </div>
    </section>
  );
}
