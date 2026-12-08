import { useState, useRef, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import logo from "../assets/logo.png";
import "./Navbar.css";

const NAV_LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Servicios" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/contacto", label: "Contacto" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setOpen(false);

  // Cerrar al hacer clic fuera del navbar
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (open && navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  // Cerrar menú móvil si se agranda la pantalla
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900 && open) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [open]);

  return (
    <header className="navbar-wrapper" ref={navRef}>
      <nav className="navbar">
        {/* MARCA / LOGO */}
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <img src={logo} alt="MT Rótulos" />
          <div className="brand-text">
            <span className="brand-name">MT Rótulos</span>
            <span className="brand-tagline">Publicidad & Iluminación</span>
          </div>
        </Link>

        {/* ENLACES PRINCIPALES (DESKTOP) */}
        <ul className="navbar-links">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ACCIONES DERECHA (WHATSAPP + HAMBURGUESA MÓVIL) */}
        <div className="navbar-actions">
          <a
            href="https://wa.me/593999999999?text=Hola%20MT%20Rótulos,%20quisiera%20solicitar%20una%20cotización"
            target="_blank"
            rel="noopener noreferrer"
            className="navbar-whatsapp"
            aria-label="Contactar por WhatsApp"
          >
            <FaWhatsapp className="wa-icon" />
            <span>Cotizar</span>
          </a>

          <button
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </nav>

      {/* MENÚ DESPLEGABLE MÓVIL */}
      <div className={`mobile-drawer ${open ? "open" : ""}`}>
        <ul className="mobile-links">
          {NAV_LINKS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive ? "mobile-link active" : "mobile-link"
                }
                onClick={closeMenu}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

export default Navbar;