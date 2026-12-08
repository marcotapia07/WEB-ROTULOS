import "./About.css";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaHandshake,
  FaLightbulb,
  FaShieldAlt,
  FaTools,
  FaArrowRight,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

import tallerImg from "../assets/rotulo3.jpg";

const TIMELINE = [
  {
    year: "2018",
    title: "Nace nuestro taller",
    desc: "Iniciamos como un taller especializado en rótulos personalizados y señalética para negocios locales en Ecuador.",
  },
  {
    year: "2020",
    title: "Tecnología LED y Acrílico",
    desc: "Incorporamos corte de precisión, letras corpóreas e iluminación LED de bajo consumo para fachadas modernas.",
  },
  {
    year: "2022",
    title: "Proyectos Corporativos",
    desc: "Consolidamos nuestra marca ejecutando proyectos integrales para franquicias, locales comerciales y empresas.",
  },
  {
    year: "Hoy",
    title: "Innovación Continua",
    desc: "Seguimos evolucionando en diseño, materiales de alta durabilidad y asesoría personalizada de inicio a fin.",
  },
];

const VALORES = [
  {
    icon: <FaHandshake />,
    titulo: "Compromiso real",
    desc: "Cumplimos los tiempos acordados y cuidamos cada detalle técnico y estético como si fuera nuestro propio local.",
  },
  {
    icon: <FaLightbulb />,
    titulo: "Innovación visual",
    desc: "Combinamos tendencias actuales en iluminación LED, neón flex y acabados arquitectónicos para que tu marca destaque.",
  },
  {
    icon: <FaShieldAlt />,
    titulo: "Transparencia total",
    desc: "Cotizaciones claras, asesoría honesta sobre materiales y procesos sin costos ocultos.",
  },
  {
    icon: <FaTools />,
    titulo: "Precisión de taller",
    desc: "Al ser fabricantes directos, supervisamos cada corte, soldadura, acabado e instalación en sitio.",
  },
];

const WHATSAPP_URL =
  "https://wa.me/593959432586?text=Hola%20MT%20Rótulos,%20quisiera%20conocer%20más%20sobre%20su%20trabajo%20y%20cotizar%20un%20proyecto.";

function About() {
  return (
    <motion.div
      className="about-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO NOSOTROS */}
      <section className="about-hero">
        <div className="about-hero-glow" />
        <div className="container about-hero-content">
          <span className="about-badge">Nuestra Historia & Taller</span>
          <h1>Somos MT Rótulos</h1>
          <p>
            Una empresa ecuatoriana dedicada a diseñar, fabricar e instalar
            soluciones de rotulación e iluminación que transforman la presencia
            visual de cada negocio.
          </p>
        </div>
      </section>

      {/* 2. IDENTIDAD Y TRAYECTORIA */}
      <section className="about-identity-section">
        <div className="container identity-grid">
          <div className="identity-media">
            <img
              src={tallerImg}
              alt="Fabricación de rótulos luminosos MT Rótulos"
              className="identity-img"
            />
            <div className="experience-badge">
              <span className="exp-number">+8</span>
              <span className="exp-text">
                Años impulsando marcas con publicidad visual
              </span>
            </div>
          </div>

          <div className="identity-content">
            <span className="section-tag">Nuestra Identidad</span>
            <h2>Más que letreros, construimos la primera impresión de tu marca</h2>
            <p>
              En <strong>MT Rótulos</strong> combinamos criterio estético,
              materiales de alta resistencia y tecnología LED para ayudar a
              emprendimientos, comercios y empresas a destacar en su entorno.
            </p>
            <p>
              Sabemos que un buen rótulo trabaja por tu negocio las 24 horas del
              día. Por eso acompañamos cada proyecto desde el boceto digital
              hasta el anclaje final en tu fachada.
            </p>

            <ul className="identity-checklist">
              <li>
                <FaCheckCircle className="check-icon" />
                <span>Fabricación 100% directa en nuestro taller</span>
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                <span>Asesoría personalizada en materiales e iluminación</span>
              </li>
              <li>
                <FaCheckCircle className="check-icon" />
                <span>Instalación segura y acabados garantizados</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. LÍNEA DE TIEMPO */}
      <section className="about-timeline-section">
        <div className="container">
          <div className="about-heading light">
            <span className="about-badge">Evolución</span>
            <h2>Nuestra trayectoria</h2>
            <p>
              Crecemos junto a los negocios que confían su imagen en nuestras
              manos.
            </p>
          </div>

          <div className="timeline-grid">
            {TIMELINE.map((item, index) => (
              <div className="timeline-card" key={index}>
                <div className="timeline-top">
                  <span className="timeline-year">{item.year}</span>
                  <span className="timeline-line" />
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VALORES */}
      <section className="about-values-section">
        <div className="container">
          <div className="about-heading">
            <span className="section-tag">Pilares de Trabajo</span>
            <h2>Lo que nos define</h2>
            <p>
              Cada proyecto se construye sobre estándares claros de calidad y
              responsabilidad.
            </p>
          </div>

          <div className="values-grid">
            {VALORES.map((valor, index) => (
              <div className="value-card" key={index}>
                <div className="value-icon">{valor.icon}</div>
                <h3>{valor.titulo}</h3>
                <p>{valor.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CIERRE / CALL TO ACTION */}
      <section className="about-cta-section">
        <div className="container">
          <div className="about-cta-box">
            <div className="about-cta-text">
              <h2>Hagamos que tu negocio sea imposible de ignorar</h2>
              <p>
                Explora nuestros trabajos realizados o cuéntanos qué tienes en
                mente para asesorarte hoy mismo.
              </p>
            </div>
            <div className="about-cta-actions">
              <Link to="/catalogo" className="btn-amber">
                Ver catálogo <FaArrowRight />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <FaWhatsapp size={20} /> Hablar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default About;