import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowUp,
} from "react-icons/fa";
import logo from "../assets/logo.png";
import "./Footer.css";

const WHATSAPP_URL =
  "https://wa.me/593959432586?text=Hola%20MT%20Rótulos,%20quiero%20cotizar%20un%20rótulo.";

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* COLUMNA 1: MARCA Y REDES */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo-link">
            <img src={logo} alt="MT Rótulos" />
            <div className="footer-brand-text">
              <span className="footer-brand-name">MT Rótulos</span>
              <span className="footer-brand-tagline">
                Publicidad & Iluminación
              </span>
            </div>
          </Link>

          <p className="footer-desc">
            Diseño, fabricación e instalación de rótulos luminosos, letras 3D y
            publicidad visual de alto impacto para negocios en todo el Ecuador.
          </p>

          <div className="footer-social">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook MT Rótulos"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram MT Rótulos"
            >
              <FaInstagram />
            </a>
            <a
              href="mailto:marco.t3471@gmail.com"
              aria-label="Correo electrónico"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* COLUMNA 2: NAVEGACIÓN */}
        <div className="footer-col">
          <h4>Navegación</h4>
          <ul>
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/nosotros">Nosotros</Link>
            </li>
            <li>
              <Link to="/servicios">Servicios</Link>
            </li>
            <li>
              <Link to="/catalogo">Catálogo</Link>
            </li>
            <li>
              <Link to="/contacto">Contacto</Link>
            </li>
          </ul>
        </div>

        {/* COLUMNA 3: ESPECIALIDADES */}
        <div className="footer-col">
          <h4>Especialidades</h4>
          <ul>
            <li>
              <a href="/servicios#acrilico">Rótulos en Acrílico</a>
            </li>
            <li>
              <a href="/servicios#cajas-luz">Cajas de Luz LED</a>
            </li>
            <li>
              <a href="/servicios#letras-3d">Letras Corpóreas 3D</a>
            </li>
            <li>
              <a href="/servicios#neon-led">LED y Neón Flex</a>
            </li>
            <li>
              <a href="/servicios#vinilos">Vinilos y Estructuras</a>
            </li>
          </ul>
        </div>

        {/* COLUMNA 4: CONTACTO DIRECTO */}
        <div className="footer-contact">
          <h4>Contáctanos</h4>

          <div className="footer-contact-info">
            <p>
              <FaMapMarkerAlt className="footer-icon" />
              <span>Quito, Ecuador — Cobertura nacional</span>
            </p>
            <a href="mailto:marco.t3471@gmail.com">
              <FaEnvelope className="footer-icon" />
              <span>marco.t3471@gmail.com</span>
            </a>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp-btn"
          >
            <FaWhatsapp size={19} /> Cotizar por WhatsApp
          </a>
        </div>
      </div>

      {/* BARRA INFERIOR */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {currentYear} MT Rótulos · Todos los derechos reservados.</p>

          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Volver arriba"
          >
            Subir <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;