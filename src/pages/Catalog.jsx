import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaWhatsapp,
  FaExpandAlt,
  FaTimes,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import "./Catalog.css";

import rotulo1 from "../assets/rotulo.jpeg";
import rotulo2 from "../assets/rotulo2.jpg";
import rotulo3 from "../assets/rotulo3.jpg";

// Reemplaza estas importaciones con los logos reales de tus clientes cuando los tengas
import marca1 from "../assets/rotulo.jpeg";
import marca2 from "../assets/rotulo2.jpg";
import marca3 from "../assets/rotulo3.jpg";

const WHATSAPP_BASE = "https://wa.me/593959432586?text=";

const CATEGORIAS = [
  "Todos",
  "Acrílico",
  "Cajas de Luz",
  "Letras 3D",
  "Neón LED",
];

const PROYECTOS = [
  {
    id: 1,
    titulo: "Rótulo Corporativo en Acrílico",
    categoria: "Acrílico",
    material: "Acrílico cristal 8mm + dilatadores de acero",
    ubicacion: "Recepción / Oficina",
    imagen: rotulo1,
  },
  {
    id: 2,
    titulo: "Caja de Luz Exterior Alta Visibilidad",
    categoria: "Cajas de Luz",
    material: "Estructura metálica + frente acrílico + LED",
    ubicacion: "Fachada Comercial",
    imagen: rotulo2,
  },
  {
    id: 3,
    titulo: "Letras Corpóreas 3D Retroiluminadas",
    categoria: "Letras 3D",
    material: "Acero y acrílico con luz cálida indirecta",
    ubicacion: "Fachada Principal",
    imagen: rotulo3,
  },
  {
    id: 4,
    titulo: "Letrero Neón Flex Personalizado",
    categoria: "Neón LED",
    material: "Manguera Neón LED sobre base acrílica",
    ubicacion: "Interior / Local",
    imagen: rotulo1,
  },
  {
    id: 5,
    titulo: "Caja de Luz Doble Cara",
    categoria: "Cajas de Luz",
    material: "Aluminio + iluminación LED perimetral",
    ubicacion: "Vía Pública / Local",
    imagen: rotulo2,
  },
  {
    id: 6,
    titulo: "Logotipo Volumétrico en Relieve",
    categoria: "Letras 3D",
    material: "PVC de alta densidad + pintura automotriz",
    ubicacion: "Pared Interior",
    imagen: rotulo3,
  },
];

const MARCAS = [
  { id: 1, nombre: "Cliente Corporativo 1", logo: marca1 },
  { id: 2, nombre: "Local Comercial 2", logo: marca2 },
  { id: 3, nombre: "Empresa Asociada 3", logo: marca3 },
];

