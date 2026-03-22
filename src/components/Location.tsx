import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Location.module.css";

export function Location() {
  return (
    <section id="location" className={styles.location}>
      <div className={styles.container}>
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>Ubicación</p>
          <h2 className={styles.title}>Visite nuestro despacho</h2>
          <p className={styles.subtitle}>
            Encuéntrenos fácilmente y reciba atención personalizada en nuestro
            despacho.
          </p>
        </div>

        <div
          className={`reveal ${styles.mapCard}`}
          style={{ transitionDelay: "0.2s" }}
        >
          <div className={styles.mapPlaceholder}>
            <div className={styles.placeholderOverlay}></div>

            <div className={styles.pinWrap}>
              <div className={styles.pin}></div>
              <div className={styles.pinPulse}></div>
            </div>

            <div className={styles.placeholderContent}>
              <span className={styles.placeholderBadge}>Ubicación exacta</span>

              <h3 className={styles.placeholderTitle}>
                Despacho Jurídico San Agustín
              </h3>

              <p className={styles.placeholderText}>{siteConfig.address}</p>

              <div className={styles.mapActions}>
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.mapButton}
                >
                  Abrir en Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}