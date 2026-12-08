import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaCompass,
  FaDesktop,
  FaTools,
  FaWrench,
  FaSyncAlt,
  FaPaintRoller,
} from "react-icons/fa";
import "./Services.css";

import acrilicoImg from "../assets/rotulo.jpeg";
import cajasImg from "../assets/rotulo2.jpg";
import letrasImg from "../assets/rotulo3.jpg";
import neonImg from "../assets/rotulo.jpeg";
import viniloImg from "../assets/rotulo2.jpg";
import estructuraImg from "../assets/rotulo3.jpg";

const WHATSAPP_BASE = "https://wa.me/593959432586?text=";

const SERVICIOS_DETALLE = [
  {
    id: "acrilico",
    titulo: "Rótulos en Acrílico",
    categoria: "Interiores y Fachadas",
    descripcion:
      "Acabado tipo cristal de alta limpieza visual. Ideales para recepciones, consultorios, oficinas y locales comerciales que buscan una imagen moderna y duradera.",
    puntos: [
      "Corte láser de alta precisión en varios espesores",
      "Instalación con dilatadores de acero inoxidable o adhesivo estructural",
      "Opción con retroiluminación LED oculta",
    ],
    imagen: acrilicoImg,
    mensajeWa:
      "Hola MT Rótulos, me interesa cotizar un Rótulo en Acrílico. ¿Me pueden asesorar con medidas y precios?",
  },
  {
    id: "cajas-luz",
    titulo: "Cajas de Luz LED",
    categoria: "Visibilidad 24/7",
    descripcion:
      "Publicidad luminosa diseñada para destacar tu marca tanto de día como de noche, asegurando lectura clara a larga distancia en calles y centros comerciales.",
    puntos: [
      "Módulos LED de alto brillo y bajo consumo eléctrico",
      "Frente en acrílico opalino o lona tensada traslúcida",
      "Estructura sellada resistente a lluvia y sol",
    ],
    imagen: cajasImg,
    mensajeWa:
      "Hola MT Rótulos, quisiera cotizar una Caja de Luz LED para mi negocio.",
  },
  {
    id: "letras-3d",
    titulo: "Letras Corpóreas 3D",
    categoria: "Alto Impacto Arquitectónico",
    descripcion:
      "Letras y logotipos con relieve real que aportan jerarquía, elegancia y presencia profesional en fachadas principales y paredes corporativas.",
    puntos: [
      "Fabricación en acrílico, acero inoxidable, aluminio o PVC",
      "Iluminación frontal, efecto halo (retroiluminada) o sin luz",
      "Pintura automotriz y acabados resistentes a la intemperie",
    ],
    imagen: letrasImg,
    mensajeWa:
      "Hola MT Rótulos, me gustaría cotizar Letras Corpóreas 3D para mi marca.",
  },
  {
    id: "neon-led",
    titulo: "LED y Neón Flex",
    categoria: "Estilo Moderno & Decorativo",
    descripcion:
      "Iluminación vibrante y llamativa que transforma paredes, cafeterías, estudios y puntos de venta en espacios memorables y fotogénicos.",
    puntos: [
      "Manguera Neón LED flexible de larga vida útil (sin gas ni vidrio frágil)",
      "Base en acrílico transparente contorneado o negro mate",
      "Amplia variedad de colores cálidos, fríos y RGB",
    ],
    imagen: neonImg,
    mensajeWa:
      "Hola MT Rótulos, quiero cotizar un letrero en Neón LED personalizado.",
  },
  {
    id: "vinilos",
    titulo: "Vinilos y Gráficos",
    categoria: "Vitrinas, Paredes y Flotas",
    descripcion:
      "Soluciones versátiles para señalética interna, privacidad en mamparas de vidrio, promoción en vitrinas y rotulación vehicular.",
    puntos: [
      "Vinilo impreso en alta resolución con laminado protector UV",
      "Vinilo de corte, microperforado y efecto sandblasting (esmerilado)",
      "Aplicación limpia sin burbujas por técnicos especializados",
    ],
    imagen: viniloImg,
    mensajeWa:
      "Hola MT Rótulos, necesito información y cotización para rotulación en Vinilo.",
  },
  {
    id: "estructuras",
    titulo: "Estructuras Metálicas",
    categoria: "Soporte y Gran Formato",
    descripcion:
      "Ingeniería y armado estructural para tótems publicitarios, bastidores de fachada y rótulos de gran formato que requieren máxima seguridad.",
    puntos: [
      "Perfilería metálica galvanizada con tratamiento anticorrosivo",
      "Revestimiento en panel de aluminio compuesto (ACM)",
      "Cálculo de anclaje seguro según altura y exposición al viento",
    ],
    imagen: estructuraImg,
    mensajeWa:
      "Hola MT Rótulos, requiero asesoría para una Estructura Metálica / Tótem publicitario.",
  },
];

