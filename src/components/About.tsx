import { siteConfig } from "../config/siteConfig";
import styles from "../styles/About.module.css";

export function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <div className={`${styles.content} reveal`}>
          <p className={styles.eyebrow}>{siteConfig.about.eyebrow}</p>
          <h2 className={styles.title}>{siteConfig.about.title}</h2>
          <div className={styles.text}>
            {siteConfig.about.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>
          <div className={styles.stats}>
            {siteConfig.about.stats.map((stat, i) => (
              <div key={i} className={styles.statItem}>
                <div className={styles.statNum}>{stat.number}</div>
                <div className={styles.statLabel}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <div
          className={`${styles.imageWrapper} reveal`}
          style={{ transitionDelay: "0.2s" }}
        >
          <div className={styles.glow}></div>
          <div className={styles.imageBox}>
            <img
              src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800"
              alt="Despacho"
              className={styles.image}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
