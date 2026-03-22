import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Services.module.css";

export function Services() {
  return (
    <section id="areas" className={styles.services}>
      <div className={styles.container}>
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>{siteConfig.areas.eyebrow}</p>
          <h2 className={styles.title}>{siteConfig.areas.title}</h2>
        </div>
        <div className={styles.grid}>
          {siteConfig.areas.items.map((area, i) => (
            <div
              key={i}
              className={`reveal ${styles.card}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className={`material-symbols-outlined ${styles.icon}`}>
                {area.icon}
              </span>
              <h4 className={styles.cardTitle}>{area.title}</h4>
              <p className={styles.cardDesc}>{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
