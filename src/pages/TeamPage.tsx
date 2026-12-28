import { Link } from "react-router-dom";
import { ArrowRight, Users, Award, Rocket } from "lucide-react";
import { Seo } from "../components/ui/Seo";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Reveal } from "../components/ui/Reveal";
import { DemoNotice } from "../components/ui/DemoNotice";
import { MemberCard } from "../components/team/MemberCard";
import { CertBadge } from "../components/team/CertBadge";
import {
  teamMembers,
  milestones,
  teamCertifications,
  teamIsDemo,
} from "../data/team";
import { whatsappLink } from "../data/site";

function TeamHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:40px_40px] opacity-30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-turquoise/20 blur-3xl"
      />
      <div className="container-page relative py-20 lg:py-24">
        <div className="max-w-3xl animate-fade-up">
          <span className="eyebrow-dark">
            <Users className="h-3.5 w-3.5" aria-hidden="true" /> Nuestro equipo
          </span>
          <h1 className="heading-xl mt-5 text-white">
            El talento detrás de{" "}
            <span className="text-turquoise">nuestras soluciones</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-steel-100 sm:text-lg">
            Somos un equipo de profesionales apasionados por la tecnología,
            comprometidos con desarrollar soluciones que generen valor para
            nuestros clientes. Combinamos experiencia, conocimientos
            especializados e innovación para acompañar a las empresas en sus
            desafíos tecnológicos.
          </p>

          <div className="mt-8 flex flex-wrap gap-6">
            {[
              { icon: Users, value: `${teamMembers.length}`, label: "Especialistas" },
              { icon: Award, value: `${teamCertifications.length}`, label: "Certificaciones" },
              { icon: Rocket, value: `${milestones.length}`, label: "Hitos del equipo" },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/5 text-turquoise ring-1 ring-white/10">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xl font-extrabold text-white">{value}</p>
                  <p className="text-xs text-steel-200">{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function TeamPage() {
  return (
    <>
      <Seo
        title="Nuestro equipo"
        description="Conoce a los profesionales detrás de NebulaTech: Cloud, DevOps, IA, desarrollo, ciberseguridad y operaciones TI."
      />
      <TeamHero />

      {/* Integrantes */}
      <section className="section bg-surface">
        <div className="container-page">
          <SectionHeading
            eyebrow="Integrantes"
            title="Profesionales que hacen posible cada proyecto"
            description="Conoce a quienes podrían participar en tu proyecto, su especialidad y su respaldo técnico."
          />

          {teamIsDemo && (
            <Reveal className="mx-auto mt-6 max-w-3xl">
              <DemoNotice />
            </Reveal>
          )}

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((m, i) => (
              <Reveal key={m.id} delay={(i % 3) * 90}>
                <MemberCard member={m} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Hitos / timeline */}
      <section className="section bg-navy text-white">
        <div className="container-page">
          <SectionHeading
            tone="dark"
            eyebrow="Nuestro crecimiento, nuestros logros"
            title="Hitos que marcan nuestra trayectoria"
            description="Un recorrido por los momentos clave del equipo, en constante crecimiento."
          />

          <ol className="relative mt-14 space-y-8 before:absolute before:left-[11px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/15 sm:before:left-1/2">
            {milestones.map((m, i) => (
              <Reveal
                key={m.year + m.title}
                as="li"
                delay={i * 80}
                className={`relative sm:grid sm:grid-cols-2 sm:gap-8 ${
                  i % 2 === 0 ? "" : "sm:[&>div]:col-start-2"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 grid h-6 w-6 -translate-x-1/2 place-items-center rounded-full bg-turquoise text-[10px] font-bold text-navy ring-4 ring-navy sm:left-1/2"
                >
                  {i + 1}
                </span>
                <div className="ml-10 rounded-2xl border border-white/10 bg-white/5 p-5 sm:ml-0">
                  <span className="text-xs font-bold uppercase tracking-wider text-turquoise">
                    {m.year}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-steel-100">
                    {m.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Certificaciones del equipo */}
      <section className="section bg-surface-alt">
        <div className="container-page">
          <SectionHeading
            eyebrow="Certificaciones del equipo"
            title="Respaldo técnico verificable"
            description="Las certificaciones de nuestros especialistas respaldan la calidad de cada implementación."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {teamCertifications.map((c, i) => (
              <Reveal key={c.name + c.memberId} delay={(i % 3) * 70}>
                <CertBadge cert={c} memberName={c.memberName} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy">
        <div className="container-page py-14">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-navy-steel p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                ¿Quieres saber quién participaría en tu proyecto?
              </h2>
              <p className="mt-2 text-sm text-steel-100">
                Conversemos y te presentamos al equipo adecuado para tu
                necesidad.
              </p>
            </div>
            <div className="flex flex-shrink-0 flex-wrap gap-3">
              <a
                href={whatsappLink(
                  "Hola NebulaTech, quisiera conocer al equipo que podría apoyar mi proyecto."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Hablar con el equipo
              </a>
              <Link to="/#contacto" className="btn-ghost-light">
                Ir a contacto
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
