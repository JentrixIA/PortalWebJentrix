/** Enlaces del menú principal. Las anclas (#id) resuelven a secciones del Home. */
export interface NavItem {
  label: string;
  /** Ruta absoluta (ej. "/equipo") o ancla hacia el home (ej. "/#nosotros") */
  to: string;
}

export const mainNav: NavItem[] = [
  { label: "Inicio", to: "/#inicio" },
  { label: "Nosotros", to: "/#nosotros" },
  { label: "Nuestro equipo", to: "/equipo" },
  { label: "Soluciones", to: "/#soluciones" },
  { label: "Servicios", to: "/#servicios" },
  { label: "Cómo trabajamos", to: "/#proceso" },
  { label: "Contacto", to: "/#contacto" },
];

/** Enlaces legales / secundarios del footer. */
export const legalNav: NavItem[] = [
  { label: "Política de privacidad", to: "/privacidad" },
  { label: "Términos y condiciones", to: "/terminos" },
];