const COMPLEMENTARIOS = [
  {
    icon: <FaCompass />,
    titulo: "Asesoría personalizada",
    desc: "Analizamos tu fachada, distancia de lectura y presupuesto para recomendarte el material óptimo.",
  },
  {
    icon: <FaDesktop />,
    titulo: "Diseño y fotomontaje",
    desc: "Preparamos una vista previa digital sobre una foto real de tu local antes de iniciar fabricación.",
  },
  {
    icon: <FaTools />,
    titulo: "Instalación profesional",
    desc: "Montaje seguro en altura o interior con conexiones eléctricas ordenadas y protegidas.",
  },
  {
    icon: <FaWrench />,
    titulo: "Mantenimiento preventivo",
    desc: "Limpieza técnica, revisión de fuentes de poder y cambio de módulos LED para alargar su vida útil.",
  },
  {
    icon: <FaSyncAlt />,
    titulo: "Renovación de rótulos",
    desc: "Actualizamos estructuras existentes cambiando frentes deteriorados o migrando tubos antiguos a LED.",
  },
  {
    icon: <FaPaintRoller />,
    titulo: "Actualización de imagen",
    desc: "Adaptamos tu nueva identidad de marca o logotipo en toda la señalética de tu negocio.",
  },
];

function Services() {
  return (
    <motion.div
      className="services-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO SERVICIOS */}
      <section className="services-hero">
        <div className="services-hero-glow" />
        <div className="container services-hero-content">
          <span className="services-badge">Soluciones Integrales</span>
          <h1>Nuestros Servicios</h1>
          <p>
            Diseñamos, fabricamos e instalamos rótulos publicitarios e
            iluminación arquitectónica a la medida de tu negocio.
          </p>

          {/* Navegación rápida por tipo de rótulo */}
          <nav className="services-quick-nav" aria-label="Tipos de rótulos">
            {SERVICIOS_DETALLE.map((item) => (
              <a key={item.id} href={`#${item.id}`} className="quick-pill">
                {item.titulo}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 2. SERVICIOS DETALLADOS */}
      <section className="services-detail-section">
        <div className="container">
          <div className="services-heading">
            <span className="section-tag">Fabricación a Medida</span>
            <h2>Especialidades en rotulación</h2>
            <p>
              Cada proyecto se fabrica con materiales certificados y acabados
              pensados para maximizar la visibilidad de tu marca.
            </p>
          </div>

          <div className="services-list">
            {SERVICIOS_DETALLE.map((servicio, index) => (
              <article
                id={servicio.id}
                key={servicio.id}
                className={`service-row ${index % 2 !== 0 ? "reverse" : ""}`}
              >
                <div className="service-media">
                  <img
                    src={servicio.imagen}
                    alt={servicio.titulo}
                    loading="lazy"
                  />
                  <span className="service-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="service-info">
                  <span className="service-category">{servicio.categoria}</span>
                  <h3>{servicio.titulo}</h3>
                  <p className="service-desc">{servicio.descripcion}</p>

                  <ul className="service-specs">
                    {servicio.puntos.map((punto, i) => (
                      <li key={i}>
                        <FaCheckCircle className="spec-icon" />
                        <span>{punto}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={`${WHATSAPP_BASE}${encodeURIComponent(servicio.mensajeWa)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="service-wa-btn"
                  >
                    <FaWhatsapp size={18} /> Cotizar {servicio.titulo}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SERVICIOS COMPLEMENTARIOS */}
      <section className="services-extra-section">
        <div className="container">
          <div className="services-heading light">
            <span className="services-badge">Soporte Completo</span>
            <h2>Servicios complementarios</h2>
            <p>
              Te acompañamos en cada etapa para que no tengas que preocuparte por
              aspectos técnicos ni de montaje.
            </p>
          </div>

          <div className="extra-grid">
            {COMPLEMENTARIOS.map((item, idx) => (
              <div className="extra-card" key={idx}>
                <div className="extra-icon">{item.icon}</div>
                <h3>{item.titulo}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA FINAL */}
      <section className="services-cta-section">
        <div className="container">
          <div className="services-cta-box">
            <div className="services-cta-text">
              <h2>¿No sabes qué tipo de rótulo le conviene más a tu local?</h2>
              <p>
                Envíanos una foto de tu fachada o las medidas aproximadas y te
                recomendamos la mejor opción según tu presupuesto.
              </p>
            </div>
            <div className="services-cta-actions">
              <Link to="/contacto" className="btn-amber">
                Solicitar cotización <FaArrowRight />
              </Link>
              <a
                href={`${WHATSAPP_BASE}${encodeURIComponent(
                  "Hola MT Rótulos, quisiera recibir asesoría para elegir el mejor rótulo para mi negocio."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <FaWhatsapp size={20} /> Asesoría por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default Services;