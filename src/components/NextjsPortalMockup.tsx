import styles from "./NextjsPortalMockup.module.scss";

export function NextjsPortalMockup() {
  return (
    <div
      className={styles.mockup}
      role="img"
      aria-label="Dark multilingual award portal mockup with a decoupled Headless CMS and Next.js architecture, plus performance telemetry."
    >
      <div className={styles.chrome} aria-hidden="true">
        <div className={styles.windowDots}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles.addressBar}>multilingual-portal.app / en</div>
        <div className={styles.localeBadge}>
          <span>EN</span>
          <span className={styles.localeDivider}>|</span>
          <span>AR</span>
        </div>
        <div className={styles.renderStatus}>
          <span className={styles.statusDot} />
          SSR / ISR
        </div>
      </div>

      <div className={styles.workspace} aria-hidden="true">
        <div className={styles.portalCanvas}>
          <div className={styles.siteNav}>
            <span className={styles.brandMark}>A</span>
            <span className={styles.navTitle}>AWARD PORTAL</span>
            <span className={styles.navLines}>
              <span />
              <span />
            </span>
          </div>

          <div className={styles.heroWireframe}>
            <span className={styles.heroEyebrow}>INTERNATIONAL AWARDS</span>
            <span className={styles.headlineLine} />
            <span className={`${styles.headlineLine} ${styles.headlineShort}`} />
            <span className={styles.heroCaption} />
          </div>

          <div className={styles.pipeline}>
            <span>Headless CMS</span>
            <span className={styles.pipelineArrow}>→</span>
            <span>Next.js</span>
          </div>

          <div className={styles.contentCards}>
            <div className={styles.contentCard}>
              <span className={styles.cardImage} />
              <span className={styles.cardLine} />
              <span className={`${styles.cardLine} ${styles.cardLineShort}`} />
            </div>
            <div className={styles.contentCard}>
              <span className={`${styles.cardImage} ${styles.cardImageAlt}`} />
              <span className={styles.cardLine} />
              <span className={`${styles.cardLine} ${styles.cardLineShort}`} />
            </div>
            <div className={styles.contentCard}>
              <span className={`${styles.cardImage} ${styles.cardImageThird}`} />
              <span className={styles.cardLine} />
              <span className={`${styles.cardLine} ${styles.cardLineShort}`} />
            </div>
          </div>
        </div>

        <div className={styles.telemetry}>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>CWV Score</span>
            <span className={styles.metricValue}>99 <span>/ 100</span></span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Page Load</span>
            <span className={`${styles.metricValue} ${styles.metricAccent}`}>-40%</span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>i18n Engine</span>
            <span className={styles.metricDetail}>EN / AR (RTL)</span>
          </div>
          <div className={styles.metric}>
            <span className={styles.metricLabel}>Architecture</span>
            <span className={styles.metricDetail}>Decoupled CMS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
