import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  ReceiptText,
  ShoppingCart,
  Users,
  BarChart3,
  Code2,
} from "lucide-react";

/**
 * Productos de software (modelo de suscripción).
 * Pensado para que cada solución pueda tener su propia página comercial
 * en el futuro, usando `slug` como ruta (ej. /soluciones/inventarios).
 */
export interface Solution {
  slug: string;
  icon: LucideIcon;
  name: string;
  summary: string;
  features: string[];
  /** Nota contextual opcional (ej. normativa) */
  note?: string;
}

export const solutions: Solution[] = [
  {
    slug: "inventarios",
    icon: Boxes,
    name: "Gestión de inventarios",
    summary:
      "Controla productos, existencias y movimientos con alertas de stock en tiempo real.",
    features: [
      "Entradas y salidas de mercadería",
      "Alertas de stock mínimo",
      "Kardex y trazabilidad",
      "Multi-almacén",
    ],
  },
  {
    slug: "ventas-facturacion",
    icon: ReceiptText,
    name: "Ventas y facturación",
    summary:
      "Gestiona ventas y comprobantes de pago con una base lista para facturación electrónica.",
    features: [
      "Punto de venta y cotizaciones",
      "Boletas y facturas electrónicas",
      "Control de caja y pagos",
      "Preparado para integración con SUNAT",
    ],
    note: "Diseñado para el contexto normativo peruano, con integración futura a SUNAT mediante proveedores o mecanismos autorizados (OSE/PSE).",
  },
  {
    slug: "compras",
    icon: ShoppingCart,
    name: "Gestión de compras",
    summary:
      "Administra proveedores, órdenes de compra y el registro de tus adquisiciones.",
    features: [
      "Catálogo de proveedores",
      "Órdenes de compra",
      "Recepción de mercadería",
      "Historial de adquisiciones",
    ],
  },
  {
    slug: "clientes",
    icon: Users,
    name: "Gestión de clientes",
    summary:
      "Organiza la información de tus clientes, su historial y el seguimiento comercial.",
    features: [
      "Ficha de cliente",
      "Historial de compras",
      "Seguimiento de oportunidades",
      "Segmentación básica",
    ],
  },
  {
    slug: "reportes-dashboards",
    icon: BarChart3,
    name: "Reportes y dashboards",
    summary:
      "Visualiza indicadores de ventas, inventario, ingresos y rendimiento del negocio.",
    features: [
      "Dashboards en tiempo real",
      "Indicadores clave (KPIs)",
      "Exportación de reportes",
      "Comparativas por periodo",
    ],
  },
  {
    slug: "software-a-medida",
    icon: Code2,
    name: "Software a medida",
    summary:
      "Desarrollamos sistemas adaptados a los procesos específicos de cada empresa.",
    features: [
      "Análisis de procesos",
      "Desarrollo personalizado",
      "Integración con tus sistemas",
      "Escalable y mantenible",
    ],
  },
];
