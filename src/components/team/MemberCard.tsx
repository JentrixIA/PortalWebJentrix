import { Link } from "react-router-dom";
import { ArrowRight, Award } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import type { TeamMember } from "../../data/team";

/** Tarjeta profesional de un integrante del equipo. */
export function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-steel-200 hover:shadow-soft-lg">
      <div className="flex items-center gap-4">
        <Avatar name={member.name} photo={member.photo} size="md" />
        <div>
          <h3 className="text-base font-bold text-navy">{member.name}</h3>
          <p className="text-sm font-medium text-steel-600">{member.role}</p>
          <p className="text-xs text-ink-soft">{member.specialty}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        {member.shortBio}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {member.specialties.slice(0, 3).map((s) => (
          <span
            key={s}
            className="rounded-full bg-surface-alt px-2.5 py-1 text-xs font-medium text-ink"
          >
            {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
        <Award className="h-4 w-4 text-turquoise" aria-hidden="true" />
        {member.certifications.length} certificación
        {member.certifications.length === 1 ? "" : "es"}
      </div>

      <div className="mt-auto pt-5">
        <Link
          to={`/equipo/${member.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-600 transition-colors group-hover:text-navy"
        >
          Ver perfil completo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
