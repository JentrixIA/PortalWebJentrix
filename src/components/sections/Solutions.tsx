import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { solutions } from "../../data/solutions";
import { whatsappLink } from "../../data/site";

export function Solutions() {
  return (
    <section id="soluciones" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Soluciones de software"
          title="Todo lo que necesitas para gestionar tu negocio"
          description="Sistemas listos para usar con planes de suscripción, pensados para crecer contigo. Empieza por el módulo que necesites y suma los demás cuando quieras."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((sol, i) => {
            const Icon = sol.icon;
            return (
              <Reveal key={sol.slug} delay={(i % 3) * 90}>
                <article className="card flex h-full flex-col">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy text-turquoise">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy">
                    {sol.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {sol.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {sol.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-ink"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-turquoise"
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  {sol.note && (
                    <p className="mt-4 rounded-lg bg-surface-alt p-3 text-xs leading-relaxed text-ink-soft">
                      {sol.note}
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <a
                      href={whatsappLink(
                        `Hola NebulaTech, quiero conocer la solución de ${sol.name}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-600 transition-colors hover:text-navy"
                    >
                      Conocer solución
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 text-center" delay={120}>
          <Link to="/#contacto" className="btn-navy">
            Solicitar una demostración
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