function Catalog() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [proyectoSeleccionado, setProyectoSeleccionado] = useState(null);

  const proyectosFiltrados =
    categoriaActiva === "Todos"
      ? PROYECTOS
      : PROYECTOS.filter((item) => item.categoria === categoriaActiva);

  return (
    <motion.div
      className="catalog-wrapper"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* 1. HERO CATÁLOGO */}
      <section className="catalog-hero">
        <div className="catalog-hero-glow" />
        <div className="container catalog-hero-content">
          <span className="catalog-badge">Portafolio Real</span>
          <h1>Catálogo de Trabajos</h1>
          <p>
            Explora proyectos reales fabricados e instalados por nuestro equipo
            en acrílico, iluminación LED, cajas de luz y letras corpóreas.
          </p>
        </div>
      </section>

      {/* 2. GALERÍA FILTRABLE */}
      <section className="catalog-gallery-section">
        <div className="container">
          {/* Barra de filtros */}
          <div
            className="catalog-filters"
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
          >
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${categoriaActiva === cat ? "active" : ""}`}
                onClick={() => setCategoriaActiva(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de proyectos */}
          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {proyectosFiltrados.map((proyecto) => {
                const mensajeWa = `Hola MT Rótulos, vi el proyecto "${proyecto.titulo}" (${proyecto.categoria}) en su catálogo y me gustaría cotizar uno similar.`;

                return (
                  <motion.article
                    layout
                    key={proyecto.id}
                    className="project-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div
                      className="project-media"
                      onClick={() => setProyectoSeleccionado(proyecto)}
                    >
                      <img
                        src={proyecto.imagen}
                        alt={proyecto.titulo}
                        loading="lazy"
                      />
                      <span className="project-tag">{proyecto.categoria}</span>
                      <button
                        type="button"
                        className="project-zoom-btn"
                        aria-label={`Ampliar ${proyecto.titulo}`}
                      >
                        <FaExpandAlt />
                      </button>
                    </div>

                    <div className="project-body">
                      <span className="project-location">
                        {proyecto.ubicacion}
                      </span>
                      <h3>{proyecto.titulo}</h3>
                      <p className="project-material">{proyecto.material}</p>

                      <div className="project-actions">
                        <a
                          href={`${WHATSAPP_BASE}${encodeURIComponent(mensajeWa)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-wa-link"
                        >
                          <FaWhatsapp size={17} /> Cotizar similar
                        </a>

                        <button
                          type="button"
                          className="project-detail-btn"
                          onClick={() => setProyectoSeleccionado(proyecto)}
                        >
                          Ver detalle
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 3. MARCAS QUE CONFÍAN EN NOSOTROS */}
      <section className="catalog-brands-section">
        <div className="container">
          <div className="catalog-heading light">
            <span className="catalog-badge">Respaldo y Confianza</span>
            <h2>Marcas que han confiado en nosotros</h2>
            <p>
              Negocios, emprendimientos y empresas que impulsaron su imagen
              visual junto a MT Rótulos.
            </p>
          </div>

          <div className="brands-grid">
            {MARCAS.map((marca) => (
              <div className="brand-card" key={marca.id}>
                <img src={marca.logo} alt={marca.nombre} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CTA PERSONALIZADO */}
      <section className="catalog-cta-section">
        <div className="container">
          <div className="catalog-cta-box">
            <div className="catalog-cta-text">
              <h2>¿Tienes un diseño propio o una idea en mente?</h2>
              <p>
                Fabricamos 100% a medida. Envíanos tu logotipo o referencia y lo
                convertimos en un rótulo real para tu negocio.
              </p>
            </div>
            <div className="catalog-cta-actions">
              <Link to="/contacto" className="btn-amber">
                Enviar mi idea <FaArrowRight />
              </Link>
              <a
                href={`${WHATSAPP_BASE}${encodeURIComponent(
                  "Hola MT Rótulos, tengo un diseño/idea para un rótulo personalizado y quisiera cotizarlo."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <FaWhatsapp size={20} /> Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* MODAL LIGHTBOX (VISTA AMPLIADA) */}
      <AnimatePresence>
        {proyectoSeleccionado && (
          <motion.div
            className="lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProyectoSeleccionado(null)}
          >
            <motion.div
              className="lightbox-modal"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setProyectoSeleccionado(null)}
                aria-label="Cerrar vista previa"
              >
                <FaTimes />
              </button>

              <div className="lightbox-media">
                <img
                  src={proyectoSeleccionado.imagen}
                  alt={proyectoSeleccionado.titulo}
                />
              </div>

              <div className="lightbox-info">
                <span className="lightbox-badge">
                  {proyectoSeleccionado.categoria}
                </span>
                <h3>{proyectoSeleccionado.titulo}</h3>

                <ul className="lightbox-specs">
                  <li>
                    <FaCheckCircle className="lb-icon" />
                    <span>
                      <strong>Especificación:</strong>{" "}
                      {proyectoSeleccionado.material}
                    </span>
                  </li>
                  <li>
                    <FaCheckCircle className="lb-icon" />
                    <span>
                      <strong>Aplicación:</strong>{" "}
                      {proyectoSeleccionado.ubicacion}
                    </span>
                  </li>
                </ul>

                <a
                  href={`${WHATSAPP_BASE}${encodeURIComponent(
                    `Hola MT Rótulos, me gustaría cotizar un rótulo similar a "${proyectoSeleccionado.titulo}".`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lightbox-wa-btn"
                >
                  <FaWhatsapp size={20} /> Solicitar cotización de este modelo
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default Catalog;