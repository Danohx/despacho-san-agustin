import { useState } from "react";
import { siteConfig } from "../config/siteConfig";
import styles from "../styles/Contact.module.css";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: siteConfig.areas.items[0]?.title || "Consulta general",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappText = encodeURIComponent(
    `Hola, quiero recibir asesoría legal con ${siteConfig.name}.

Nombre: ${formData.name || "No proporcionado"}
Correo: ${formData.email || "No proporcionado"}
Teléfono: ${formData.phone || "No proporcionado"}
Área de interés: ${formData.area || "No especificada"}
Consulta: ${formData.message || "Sin mensaje"}`
  );

  const whatsappLink = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}?text=${whatsappText}`;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);

    const subject = `Nueva consulta - ${formData.area}`;

    const payload = new FormData();
    payload.append("name", formData.name);
    payload.append("email", formData.email);
    payload.append("phone", formData.phone);
    payload.append("area", formData.area);
    payload.append("message", formData.message);
    payload.append("_subject", subject);
    payload.append("_captcha", "false");
    payload.append("_template", "table");

    try {
      await fetch(`https://formsubmit.co/${siteConfig.email}`, {
        method: "POST",
        body: payload,
      });

      alert("Formulario enviado correctamente.");

      setFormData({
        name: "",
        email: "",
        phone: "",
        area: siteConfig.areas.items[0]?.title || "Consulta general",
        message: "",
      });
    } catch {
      alert("Ocurrió un error al enviar el formulario.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contacto" className={styles.contact}>
      <div className={styles.container}>
        <div className={`reveal ${styles.card}`}>
          <div className={styles.infoPanel}>
            <p className={styles.eyebrow}>Contacto</p>
            <h2 className={styles.infoTitle}>Analicemos su caso</h2>
            <p className={styles.infoText}>
              Especialistas en materia civil, familiar, mercantil, agrario y penal.
              Brindamos asesoría estratégica y representación legal de alto nivel.
            </p>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <div className={styles.iconBox}>📞</div>
                <span>{siteConfig.phoneDisplay}</span>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>✉️</div>
                <span>{siteConfig.email}</span>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconBox}>📍</div>
                <span>{siteConfig.address}</span>
              </div>
            </div>
          </div>

          <div className={styles.formPanel}>
            <div className={styles.formIntro}>
              <p className={styles.formEyebrow}>O si lo prefiere</p>
              <h3 className={styles.formTitle}>Envíenos su consulta</h3>
              <p className={styles.formText}>
                Complete el formulario o{" "}
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.inlineWhatsapp}
                >
                  escríbanos por WhatsApp
                </a>{" "}
                para atención inmediata.
              </p>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="name">Nombre completo</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Ej. Juan Pérez"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Correo electrónico</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="juan@ejemplo.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="phone">Teléfono</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Ej. 771 000 0000"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="area">Área de interés</label>
                  <select
                    id="area"
                    name="area"
                    value={formData.area}
                    onChange={handleChange}
                    required
                  >
                    {siteConfig.areas.items.map((item) => (
                      <option key={item.title} value={item.title}>
                        {item.title}
                      </option>
                    ))}
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Mensaje</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Describa brevemente su caso o consulta"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.actions}>
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Enviando..." : "Enviar formulario"}
                </button>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.whatsappButton}
                >
                  WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}