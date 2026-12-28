import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { processSteps } from "../../data/content";

export function Process() {
  return (
    <section id="proceso" className="section bg-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Cómo trabajamos"
          title="De tu necesidad a una solución en marcha"
          description="Un proceso claro en cinco etapas para que sepas qué esperar en cada momento del proyecto."
        />

        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.step} delay={i * 80} as="li">
                <div className="relative h-full rounded-2xl border border-slate-200 bg-surface-alt p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-turquoise px-3 py-0.5 text-xs font-bold text-navy">
                    Paso {step.step}
                  </span>
                  <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-navy text-turquoise">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
