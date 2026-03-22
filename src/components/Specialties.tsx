import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Specialties.module.css";

export function Specialties() {
  return (
    <section id="specialties" className={styles.specialties}>
      <div className={styles.container}>
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>{siteConfig.specialties.eyebrow}</p>
          <h2 className={styles.title}>{siteConfig.specialties.title}</h2>
        </div>
        <div className={styles.grid}>
          {siteConfig.specialties.items.map((item, i) => (
            <div
              key={i}
              className={`reveal ${styles.card}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className={styles.num}>{item.number}</div>
              <h4 className={styles.cardTitle}>{item.title}</h4>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
