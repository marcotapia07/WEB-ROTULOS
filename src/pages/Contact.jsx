import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaClock,
  FaCheckCircle,
  FaPaperPlane,
} from "react-icons/fa";
import "./Contact.css";

const WHATSAPP_NUMBER = "593959432586";

const PASOS_COTIZACION = [
  {
    num: "01",
    titulo: "Cuéntanos tu idea",
    desc: "Indícanos el tipo de rótulo, medidas aproximadas y si irá en interior o fachada exterior.",
  },
  {
    num: "02",
    titulo: "Envíanos referencias",
    desc: "Comparte tu logotipo o una foto del espacio por WhatsApp para evaluar montaje y proporciones.",
  },
  {
    num: "03",
    titulo: "Recibe tu propuesta",
    desc: "Te entregamos una cotización detallada con materiales, tiempos de fabricación y fotomontaje.",
  },
];

function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    tipo: "Letras Corpóreas 3D",
    medidas: "",
    mensaje: "",
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (enviado) setEnviado(false);
  };

  const construirUrlWhatsApp = () => {
    const texto = [
      `Hola MT Rótulos, quiero solicitar una cotización:`,
      `• *Nombre:* ${form.nombre || "No especificado"}`,
      `• *Tipo de rótulo:* ${form.tipo}`,
      form.medidas ? `• *Medidas aprox.:* ${form.medidas}` : null,
      form.correo ? `• *Correo:* ${form.correo}` : null,
      `• *Detalle:* ${form.mensaje || "Quisiera recibir asesoría."}`,
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <motion.div
      className="contact-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO CONTACTO */}
      <section className="contact-hero">
        <div className="contact-hero-glow" />
        <div className="container contact-hero-content">
          <span className="contact-badge">Atención y Cotizaciones</span>
          <h1>Contáctanos</h1>
          <p>
            Estamos listos para asesorarte y fabricar el rótulo ideal para tu
            negocio. Escríbenos y recibe respuesta rápida.
          </p>
        </div>
      </section>

      {/* 2. CÓMO COTIZAR (3 PASOS) */}
      <section className="contact-steps-section">
        <div className="container">
          <div className="contact-heading">
            <span className="section-tag">Proceso Simple</span>
            <h2>¿Cómo solicitar una cotización?</h2>
            <p>
              En tres pasos sencillos aterrizamos tu idea y te damos un
              presupuesto claro.
            </p>
          </div>

          <div className="steps-grid">
            {PASOS_COTIZACION.map((paso) => (
              <div className="step-card" key={paso.num}>
                <span className="step-number">{paso.num}</span>
                <h3>{paso.titulo}</h3>
                <p>{paso.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FORMULARIO + CANALES DIRECTOS */}
      <section className="contact-main-section">
        <div className="container contact-grid">
          {/* COLUMNA IZQUIERDA: FORMULARIO */}
          <div className="contact-form-card">
            <h2>Envíanos los detalles de tu proyecto</h2>
            <p className="form-subtitle">
              Completa los datos básicos para preparar tu cotización o envíalos
              directo a nuestro WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="quote-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nombre">Tu nombre o empresa *</label>
                  <input
                    id="nombre"
                    type="text"
                    name="nombre"
                    placeholder="Ej. Carlos Pérez / Cafetería Central"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="correo">Correo electrónico *</label>
                  <input
                    id="correo"
                    type="email"
                    name="correo"
                    placeholder="tucorreo@ejemplo.com"
                    value={form.correo}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="tipo">Tipo de rótulo</label>
                  <select
                    id="tipo"
                    name="tipo"
                    value={form.tipo}
                    onChange={handleChange}
                  >
                    <option value="Letras Corpóreas 3D">
                      Letras Corpóreas 3D
                    </option>
                    <option value="Caja de Luz LED">Caja de Luz LED</option>
                    <option value="Rótulo en Acrílico">
                      Rótulo en Acrílico
                    </option>
                    <option value="LED y Neón Flex">LED y Neón Flex</option>
                    <option value="Vinilos y Gráficos">
                      Vinilos y Gráficos
                    </option>
                    <option value="Estructura Metálica / Tótem">
                      Estructura Metálica / Tótem
                    </option>
                    <option value="Asesoría / Otro">
                      No estoy seguro / Necesito asesoría
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="medidas">Medidas aproximadas (opcional)</label>
                  <input
                    id="medidas"
                    type="text"
                    name="medidas"
                    placeholder="Ej. 2.50m x 0.80m"
                    value={form.medidas}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Cuéntanos sobre tu proyecto *</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows="4"
                  placeholder="Describe si es para fachada o interior, si lleva iluminación LED, sector de instalación, etc."
                  value={form.mensaje}
                  onChange={handleChange}
                  required
                />
              </div>

              {enviado && (
                <div className="form-success-banner" role="status">
                  <FaCheckCircle className="success-icon" />
                  <div>
                    <strong>¡Datos listos!</strong> Si deseas atención inmediata,
                    puedes enviar esta solicitud directo a nuestro WhatsApp.
                  </div>
                </div>
              )}

              <div className="form-buttons">
                <button type="submit" className="btn-submit-amber">
                  <FaPaperPlane /> Registrar solicitud
                </button>

                <a
                  href={construirUrlWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-submit-wa"
                >
                  <FaWhatsapp size={19} /> Enviar por WhatsApp
                </a>
              </div>
            </form>
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN DIRECTA */}
          <aside className="contact-info-card">
            <div className="wa-highlight">
              <div className="wa-badge-icon">
                <FaWhatsapp />
              </div>
              <h3>Atención directa por WhatsApp</h3>
              <p>
                ¿Necesitas respuesta rápida o quieres enviarnos fotos de tu
                fachada? Escríbenos directamente a nuestro taller.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hola MT Rótulos, quiero cotizar un rótulo y recibir asesoría."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa-full"
              >
                <FaWhatsapp size={20} /> Chatear ahora (+593 95 943 2586)
              </a>
            </div>

            <div className="contact-details-list">
              <div className="detail-item">
                <FaEnvelope className="detail-icon" />
                <div>
                  <span>Correo electrónico</span>
                  <a href="mailto:marco.t3471@gmail.com">
                    marco.t3471@gmail.com
                  </a>
                </div>
              </div>

              <div className="detail-item">
                <FaMapMarkerAlt className="detail-icon" />
                <div>
                  <span>Ubicación y cobertura</span>
                  <p>Quito, Ecuador — Envíos e instalación a nivel nacional</p>
                </div>
              </div>

              <div className="detail-item">
                <FaClock className="detail-icon" />
                <div>
                  <span>Horario de atención</span>
                  <p>Lunes a Viernes: 08:30 – 18:00 | Sábados: 09:00 – 13:00</p>
                </div>
              </div>
            </div>

            <div className="contact-socials-box">
              <span>Síguenos en redes</span>
              <div className="social-pills">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook MT Rótulos"
                >
                  <FaFacebookF /> Facebook
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram MT Rótulos"
                >
                  <FaInstagram /> Instagram
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 4. MAPA */}
      <section className="contact-map-section">
        <div className="container">
          <div className="map-header">
            <div>
              <span className="section-tag">Cobertura</span>
              <h2>Nuestra ubicación en Quito</h2>
            </div>
            <p>Realizamos visitas técnicas en Quito y envíos a todo el país.</p>
          </div>

          <div className="map-box">
            <iframe
              title="Ubicación MT Rótulos en Quito, Ecuador"
              src="https://www.google.com/maps?q=Quito,Ecuador&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Contact;