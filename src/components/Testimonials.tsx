import styles from "../styles/Testimonials.module.css";

const testimonials = [
  {
    name: "María González",
    role: "Asesoría en materia familiar",
    text: "Recibí atención clara, profesional y muy humana. Me explicaron cada paso del proceso y me sentí acompañada en todo momento.",
  },
  {
    name: "Carlos Hernández",
    role: "Asunto civil",
    text: "El despacho resolvió mi caso con gran seriedad. Siempre hubo seguimiento, buena comunicación y resultados favorables.",
  },
  {
    name: "Ana Martínez",
    role: "Consulta patrimonial",
    text: "Desde la primera consulta transmitieron confianza. Recomiendo ampliamente sus servicios por su trato cercano y experiencia.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonios" className={styles.testimonials}>
      <div className={styles.container}>
        <div className={`reveal ${styles.header}`}>
          <p className={styles.eyebrow}>Testimonios</p>
          <h2 className={styles.title}>La confianza de nuestros clientes nos respalda</h2>
          <p className={styles.subtitle}>
            Cada caso es atendido con profesionalismo, discreción y compromiso.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <article
              key={item.name}
              className={`reveal ${styles.card}`}
              style={{ transitionDelay: `${0.1 * (index + 1)}s` }}
            >
              <div className={styles.quote}>“</div>
              <p className={styles.text}>{item.text}</p>
              <div className={styles.footer}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.role}>{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}