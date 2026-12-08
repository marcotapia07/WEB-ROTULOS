import "./Home.css";
import { Link } from "react-router-dom";
import Banner from "../components/Banner";

import rotulo1 from "../assets/rotulo.jpeg";
import rotulo2 from "../assets/rotulo2.jpg";
import rotulo3 from "../assets/rotulo3.jpg";

import { motion } from "framer-motion";
import {
  FaPencilRuler,
  FaCubes,
  FaIndustry,
  FaLightbulb,
  FaHandshake,
  FaShieldAlt,
  FaArrowRight,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

const SERVICIOS = [
  {
    id: 1,
    titulo: "Letras Corpóreas 3D",
    categoria: "Fachadas e Interiores",
    descripcion:
      "Volumen, elegancia y presencia arquitectónica en acrílico, acero inoxidable o PVC con iluminación frontal o retroiluminada.",
    imagen: rotulo3,
    destacado: true,
  },
  {
    id: 2,
    titulo: "Cajas de Luz LED",
    categoria: "Alta Visibilidad 24/7",
    descripcion:
      "Estructuras tensadas o en acrílico con módulos LED de alta potencia para que tu local destaque de día y de noche.",
    imagen: rotulo2,
    destacado: false,
  },
  {
    id: 3,
    titulo: "Rótulos en Acrílico y Neón",
    categoria: "Imagen Moderna",
    descripcion:
      "Acabados tipo cristal y neón LED flexible personalizados para recepciones, oficinas, cafeterías y puntos de venta.",
    imagen: rotulo1,
    destacado: false,
  },
];

const BENEFICIOS = [
  {
    icon: <FaIndustry />,
    titulo: "Fabricación directa",
    desc: "Sin intermediarios. Controlamos cada corte, soldadura y acabado en nuestro propio taller.",
  },
  {
    icon: <FaPencilRuler />,
    titulo: "Diseño y montaje previo",
    desc: "Visualiza cómo quedará tu rótulo en tu fachada antes de fabricarlo.",
  },
  {
    icon: <FaLightbulb />,
    titulo: "Iluminación LED eficiente",
    desc: "Componentes de bajo consumo eléctrico y máxima durabilidad frente al clima.",
  },
  {
    icon: <FaCubes />,
    titulo: "Materiales certificados",
    desc: "Acrílico cast, aluminio compuesto (ACM), vinilos de alta gama y estructuras anticorrosivas.",
  },
  {
    icon: <FaHandshake />,
    titulo: "Instalación profesional",
    desc: "Nos encargamos del transporte, anclaje seguro y conexión eléctrica en tu local.",
  },
  {
    icon: <FaShieldAlt />,
    titulo: "Garantía real",
    desc: "Respaldo total en estructura e iluminación para que tu inversión esté segura.",
  },
];

const PASOS = [
  {
    num: "01",
    titulo: "Asesoría y medidas",
    desc: "Evaluamos tu espacio, fachada y presupuesto para recomendarte el material ideal.",
  },
  {
    num: "02",
    titulo: "Propuesta visual",
    desc: "Creamos un fotomontaje digital con tus colores y tipografía para tu aprobación.",
  },
  {
    num: "03",
    titulo: "Fabricación en taller",
    desc: "Corte láser, armado estructural e integración LED con acabados de precisión.",
  },
  {
    num: "04",
    titulo: "Instalación final",
    desc: "Montaje limpio, seguro y listo para atraer clientes desde el primer día.",
  },
];

const PROYECTOS = [
  { img: rotulo1, titulo: "Rótulo Acrílico Corporativo", tipo: "Acrílico" },
  { img: rotulo2, titulo: "Caja de Luz Exterior", tipo: "Iluminación LED" },
  { img: rotulo3, titulo: "Letras 3D Retroiluminadas", tipo: "Volumétrico" },
  { img: rotulo1, titulo: "Señalética Interior", tipo: "Corte Láser" },
  { img: rotulo2, titulo: "Fachada Comercial", tipo: "ACM + LED" },
  { img: rotulo3, titulo: "Letrero Luminoso", tipo: "Neón / LED" },
];

function Home() {
  return (
    <motion.div
      className="home-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. BANNER PRINCIPAL */}
      <Banner />

      {/* 2. BARRA DE CONFIANZA / MÉTRICAS */}
      <section className="trust-bar">
        <div className="container trust-grid">
          <div className="trust-item">
            <FaCheckCircle className="trust-icon" />
            <span>Fabricantes Directos</span>
          </div>
          <div className="trust-item">
            <FaCheckCircle className="trust-icon" />
            <span>Instalación a Nivel Nacional</span>
          </div>
          <div className="trust-item">
            <FaCheckCircle className="trust-icon" />
            <span>Tecnología LED de Bajo Consumo</span>
          </div>
          <div className="trust-item">
            <FaCheckCircle className="trust-icon" />
            <span>Cotización y Asesoría Rápida</span>
          </div>
        </div>
      </section>

      {/* 3. SOLUCIONES / BENTO GRID */}
      <section className="services-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-badge">Nuestras Especialidades</span>
            <h2>Soluciones visuales que hacen destacar tu marca</h2>
            <p>
              Combinamos diseño estratégico, materiales de alta resistencia e
              iluminación de impacto para transformar la fachada de tu negocio.
            </p>
          </div>

          <div className="bento-grid">
            {SERVICIOS.map((servicio) => (
              <div
                key={servicio.id}
                className={`bento-card ${servicio.destacado ? "bento-featured" : ""}`}
              >
                <div
                  className="bento-bg"
                  style={{ backgroundImage: `url(${servicio.imagen})` }}
                />
                <div className="bento-overlay" />
                <div className="bento-content">
                  <span className="bento-tag">{servicio.categoria}</span>
                  <h3>{servicio.titulo}</h3>
                  <p>{servicio.descripcion}</p>
                  <Link to="/catalogo" className="bento-link">
                    Explorar opciones <FaArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PROCESO DE TRABAJO (CONSTRUYE CONFIANZA) */}
      <section className="process-section">
        <div className="container">
          <div className="section-heading light">
            <span className="section-badge dark">¿Cómo trabajamos?</span>
            <h2>De la idea a tu fachada en 4 pasos</h2>
            <p>
              Un proceso claro y sin complicaciones para que tengas tu rótulo
              listo a tiempo.
            </p>
          </div>

          <div className="process-grid">
            {PASOS.map((paso) => (
              <div className="process-card" key={paso.num}>
                <span className="process-number">{paso.num}</span>
                <h3>{paso.titulo}</h3>
                <p>{paso.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POR QUÉ ELEGIR MT RÓTULOS */}
      <section className="benefits-section">
        <div className="container">
          <div className="section-heading">
            <span className="section-badge">Calidad Garantizada</span>
            <h2>¿Por qué elegir MT Rótulos?</h2>
            <p>
              Tu rótulo es la primera impresión de tu negocio. Nos aseguramos de
              que proyecte profesionalismo y confianza.
            </p>
          </div>

          <div className="benefits-grid">
            {BENEFICIOS.map((item, idx) => (
              <div className="benefit-card" key={idx}>
                <div className="benefit-icon">{item.icon}</div>
                <h3>{item.titulo}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PORTAFOLIO / TRABAJOS DESTACADOS */}
      <section className="portfolio-section">
        <div className="container">
          <div className="portfolio-header">
            <div>
              <span className="section-badge">Portafolio</span>
              <h2>Proyectos recientes</h2>
            </div>
            <Link to="/catalogo" className="btn-outline">
              Ver catálogo completo <FaArrowRight />
            </Link>
          </div>

          <div className="portfolio-grid">
            {PROYECTOS.map((proyecto, index) => (
              <div className="portfolio-card" key={index}>
                <img src={proyecto.img} alt={proyecto.titulo} loading="lazy" />
                <div className="portfolio-info">
                  <span>{proyecto.tipo}</span>
                  <h4>{proyecto.titulo}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION FINAL */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <div className="cta-text">
              <h2>¿Listo para renovar la imagen de tu negocio?</h2>
              <p>
                Envíanos tu idea, medidas aproximadas o una foto de tu fachada y
                te asesoramos sin compromiso.
              </p>
            </div>
            <div className="cta-actions">
              <Link to="/contacto" className="btn-primary-glow">
                Solicitar cotización
              </Link>
              <a
                href="https://wa.me/593999999999?text=Hola%20MT%20Rótulos,%20quisiera%20cotizar%20un%20rótulo"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp size={20} /> Escribir por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Home;