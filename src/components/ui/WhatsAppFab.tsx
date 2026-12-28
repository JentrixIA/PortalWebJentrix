import { MessageCircle } from "lucide-react";
import { whatsappLink } from "../../data/site";

/** Botón flotante persistente para iniciar conversación por WhatsApp. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-turquoise px-4 py-3 font-semibold text-navy shadow-soft-lg transition-all hover:bg-turquoise-400 hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-turquoise focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span className="hidden text-sm sm:inline">WhatsApp</span>
    </a>
  );
}
