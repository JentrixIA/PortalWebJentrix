import type { LucideIcon } from "lucide-react";
import {
  Search,
  ClipboardList,
  Hammer,
  Rocket,
  LifeBuoy,
  Wallet,
  Scaling,
  HeartHandshake,
  Plug,
  ShieldCheck,
  RefreshCw,
  Target,
} from "lucide-react";

/** Etapas de "Cómo trabajamos". */
export interface ProcessStep {
  step: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    icon: Search,
    title: "Diagnóstico",
    description: "Conocemos tu negocio, tus procesos y sus necesidades reales.",
  },
  {
    step: 2,
    icon: ClipboardList,
    title: "Propuesta",
    description: "Definimos la solución tecnológica más adecuada y su alcance.",
  },
  {
    step: 3,
    icon: Hammer,
    title: "Implementación",
    description: "Desarrollamos y configuramos la solución por etapas.",
  },
  {
    step: 4,
    icon: Rocket,
    title: "Puesta en marcha",
    description: "Realizamos pruebas, ajustes y capacitamos a tu equipo.",
  },
  {
    step: 5,
    icon: LifeBuoy,
    title: "Acompañamiento",
    description: "Brindamos soporte, mantenimiento y mejoras continuas.",
  },
];

/** Diferenciadores "Por qué elegirnos". */
export interface Differentiator {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const differentiators: Differentiator[] = [
  {
    icon: Wallet,
    title: "Soluciones accesibles",
    description: "Tecnología al alcance de pequeños y medianos negocios.",
  },
  {
    icon: Scaling,
    title: "Tecnología escalable",
    description: "Crece sin rehacer todo: sumamos usuarios y funciones.",
  },
  {
    icon: HeartHandshake,
    title: "Atención personalizada",
    description: "Trato directo y soluciones pensadas para tu caso.",
  },
  {
    icon: Plug,
    title: "Integración de plataformas",
    description: "Conectamos tus herramientas para que los datos fluyan.",
  },
  {
    icon: ShieldCheck,
    title: "Infraestructura segura",
    description: "Entornos confiables con buenas prácticas de seguridad.",
  },
  {
    icon: RefreshCw,
    title: "Acompañamiento continuo",
    description: "Seguimos contigo después de la implementación.",
  },
  {
    icon: Target,
    title: "Enfoque en resultados",
    description: "Medimos impacto real en la eficiencia de tu operación.",
  },
];

/** Preguntas frecuentes. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    question: "¿Qué tipo de negocios pueden utilizar sus soluciones?",
    answer:
      "Trabajamos principalmente con pequeños y medianos negocios, emprendedores y empresas que buscan digitalizar sus operaciones: comercios, distribuidoras, servicios y más. Adaptamos la solución al tamaño y rubro de cada cliente.",
  },
  {
    question: "¿Los sistemas funcionan desde cualquier dispositivo?",
    answer:
      "Sí. Nuestras soluciones son web y responsive, por lo que funcionan desde computadoras, tablets y celulares con conexión a internet, sin necesidad de instalaciones complejas.",
  },
  {
    question: "¿Puedo contratar solamente un sistema de inventario?",
    answer:
      "Claro. Puedes empezar por el módulo que más necesites, como inventarios, y luego sumar ventas, compras o clientes a medida que tu negocio lo requiera.",
  },
  {
    question: "¿Puedo solicitar un software personalizado?",
    answer:
      "Sí. Además de nuestros productos, desarrollamos software a medida construido alrededor de tus procesos específicos cuando una solución estándar no es suficiente.",
  },
  {
    question: "¿Ofrecen planes mensuales?",
    answer:
      "Nuestros productos de software están pensados para planes de suscripción mensual o anual. Coordinamos contigo el plan que mejor se ajuste a tu operación.",
  },
  {
    question: "¿Pueden integrar mi sistema con WhatsApp?",
    answer:
      "Sí. Implementamos atención automatizada e integraciones mediante la WhatsApp Business API oficial, conectándola con tus sistemas de ventas e inventario.",
  },
  {
    question: "¿También administran infraestructura AWS?",
    answer:
      "Sí. Diseñamos, migramos y administramos infraestructura en AWS, incluyendo optimización de costos, backups, monitoreo y recuperación.",
  },
  {
    question: "¿Ofrecen soporte técnico después de implementar una solución?",
    answer:
      "Sí. El acompañamiento es parte de nuestra forma de trabajar: brindamos soporte, mantenimiento y mejoras continuas luego de la puesta en marcha.",
  },
];

/** Funcionalidades destacadas de la sección WhatsApp + IA. */
export const whatsappFeatures: string[] = [
  "Respuestas automáticas a preguntas frecuentes",
  "Atención 24/7 mediante agentes automatizados",
  "Derivación a un asesor humano cuando se necesita",
  "Consulta de información empresarial",
  "Notificaciones automáticas",
  "Integración con sistemas de inventario y ventas",
];

/** Opciones del campo "Servicio de interés" del formulario de contacto. */
export const interestOptions: string[] = [
  "Sistema de inventarios",
  "Ventas y facturación electrónica",
  "Gestión de compras",
  "Gestión de clientes",
  "Reportes y dashboards",
  "Software a medida",
  "Cloud & AWS",
  "Monitoreo y observabilidad",
  "Inteligencia artificial",
  "Automatización e integraciones (WhatsApp)",
  "Otro / No estoy seguro",
];
