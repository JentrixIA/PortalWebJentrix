import { cn } from "../../lib/cn";

interface AvatarProps {
  name: string;
  photo?: string;
  /** Tamaño en clases de Tailwind (w/h). */
  size?: "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  md: "h-16 w-16 text-lg",
  lg: "h-24 w-24 text-2xl",
  xl: "h-32 w-32 text-3xl",
};

function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");
}

/**
 * Muestra la foto profesional del integrante o, si no hay, sus iniciales
 * sobre un fondo corporativo. Mantiene un tratamiento visual consistente.
 */
export function Avatar({ name, photo, size = "lg", className }: AvatarProps) {
  const sized = sizeMap[size];
  if (photo) {
    return (
      <img
        src={photo}
        alt={`Fotografía de ${name}`}
        loading="lazy"
        className={cn(
          "rounded-2xl object-cover ring-2 ring-white shadow-soft",
          sized,
          className
        )}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Avatar de ${name}`}
      className={cn(
        "grid place-items-center rounded-2xl bg-navy-steel font-bold text-white ring-2 ring-white shadow-soft",
        sized,
        className
      )}
    >
      {initials(name)}
    </div>
  );
}
