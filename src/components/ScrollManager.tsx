import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Gestiona el scroll al cambiar de ruta:
 * - Si la URL tiene hash (#seccion), desplaza suavemente a ese elemento.
 * - Si no hay hash, sube al inicio de la página.
 *
 * Se coloca una sola vez dentro del Router.
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Esperar al render de la sección destino.
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        window.scrollTo({ top: 0 });
      });
      return;
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);

  return null;
}
