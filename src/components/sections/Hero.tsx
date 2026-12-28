import { Link } from "react-router-dom";
import {
  ArrowRight,
  MessageCircle,
  TrendingUp,
  Boxes,
  Cloud,
  BrainCircuit,
  Activity,
  ShieldCheck,
} from "lucide-react";
import { whatsappLink } from "../../data/site";

/** Mini-dashboard decorativo para la composición visual del hero. */
function DashboardMock() {
  const bars = [38, 56, 44, 72, 60, 88, 68];
  return (
    <div className="relative" aria-hidden="true">
      {/* Panel principal */}
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-soft-lg backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-turquoise/90" />
          </div>
          <span className="text-xs font-medium text-steel-200">
            Panel de control
          </span>
        </div>

        {/* KPIs */}
        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Ventas", value: "S/ 48.2k" },
            { label: "Stock", value: "1,284" },
            { label: "Uptime", value: "99.9%" },
          ].map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-white/10 bg-navy/40 p-3"
            >
              <p className="text-[10px] uppercase tracking-wide text-steel-300">
                {kpi.label}
              </p>
              <p className="mt-1 text-sm font-bold text-white">{kpi.value}</p>
            </div>
          ))}
        </div>

        {/* Gráfico de barras */}
        <div className="mt-5 rounded-xl border border-white/10 bg-navy/40 p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-steel-200">
              Rendimiento mensual
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-turquoise">
              <TrendingUp className="h-3.5 w-3.5" /> +18%
            </span>
          </div>
          <div className="mt-4 flex h-24 items-end gap-2">
            {bars.map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-steel-500 to-turquoise"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Tarjetas flotantes */}
      <div className="absolute -left-4 -top-4 hidden rounded-xl border border-white/10 bg-navy/80 p-3 shadow-soft-lg backdrop-blur sm:block animate-float">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-turquoise/15 text-turquoise">
            <Cloud className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] text-steel-300">Infraestructura</p>
            <p className="text-xs font-semibold text-white">AWS operativa</p>
          </div>
        </div>
      </div>

      <div
        className="absolute -bottom-5 -right-3 hidden rounded-xl border border-white/10 bg-navy/80 p-3 shadow-soft-lg backdrop-blur sm:block animate-float"
        style={{ animationDelay: "1.5s" }}
      >
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-turquoise/15 text-turquoise">
            <BrainCircuit className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] text-steel-300">Agente IA</p>
            <p className="text-xs font-semibold text-white">Atendiendo 24/7</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const chips = [
  { icon: Boxes, label: "Gestión" },
  { icon: Cloud, label: "Cloud AWS" },
  { icon: Activity, label: "Monitoreo" },
  { icon: BrainCircuit, label: "IA" },
  { icon: ShieldCheck, label: "Seguridad" },
];

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy text-white"
    >
      {/* Fondos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-faint [background-size:40px_40px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-turquoise/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-steel-500/30 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="animate-fade-up">
          <span className="eyebrow-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
            Soluciones tecnológicas para PYMES
          </span>
          <h1 className="heading-xl mt-5 text-white">
            Impulsamos tu negocio con{" "}
            <span className="text-turquoise">tecnología inteligente</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-steel-100 sm:text-lg">
            Software empresarial, infraestructura Cloud e inteligencia artificial
            para simplificar tus operaciones, automatizar procesos y hacer crecer
            tu negocio.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/#soluciones" className="btn-primary">
              Conoce nuestras soluciones
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Hola NebulaTech, quiero hablar de mi proyecto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost-light"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Hablemos de tu proyecto
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-2.5">
            {chips.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-steel-100"
              >
                <Icon className="h-3.5 w-3.5 text-turquoise" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <DashboardMock />
        </div>
      </div>
    </section>
  );
}
