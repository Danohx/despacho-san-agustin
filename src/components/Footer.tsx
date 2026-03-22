import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <span className={styles.logoText}>{siteConfig.name}</span>
            <p>
              {siteConfig.address}
              <br />
              {siteConfig.email}
              <br />
              {siteConfig.phoneDisplay}
            </p>
          </div>
          <div className={styles.col}>
            <h5>Navegación</h5>
            <p>
              <a href="#specialties">Fortaleza</a>
            </p>
            <p>
              <a href="#areas">Áreas de Práctica</a>
            </p>
            <p>
              <a href="#about">Quiénes Somos</a>
            </p>
          </div>
          <div className={styles.col}>
            <h5>Horarios de Atención</h5>
            {siteConfig.officeHours.map((schedule, i) => (
              <p key={i}>
                {schedule.day}:{" "}
                <strong style={{ color: "var(--gold-light)" }}>
                  {schedule.hours}
                </strong>
              </p>
            ))}
          </div>
        </div>
        <div className={styles.bottom}>
          <p>
            © {year}{" "}
            <span style={{ color: "var(--gold)" }}>{siteConfig.name}</span>.
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
