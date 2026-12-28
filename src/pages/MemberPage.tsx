import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Briefcase,
  Award,
  Trophy,
  FolderGit2,
  Linkedin,
  Github,
  Globe,
  MessageCircle,
} from "lucide-react";
import { Seo } from "../components/ui/Seo";
import { Reveal } from "../components/ui/Reveal";
import { Avatar } from "../components/ui/Avatar";
import { DemoNotice } from "../components/ui/DemoNotice";
import { CertBadge } from "../components/team/CertBadge";
import { getMemberById, teamIsDemo } from "../data/team";
import { whatsappLink } from "../data/site";
import { NotFoundPage } from "./NotFoundPage";

export function MemberPage() {
  const { slug } = useParams<{ slug: string }>();
  const member = slug ? getMemberById(slug) : undefined;

  if (!member) {
    return <NotFoundPage />;
  }

  const links = [
    member.links.linkedin && { href: member.links.linkedin, Icon: Linkedin, label: "LinkedIn" },
    member.links.github && { href: member.links.github, Icon: Github, label: "GitHub" },
    member.links.website && { href: member.links.website, Icon: Globe, label: "Sitio web" },
  ].filter(Boolean) as Array<{ href: string; Icon: typeof Linkedin; label: string }>;

  return (
    <>
      <Seo
        title={`${member.name} · ${member.role}`}
        description={member.shortBio}
      />

      {/* Encabezado del perfil */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-turquoise/20 blur-3xl"
        />
        <div className="container-page relative py-14 lg:py-20">
          <Link
            to="/equipo"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-steel-100 transition-colors hover:text-turquoise"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al equipo
          </Link>

          <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Avatar name={member.name} photo={member.photo} size="xl" />
            <div>
              <h1 className="heading-lg text-white">{member.name}</h1>
              <p className="mt-1 text-lg font-semibold text-turquoise">
                {member.role}
              </p>
              <p className="text-sm text-steel-100">{member.specialty}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {links.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/5 text-steel-100 transition-colors hover:border-turquoise/60 hover:text-turquoise"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
                <a
                  href={whatsappLink(
                    `Hola NebulaTech, me interesa el perfil de ${member.name} (${member.role}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Consultar por este perfil
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-surface">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          {/* Columna principal */}
          <div className="space-y-10 lg:col-span-2">
            {teamIsDemo && (
              <Reveal>
                <DemoNotice />
              </Reveal>
            )}

            <Reveal>
              <ProfileBlock icon={Briefcase} title="Presentación">
                <p className="text-sm leading-relaxed text-ink-soft">
                  {member.bio}
                </p>
              </ProfileBlock>
            </Reveal>

            <Reveal delay={60}>
              <ProfileBlock icon={Briefcase} title="Experiencia y trayectoria">
                <ol className="space-y-5 border-l border-slate-200 pl-5">
                  {member.experience.map((exp, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[23px] top-1.5 h-2.5 w-2.5 rounded-full bg-turquoise ring-4 ring-surface" />
                      <p className="text-sm font-bold text-navy">{exp.role}</p>
                      <p className="text-xs font-medium text-steel-600">
                        {exp.organization} · {exp.period}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {exp.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </ProfileBlock>
            </Reveal>

            <Reveal delay={60}>
              <ProfileBlock icon={FolderGit2} title="Proyectos destacados">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {member.projects.map((p) => (
                    <li
                      key={p}
                      className="rounded-xl border border-slate-200 bg-white p-3 text-sm text-ink"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </ProfileBlock>
            </Reveal>

            <Reveal delay={60}>
              <ProfileBlock icon={Trophy} title="Reconocimientos y logros">
                <ul className="space-y-3">
                  {member.achievements.map((a) => (
                    <li
                      key={a.title}
                      className="rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <p className="text-sm font-bold text-navy">{a.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                        {a.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </ProfileBlock>
            </Reveal>
          </div>

          {/* Columna lateral */}
          <aside className="space-y-8">
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <h2 className="text-sm font-bold uppercase tracking-wider text-navy">
                  Áreas de experiencia
                </h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {member.specialties.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-surface-alt px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <div>
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-navy">
                  <Award className="h-4 w-4 text-turquoise" aria-hidden="true" />
                  Certificaciones
                </h2>
                <div className="mt-4 space-y-3">
                  {member.certifications.map((c) => (
                    <CertBadge key={c.name} cert={c} />
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}

function ProfileBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Briefcase;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="flex items-center gap-2 text-lg font-bold text-navy">
        <Icon className="h-5 w-5 text-turquoise" aria-hidden="true" />
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}
