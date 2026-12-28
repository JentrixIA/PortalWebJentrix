import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "../ui/Logo";
import { mainNav } from "../../data/navigation";
import { whatsappLink } from "../../data/site";
import { cn } from "../../lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Cerrar el menú móvil al navegar.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  // Bloquear scroll del body con el menú móvil abierto.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-navy/90 backdrop-blur-md shadow-soft"
          : "bg-navy/70 backdrop-blur-sm"
      )}
    >
      <nav
        className="container-page flex h-16 items-center justify-between gap-4 lg:h-20"
        aria-label="Navegación principal"
      >
        <Link to="/" aria-label="Ir al inicio" className="shrink-0">
          <Logo tone="light" />
        </Link>

        {/* Navegación desktop */}
        <ul className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="rounded-lg px-3 py-2 text-sm font-medium text-steel-100 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Solicitar asesoría
          </a>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg p-2 text-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Menú móvil */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden overflow-hidden border-t border-white/10 bg-navy transition-[max-height,opacity] duration-300",
          open ? "max-h-[85vh] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {mainNav.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-lg px-3 py-3 text-base font-medium text-steel-100 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Solicitar asesoría
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
