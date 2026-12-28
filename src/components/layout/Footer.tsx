import { Link } from "react-router-dom";
import {
  Linkedin,
  Instagram,
  Facebook,
  Github,
  Mail,
  Phone,
  MapPin,
  Clock,
} from "lucide-react";
import { Logo } from "../ui/Logo";
import { mainNav, legalNav } from "../../data/navigation";
import { serviceCategories } from "../../data/services";
import { site, mailtoLink } from "../../data/site";

const socials = [
  { label: "LinkedIn", href: site.social.linkedin, Icon: Linkedin },
  { label: "Instagram", href: site.social.instagram, Icon: Instagram },
  { label: "Facebook", href: site.social.facebook, Icon: Facebook },
  { label: "GitHub", href: site.social.github, Icon: Github },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-steel-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Marca */}
        <div className="lg:col-span-1">
          <Logo tone="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-steel-200">
            Software empresarial, infraestructura Cloud e inteligencia artificial
            para que tu negocio opere mejor y crezca con confianza.
          </p>
          <ul className="mt-5 flex items-center gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-steel-100 transition-colors hover:border-turquoise/60 hover:text-turquoise"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Navegación */}
        <nav aria-label="Enlaces del sitio">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Navegación
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-steel-200 transition-colors hover:text-turquoise"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Servicios */}
        <nav aria-label="Servicios">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Servicios
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceCategories.map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/#servicios`}
                  className="text-steel-200 transition-colors hover:text-turquoise"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contacto */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contacto
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" aria-hidden="true" />
              <a
                href={mailtoLink()}
                className="text-steel-200 transition-colors hover:text-turquoise"
              >
                {site.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" aria-hidden="true" />
              <span className="text-steel-200">{site.contact.phoneDisplay}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" aria-hidden="true" />
              <span className="text-steel-200">{site.contact.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-turquoise" aria-hidden="true" />
              <span className="text-steel-200">{site.contact.schedule}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-steel-300 sm:flex-row">
          <p>
            © {year} {site.brand.name}. Todos los derechos reservados.
          </p>
          <ul className="flex items-center gap-5">
            {legalNav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="transition-colors hover:text-turquoise"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
