import { useState, useEffect } from "react";
import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Hero.module.css";
import imgDespacho1 from '/despacho_1.webp';
import imgDespacho2 from '/despacho_2.webp';
import imgDespacho3 from '/despacho_3.webp';

export function Hero() {
  const whatsappUrl = `https://wa.me/${siteConfig.phone}?text=Hola,%20necesito%20asesoría%20legal`;

  const bgImages = [
    imgDespacho1,
    imgDespacho2,
    imgDespacho3,
  ];

  const [currentImg, setCurrentImg] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImg((prev) => (prev + 1) % bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [bgImages.length]);

  return (
    <section className={styles.hero}>
      {bgImages.map((img, index) => (
        <div
          key={img}
          className={`${styles.bgImage} ${index === currentImg ? styles.active : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      <div className={styles.overlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={`reveal ${styles.title}`}>
            {siteConfig.headline}
            <br />
            <span className={styles.titleBold}>{siteConfig.headlineBold}</span>
          </h1>
          <div
            className={`reveal ${styles.rule}`}
            style={{ transitionDelay: "0.1s" }}
          ></div>
          <p
            className={`reveal ${styles.desc}`}
            style={{ transitionDelay: "0.2s" }}
          >
            {siteConfig.description}
          </p>
          <div
            className={`reveal ${styles.actions}`}
            style={{ transitionDelay: "0.3s" }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className={styles.btnPrimary}
            >
              Agendar Consulta
            </a>
            <a href="#areas" className={styles.btnOutline}>
              Nuestros Servicios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
