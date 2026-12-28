import { cn } from "../../lib/cn";
import { site } from "../../data/site";

interface LogoProps {
  /** Tono del texto: en fondos oscuros usar "light". */
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Logotipo temporal de la marca (marca denominativa + isotipo).
 * Reemplazable por un SVG definitivo sin cambiar el resto del sitio.
 */
export function Logo({ tone = "dark", className }: LogoProps) {
  const isLight = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className="relative grid h-9 w-9 place-items-center rounded-xl bg-navy shadow-soft ring-1 ring-turquoise/40"
      >
        <span className="absolute inset-0 rounded-xl bg-navy-steel opacity-80" />
        <span className="relative text-base font-extrabold leading-none text-turquoise">
          J
        </span>
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-turquoise ring-2 ring-white/90" />
      </span>
      <span
        className={cn(
          "text-lg font-extrabold tracking-tight",
          isLight ? "text-white" : "text-navy"
        )}
      >
        Jentrix<span className="text-turquoise"> Solutions</span>
      </span>
      <span className="sr-only">{site.brand.name}</span>
    </span>
  );
}
