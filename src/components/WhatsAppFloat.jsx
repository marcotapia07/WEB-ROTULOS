import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppFloat.css";

const WHATSAPP_NUMBER = "593959432586";

const MENSAJES_POR_RUTA = {
  "/servicios":
    "Hola MT Rótulos, estuve revisando sus servicios y quisiera cotizar un rótulo para mi negocio.",
  "/catalogo":
    "Hola MT Rótulos, vi algunos proyectos en su catálogo y me gustaría cotizar uno similar.",
  "/contacto":
    "Hola MT Rótulos, quisiera comunicarme con un asesor para cotizar un proyecto.",
};

const MENSAJE_DEFAULT =
  "Hola MT Rótulos, quiero cotizar un rótulo. Me gustaría recibir asesoría.";

function WhatsAppFloat() {
  const { pathname } = useLocation();
  const mensaje = MENSAJES_POR_RUTA[pathname] || MENSAJE_DEFAULT;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    mensaje
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Cotizar por WhatsApp con MT Rótulos"
    >
      <div className="wa-float-icon-wrap">
        <FaWhatsapp className="wa-float-icon" />
        <span className="wa-online-dot" aria-hidden="true" />
      </div>

      <div className="wa-float-text">
        <span className="wa-float-title">Cotiza aquí</span>
        <span className="wa-float-sub">Respuesta rápida</span>
      </div>
    </a>
  );
}

export default WhatsAppFloat;