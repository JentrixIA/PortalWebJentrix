import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { serviceCategories } from "../../data/services";
import { whatsappLink } from "../../data/site";

export function Services() {
  return (
    <section id="servicios" className="section relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-steel-500/20 blur-3xl"
      />
      <div className="container-page relative">
        <SectionHeading
          tone="dark"
          eyebrow="Servicios tecnológicos"
          title="Soluciones tecnológicas para llevar tu empresa al siguiente nivel"
          description="Desde la infraestructura hasta la inteligencia artificial: servicios especializados para empresas que necesitan soluciones a medida."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {serviceCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Reveal key={cat.slug} delay={(i % 2) * 100}>
                <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-turquoise/40 hover:bg-white/[0.07]">
                  <div className="flex items-center gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-turquoise/15 text-turquoise transition-colors group-hover:bg-turquoise group-hover:text-navy">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-lg font-bold text-white">{cat.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-steel-100">
                    {cat.description}
                  </p>

                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {cat.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-steel-100"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-turquoise"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={whatsappLink(
                        `Hola NebulaTech, quiero información sobre el servicio de ${cat.title}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-turquoise transition-colors hover:text-turquoise-300"
                    >
                      Solicitar información
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
