/**
 * Configuración central del sitio.
 *
 * Todos los datos de contacto, marca y redes sociales son TEMPORALES
 * y deben reemplazarse por la información real antes de publicar.
 * Centralizarlos aquí permite cambiarlos en un solo lugar.
 */

export interface SiteConfig {
  brand: {
    name: string;
    shortName: string;
    tagline: string;
  };
  contact: {
    /** Teléfono WhatsApp en formato internacional sin "+" ni espacios (ej. 51999999999) */
    whatsappNumber: string;
    /** Texto visible del teléfono */
    phoneDisplay: string;
    email: string;
    /** Ciudad / país de operación */
    location: string;
    /** Horario de atención (texto libre) */
    schedule: string;
  };
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
    x: string;
    github: string;
  };
}

export const site: SiteConfig = {
  brand: {
    name: "Jentrix Solutions",
    shortName: "Jentrix",
    tagline: "Tecnología inteligente para tu negocio",
  },
  contact: {
    // TODO: Reemplazar por el número real de WhatsApp Business
    whatsappNumber: "51999000111",
    phoneDisplay: "+51 999 000 111",
    email: "contacto@jentrixsolutions.example",
    location: "Lima, Perú",
    schedule: "Lun a Vie · 9:00 a 18:00",
  },
  social: {
    // TODO: Reemplazar por las URLs reales de las redes de la empresa
    linkedin: "https://www.linkedin.com/company/jentrixsolutions",
    instagram: "https://www.instagram.com/jentrixsolutions",
    facebook: "https://www.facebook.com/jentrixsolutions",
    x: "https://x.com/jentrixsolutions",
    github: "https://github.com/jentrixsolutions",
  },
};

/** Mensaje precargado para el enlace de WhatsApp. */
export const whatsappMessage =
  "Hola Jentrix Solutions, me gustaría recibir asesoría sobre sus soluciones tecnológicas.";

/** Construye un enlace wa.me con mensaje opcional. */
export function whatsappLink(message: string = whatsappMessage): string {
  return `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

/** Construye un enlace mailto con asunto opcional. */
export function mailtoLink(subject = "Consulta desde la web"): string {
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;
}
