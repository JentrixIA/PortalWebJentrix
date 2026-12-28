/**
 * Datos del equipo.
 *
 * IMPORTANTE: Todo el contenido de este archivo es DEMOSTRATIVO (placeholder).
 * No representa personas, certificaciones, empresas ni logros reales.
 * Debe reemplazarse por la información verificada de cada integrante antes
 * de publicar. La bandera `isDemo` permite mostrar un aviso en la interfaz.
 *
 * Para producción, estos datos pueden migrarse a un JSON, CMS o API sin
 * cambiar los componentes, ya que la UI consume estas estructuras tipadas.
 */

export interface Certification {
  name: string;
  provider: "AWS" | "Microsoft" | "Google Cloud" | "HashiCorp" | "Otro";
  year: number;
  /** URL de validación pública, cuando exista. */
  validationUrl?: string;
}

export interface ExperienceItem {
  role: string;
  /** Organización o sector (puede ser genérico para preservar privacidad). */
  organization: string;
  period: string;
  description: string;
}

export interface Achievement {
  title: string;
  description: string;
}

export interface ProfessionalLinks {
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface TeamMember {
  /** Identificador / slug para la ruta /equipo/:slug */
  id: string;
  name: string;
  role: string;
  specialty: string;
  /** URL de foto profesional. Si está vacía, se muestran iniciales. */
  photo?: string;
  shortBio: string;
  bio: string;
  specialties: string[];
  experience: ExperienceItem[];
  certifications: Certification[];
  achievements: Achievement[];
  projects: string[];
  links: ProfessionalLinks;
}

/** Marca global: el contenido del equipo es de ejemplo. */
export const teamIsDemo = true;

export const teamMembers: TeamMember[] = [
  {
    id: "ana-torres",
    name: "Ana Torres",
    role: "Cloud Architect",
    specialty: "Arquitectura Cloud & AWS",
    photo: "",
    shortBio:
      "Diseña arquitecturas Cloud escalables y seguras orientadas a eficiencia de costos.",
    bio: "Perfil demostrativo. Arquitecta de soluciones con enfoque en diseño de infraestructura en AWS, alta disponibilidad y optimización de costos para empresas en crecimiento.",
    specialties: [
      "Diseño de arquitecturas AWS",
      "Alta disponibilidad",
      "Optimización de costos",
      "Seguridad en la nube",
    ],
    experience: [
      {
        role: "Cloud Architect",
        organization: "Sector tecnológico (ejemplo)",
        period: "2021 – Actualidad",
        description:
          "Diseño de arquitecturas Cloud y liderazgo de migraciones hacia AWS. Contenido demostrativo.",
      },
      {
        role: "Infrastructure Engineer",
        organization: "Sector servicios (ejemplo)",
        period: "2018 – 2021",
        description:
          "Implementación de infraestructura y automatización de despliegues. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "AWS Certified Solutions Architect – Associate", provider: "AWS", year: 2023 },
      { name: "AWS Certified Cloud Practitioner", provider: "AWS", year: 2022 },
    ],
    achievements: [
      {
        title: "Migración Cloud (ejemplo)",
        description:
          "Participación en migración de cargas on-premise a AWS. Contenido demostrativo.",
      },
    ],
    projects: [
      "Arquitectura multi-cuenta en AWS (ejemplo)",
      "Plan de recuperación ante desastres (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo", github: "" },
  },
  {
    id: "diego-ramirez",
    name: "Diego Ramírez",
    role: "DevOps Engineer",
    specialty: "Automatización & CI/CD",
    photo: "",
    shortBio:
      "Automatiza despliegues y construye pipelines confiables de integración continua.",
    bio: "Perfil demostrativo. Ingeniero DevOps especializado en automatización de infraestructura, pipelines CI/CD y observabilidad de sistemas en producción.",
    specialties: [
      "CI/CD",
      "Infraestructura como código",
      "Contenedores y orquestación",
      "Observabilidad",
    ],
    experience: [
      {
        role: "DevOps Engineer",
        organization: "Sector tecnológico (ejemplo)",
        period: "2020 – Actualidad",
        description:
          "Automatización de despliegues y monitoreo de entornos productivos. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "AWS Certified DevOps Engineer – Professional", provider: "AWS", year: 2024 },
      { name: "HashiCorp Certified: Terraform Associate", provider: "HashiCorp", year: 2023 },
    ],
    achievements: [
      {
        title: "Automatización de despliegues (ejemplo)",
        description:
          "Reducción de tiempos de despliegue mediante pipelines. Contenido demostrativo.",
      },
    ],
    projects: [
      "Pipeline CI/CD multi-entorno (ejemplo)",
      "Infraestructura como código con Terraform (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo", github: "https://github.com/ejemplo" },
  },
  {
    id: "lucia-fernandez",
    name: "Lucía Fernández",
    role: "AI Engineer",
    specialty: "Inteligencia artificial & Agentes",
    photo: "",
    shortBio:
      "Desarrolla agentes de IA y asistentes conversacionales integrados a sistemas empresariales.",
    bio: "Perfil demostrativo. Ingeniera de IA enfocada en el desarrollo de agentes, asistentes conversacionales y automatización inteligente de procesos de negocio.",
    specialties: [
      "Agentes de IA",
      "Procesamiento de lenguaje natural",
      "Integración de modelos",
      "Automatización inteligente",
    ],
    experience: [
      {
        role: "AI Engineer",
        organization: "Sector tecnológico (ejemplo)",
        period: "2022 – Actualidad",
        description:
          "Desarrollo de asistentes virtuales e integración de modelos de IA. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "Microsoft Certified: Azure AI Engineer Associate", provider: "Microsoft", year: 2024 },
      { name: "Google Cloud Certified – Professional ML Engineer", provider: "Google Cloud", year: 2023 },
    ],
    achievements: [
      {
        title: "Asistente virtual empresarial (ejemplo)",
        description:
          "Implementación de chatbot con derivación a asesor humano. Contenido demostrativo.",
      },
    ],
    projects: [
      "Agente de atención al cliente en WhatsApp (ejemplo)",
      "Automatización de respuestas frecuentes (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo" },
  },
  {
    id: "carlos-mendoza",
    name: "Carlos Mendoza",
    role: "Software Developer",
    specialty: "Desarrollo full-stack",
    photo: "",
    shortBio:
      "Construye aplicaciones web empresariales mantenibles y orientadas al negocio.",
    bio: "Perfil demostrativo. Desarrollador full-stack con experiencia en aplicaciones web de gestión, APIs e integraciones entre plataformas.",
    specialties: [
      "Aplicaciones web",
      "APIs e integraciones",
      "Bases de datos",
      "Arquitectura de software",
    ],
    experience: [
      {
        role: "Software Developer",
        organization: "Sector tecnológico (ejemplo)",
        period: "2019 – Actualidad",
        description:
          "Desarrollo de sistemas de gestión y APIs de integración. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "AWS Certified Developer – Associate", provider: "AWS", year: 2023 },
    ],
    achievements: [
      {
        title: "Sistema de gestión empresarial (ejemplo)",
        description:
          "Desarrollo de módulos de inventario y ventas. Contenido demostrativo.",
      },
    ],
    projects: [
      "Plataforma de inventarios y ventas (ejemplo)",
      "Integración con pasarelas de pago (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo", github: "https://github.com/ejemplo" },
  },
  {
    id: "valeria-castro",
    name: "Valeria Castro",
    role: "Cybersecurity Specialist",
    specialty: "Ciberseguridad & Cumplimiento",
    photo: "",
    shortBio:
      "Protege la infraestructura y los datos con buenas prácticas de seguridad.",
    bio: "Perfil demostrativo. Especialista en ciberseguridad enfocada en protección de infraestructura Cloud, gestión de accesos y respuesta ante incidentes.",
    specialties: [
      "Seguridad en la nube",
      "Gestión de identidades y accesos",
      "Hardening",
      "Respuesta a incidentes",
    ],
    experience: [
      {
        role: "Cybersecurity Specialist",
        organization: "Sector tecnológico (ejemplo)",
        period: "2020 – Actualidad",
        description:
          "Implementación de controles de seguridad y monitoreo. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "AWS Certified Security – Specialty", provider: "AWS", year: 2024 },
    ],
    achievements: [
      {
        title: "Programa de seguridad Cloud (ejemplo)",
        description:
          "Definición de políticas de acceso y backups. Contenido demostrativo.",
      },
    ],
    projects: [
      "Auditoría de seguridad en AWS (ejemplo)",
      "Plan de respuesta a incidentes (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo" },
  },
  {
    id: "marco-salas",
    name: "Marco Salas",
    role: "IT Operations Engineer",
    specialty: "Operaciones & Monitoreo",
    photo: "",
    shortBio:
      "Mantiene la operación estable con monitoreo proactivo y soporte continuo.",
    bio: "Perfil demostrativo. Ingeniero de operaciones TI enfocado en monitoreo, soporte, continuidad operativa y mantenimiento de infraestructura.",
    specialties: [
      "Monitoreo y alertas",
      "Soporte técnico",
      "Continuidad operativa",
      "Administración de sistemas",
    ],
    experience: [
      {
        role: "IT Operations Engineer",
        organization: "Sector servicios (ejemplo)",
        period: "2018 – Actualidad",
        description:
          "Monitoreo de infraestructura y gestión de incidentes. Contenido demostrativo.",
      },
    ],
    certifications: [
      { name: "AWS Certified SysOps Administrator – Associate", provider: "AWS", year: 2023 },
    ],
    achievements: [
      {
        title: "Mejora de disponibilidad (ejemplo)",
        description:
          "Implementación de dashboards y alertas. Contenido demostrativo.",
      },
    ],
    projects: [
      "Centro de monitoreo de infraestructura (ejemplo)",
      "Gestión de alertas y SLAs (ejemplo)",
    ],
    links: { linkedin: "https://www.linkedin.com/in/ejemplo" },
  },
];

export function getMemberById(id: string): TeamMember | undefined {
  return teamMembers.find((m) => m.id === id);
}

/** Hitos y reconocimientos colectivos (línea de tiempo). Contenido demostrativo. */
export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: "2022",
    title: "Nace el equipo",
    description:
      "Formamos un equipo multidisciplinario de tecnología. Contenido demostrativo.",
  },
  {
    year: "2023",
    title: "Especialización en Cloud",
    description:
      "Avanzamos en certificaciones y especializaciones en Cloud Computing. Contenido demostrativo.",
  },
  {
    year: "2024",
    title: "Primeras soluciones empresariales",
    description:
      "Implementamos sistemas de gestión e infraestructura Cloud. Contenido demostrativo.",
  },
  {
    year: "2025",
    title: "Automatización e IA",
    description:
      "Incorporamos agentes de IA y automatización con WhatsApp. Contenido demostrativo.",
  },
];

/** Agregado de certificaciones del equipo para la sección de respaldo técnico. */
export interface TeamCertification extends Certification {
  memberName: string;
  memberId: string;
}

export const teamCertifications: TeamCertification[] = teamMembers.flatMap((m) =>
  m.certifications.map((c) => ({
    ...c,
    memberName: m.name,
    memberId: m.id,
  }))
);
