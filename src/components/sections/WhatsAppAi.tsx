import { Check, MessageCircle, Bot, UserRound } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { whatsappFeatures } from "../../data/content";
import { whatsappLink } from "../../data/site";

/** Simulación visual (decorativa) de una conversación cliente ↔ asistente. */
function ChatMock() {
  const messages: Array<{ from: "bot" | "user"; text: string }> = [
    { from: "user", text: "Hola, ¿tienen stock del producto A?" },
    { from: "bot", text: "¡Hola! Sí, contamos con 24 unidades disponibles. ¿Deseas una cotización?" },
    { from: "user", text: "Sí, por favor." },
    { from: "bot", text: "Listo, te comparto la cotización. Si prefieres, te derivo con un asesor." },
  ];

  return (
    <div
      className="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white shadow-soft-lg"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3 rounded-t-2xl bg-navy px-4 py-3 text-white">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-turquoise/20 text-turquoise">
          <Bot className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold">Asistente NebulaTech</p>
          <p className="text-[11px] text-turquoise">En línea · responde al instante</p>
        </div>
      </div>

      <div className="space-y-3 bg-surface-alt px-4 py-5">
        {messages.map((m, i) => (
          <div
            key={i}
            className={m.from === "user" ? "flex justify-end" : "flex justify-start"}
          >
            <div
              className={
                m.from === "user"
                  ? "max-w-[80%] rounded-2xl rounded-tr-sm bg-turquoise px-3.5 py-2 text-sm text-navy"
                  : "max-w-[80%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-3.5 py-2 text-sm text-ink"
              }
            >
              {m.text}
            </div>
          </div>
        ))}
        <div className="flex items-center gap-2 pt-1 text-xs text-ink-soft">
          <UserRound className="h-3.5 w-3.5" />
          Derivación a asesor humano disponible
        </div>
      </div>
    </div>
  );
}

export function WhatsAppAi() {
  return (
    <section id="whatsapp" className="section bg-surface">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            align="left"
            eyebrow="WhatsApp + IA"
            title="Automatiza la atención de tus clientes con inteligencia artificial"
            description="Implementamos soluciones que permiten atender consultas, responder preguntas frecuentes, gestionar solicitudes y automatizar interacciones con tus clientes mediante WhatsApp e inteligencia artificial."
          />

          <Reveal delay={100}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {whatsappFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-turquoise/15 text-turquoise">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(
                "Hola NebulaTech, quiero automatizar la atención de mis clientes por WhatsApp."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-8"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Quiero automatizar mi atención
            </a>
          </Reveal>
        </div>

        <Reveal delay={150}>
          <ChatMock />
        </Reveal>
      </div>
    </section>
  );
}
