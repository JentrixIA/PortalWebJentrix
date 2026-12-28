import type { LucideIcon } from "lucide-react";
import { Cloud, Activity, BrainCircuit, Workflow } from "lucide-react";

/** Servicios tecnológicos organizados en cuatro categorías. */
export interface ServiceCategory {
  slug: string;
  icon: LucideIcon;
  title: string;
  description: string;
  items: string[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "cloud-aws",
    icon: Cloud,
    title: "Cloud & AWS",
    description:
      "Diseñamos, implementamos y administramos tu infraestructura en la nube con foco en costos y disponibilidad.",
    items: [
      "Diseño de arquitecturas Cloud",
      "Implementación de infraestructura en AWS",
      "Migración de servidores y aplicaciones",
      "Administración de servicios AWS",
      "Optimización de costos",
      "Backups y recuperación",
    ],
  },
  {
    slug: "monitoreo",
    icon: Activity,
    title: "Monitoreo y observabilidad",
    description:
      "Visibilidad total de tu infraestructura y aplicaciones para anticipar y resolver incidentes.",
    items: [
      "Monitoreo de servidores e infraestructura",
      "Monitoreo de aplicaciones",
      "Dashboards de rendimiento",
      "Gestión de alertas",
      "Detección de incidentes",
      "Observabilidad de entornos Cloud",
    ],
  },
  {
    slug: "inteligencia-artificial",
    icon: BrainCircuit,
    title: "Inteligencia artificial",
    description:
      "Agentes y asistentes que automatizan tareas y se integran con tus sistemas empresariales.",
    items: [
      "Desarrollo de agentes de IA",
      "Asistentes virtuales empresariales",
      "Chatbots inteligentes",
      "Automatización de tareas",
      "Integración de modelos de IA con sistemas",
    ],
  },
  {
    slug: "automatizacion",
    icon: Workflow,
    title: "Automatización e integraciones",
    description:
      "Conectamos tus plataformas y automatizamos flujos para reducir el trabajo manual.",
    items: [
      "Integración con WhatsApp Business API oficial",
      "Automatización de atención al cliente",
      "Flujos automáticos de notificaciones",
      "Integración entre plataformas",
      "Desarrollo e integración de APIs",
    ],
  },
];
