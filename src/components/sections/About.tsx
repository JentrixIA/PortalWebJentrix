import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";

const highlights = [
  "Soluciones accesibles y escalables",
  "Tecnología adaptada a cada negocio",
  "Acompañamiento técnico cercano",
  "Innovación y mejora continua",
];

const stats = [
  { value: "2x", label: "Más agilidad operativa" },
  { value: "24/7", label: "Disponibilidad de atención" },
  { value: "100%", label: "Enfoque en tu negocio" },
];

export function About() {
  return (
    <section id="nosotros" className="section bg-surface">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <SectionHeading
          align="left"
          eyebrow="Nosotros"
          title="Tecnología pensada para hacer crecer tu negocio"
          description="Somos una empresa de soluciones tecnológicas enfocada en ayudar a pequeños y medianos negocios a digitalizar sus operaciones. Combinamos desarrollo de software, infraestructura Cloud y automatización inteligente para ofrecer herramientas que resuelvan problemas reales y acompañen el crecimiento de cada empresa."
        />

        <Reveal delay={120}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-soft"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-turquoise"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-ink">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl bg-navy p-6 text-center text-white">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-extrabold text-turquoise sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-steel-100">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
