import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { differentiators } from "../../data/content";

export function WhyUs() {
  return (
    <section id="por-que-elegirnos" className="section bg-surface-alt">
      <div className="container-page">
        <SectionHeading
          eyebrow="Por qué elegirnos"
          title="Un socio tecnológico que se involucra en tu negocio"
          description="No solo entregamos tecnología: te acompañamos para que genere resultados reales."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => {
            const Icon = d.icon;
            return (
              <Reveal key={d.title} delay={(i % 3) * 90}>
                <article className="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-steel-50 text-steel-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-navy">{d.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                      {d.description}
                    </p>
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
