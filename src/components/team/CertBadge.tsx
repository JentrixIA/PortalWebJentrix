import { BadgeCheck, ExternalLink } from "lucide-react";
import type { Certification } from "../../data/team";
import { cn } from "../../lib/cn";

/** Colores de acento por proveedor para las insignias de certificación. */
const providerStyles: Record<string, string> = {
  AWS: "from-[#FF9900]/20 to-[#FF9900]/5 text-[#C77700]",
  Microsoft: "from-[#0078D4]/20 to-[#0078D4]/5 text-[#005BA1]",
  "Google Cloud": "from-[#4285F4]/20 to-[#4285F4]/5 text-[#2b6cd4]",
  HashiCorp: "from-[#7C3AED]/20 to-[#7C3AED]/5 text-[#5b23b8]",
  Otro: "from-steel-200 to-steel-50 text-steel-700",
};

interface CertBadgeProps {
  cert: Certification;
  /** Nombre del profesional que la obtuvo (para la vista agregada). */
  memberName?: string;
}

export function CertBadge({ cert, memberName }: CertBadgeProps) {
  const accent = providerStyles[cert.provider] ?? providerStyles.Otro;
  return (
    <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-soft-lg">
      <span
        className={cn(
          "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br font-bold",
          accent
        )}
        aria-hidden="true"
      >
        <BadgeCheck className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold leading-snug text-navy">
          {cert.name}
        </p>
        <p className="mt-0.5 text-xs text-ink-soft">
          {cert.provider} · {cert.year}
        </p>
        {memberName && (
          <p className="text-xs font-medium text-steel-600">{memberName}</p>
        )}
        {cert.validationUrl && (
          <a
            href={cert.validationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-steel-600 hover:text-navy"
          >
            Validar <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
