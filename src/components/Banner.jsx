import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import "./Banner.css";

import banner1 from "../assets/rotulo.jpeg";
import banner2 from "../assets/rotulo2.jpg";
import banner3 from "../assets/rotulo3.jpg";

const SLIDES = [
  {
    img: banner1,
    badge: "Acabados de Alta Precisión",
    title: "Rótulos en Acrílico",
    highlight: "Imagen limpia y profesional",
    text: "Ideales para oficinas, locales comerciales y recepciones que buscan proyectar elegancia y confianza.",
  },
  {
    img: banner2,
    badge: "Visibilidad 24/7",
    title: "Cajas de Luz LED",
    highlight: "Destaca de día y de noche",
    text: "Publicidad iluminada de alto impacto y bajo consumo que atrae miradas incluso a larga distancia.",
  },
  {
    img: banner3,
    badge: "Arquitectura Visual",
    title: "Letras Corpóreas 3D",
    highlight: "Presencia y volumen real",
    text: "Soluciones volumétricas en acero, acrílico o PVC para marcas que quieren dominar su fachada.",
  },
  {
    img: banner1,
    badge: "Tendencia y Estilo",
    title: "LED y Neón Flex",
    highlight: "Iluminación moderna y llamativa",
    text: "Diseños personalizados con luz vibrante y gran durabilidad para interiores y puntos de venta.",
  },
];

const WHATSAPP_URL =
  "https://wa.me/593959432586?text=Hola%20MT%20Rótulos,%20quiero%20cotizar%20un%20rótulo.%20Me%20gustaría%20recibir%20asesoría%20sobre%20diseño,%20tamaño%20y%20precio.";

function Banner() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  const slide = SLIDES[current];

  return (
    <section
      className="banner-rotulos"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* IMAGEN DE FONDO CON TRANSICIÓN */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          className="banner-bg"
          style={{ backgroundImage: `url(${slide.img})` }}
          initial={{ opacity: 0.3, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      </AnimatePresence>

      {/* CAPAS DE CONTRASTE Y AMBIENTE */}
      <div className="banner-overlay" />
      <div className="banner-glow" />

      {/* REDES SOCIALES LATERALES */}
      <aside className="banner-social" aria-label="Redes sociales de MT Rótulos">
        <a
          href="https://facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          title="Facebook"
        >
          <FaFacebookF />
        </a>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          title="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp"
        >
          <FaWhatsapp />
        </a>
        <Link to="/contacto" aria-label="Correo y contacto" title="Contacto">
          <FaEnvelope />
        </Link>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <div className="banner-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            className="banner-content"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span className="banner-badge">{slide.badge}</span>

            <h1 className="banner-title">
              {slide.title}
              <span className="banner-highlight">{slide.highlight}</span>
            </h1>

            <p className="banner-text">{slide.text}</p>

            <div className="banner-actions">
              <Link to="/catalogo" className="banner-btn-primary">
                Ver catálogo <FaArrowRight />
              </Link>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="banner-btn-whatsapp"
              >
                <FaWhatsapp size={20} /> Cotizar por WhatsApp
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CONTROLES INFERIORES (FLECHAS + INDICADORES) */}
      <div className="banner-controls">
        <div className="banner-dots" role="tablist" aria-label="Diapositivas">
          {SLIDES.map((item, i) => (
            <button
              key={i}
              type="button"
              className={`banner-dot ${i === current ? "active" : ""}`}
              onClick={() => setCurrent(i)}
              aria-label={`Ir a ${item.title}`}
            />
          ))}
        </div>

        <div className="banner-arrows">
          <button
            type="button"
            className="arrow-btn"
            onClick={prevSlide}
            aria-label="Anterior"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            className="arrow-btn"
            onClick={nextSlide}
            aria-label="Siguiente"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Banner;