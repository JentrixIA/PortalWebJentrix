import { Info } from "lucide-react";

/**
 * Aviso visible de que el contenido del equipo es demostrativo.
 * Transparencia: no presentamos certificaciones ni logros como reales.
 */
export function DemoNotice() {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-steel-200 bg-steel-50 p-3 text-xs leading-relaxed text-steel-700">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-steel-600" aria-hidden="true" />
      <span>
        Contenido demostrativo. Los perfiles, certificaciones y logros que se
        muestran son de ejemplo y se reemplazarán por la información real y
        verificable de cada integrante.
      </span>
    </div>
  );
}
