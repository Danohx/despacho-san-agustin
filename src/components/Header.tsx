import { useState } from "react";
import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Header.module.css";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = `https://wa.me/${siteConfig.phone}?text=Hola,%20necesito%20asesoría%20legal`;

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          <div className={styles.logo}>
            <div className={styles.logoIcon}>
              <span className="material-symbols-outlined">balance</span>
            </div>
            <span className={styles.logoText}>
              San<span>Agustín</span>
            </span>
          </div>
          <nav className={styles.nav}>
            <a href="#specialties">Fortaleza</a>
            <a href="#areas">Áreas</a>
            <a href="#about">Nosotros</a>
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.btnPrimary}
          >
            Agendar Consulta
          </a>
          <button
            className={styles.mobileToggle}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </header>
      <nav className={`${styles.mobileNav} ${menuOpen ? styles.open : ""}`}>
        <a href="#specialties" onClick={() => setMenuOpen(false)}>
          Fortaleza
        </a>
        <a href="#areas" onClick={() => setMenuOpen(false)}>
          Áreas
        </a>
        <a href="#about" onClick={() => setMenuOpen(false)}>
          Nosotros
        </a>
        <a
          href={whatsappUrl}
          onClick={() => setMenuOpen(false)}
          style={{ color: "var(--gold)" }}
        >
          Agendar Consulta
        </a>
      </nav>
    </>
  );
}
