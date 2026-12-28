# NebulaTech — Sitio web corporativo

Sitio comercial de una empresa de soluciones tecnológicas (software de gestión,
Cloud/AWS, monitoreo, IA y automatización) orientada a PYMES. Incluye una página
de equipo con perfiles individuales.

> **NebulaTech** es un nombre de marca temporal. Reemplázalo junto con el
> logotipo, los datos de contacto y el contenido del equipo antes de publicar.

## Stack

- **React 18** + **TypeScript**
- **Vite** (build y dev server)
- **Tailwind CSS** (identidad visual navy blue)
- **React Router** (navegación entre páginas)
- **lucide-react** (iconografía)

## Requisitos

- Node.js 18+ (probado con Node 24)

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # compilación de producción (type-check + bundle)
npm run preview  # previsualizar el build de producción
```

## Estructura

```
src/
├─ components/
│  ├─ layout/     Header, Footer, Layout
│  ├─ sections/   Secciones del Home (Hero, Solutions, Services, …)
│  ├─ team/       MemberCard, CertBadge
│  └─ ui/         Logo, Avatar, Reveal, SectionHeading, Seo, WhatsAppFab, DemoNotice
├─ data/          Contenido editable (site, navigation, solutions, services, content, team)
├─ lib/           Utilidades (cn)
└─ pages/         HomePage, TeamPage, MemberPage, LegalPage, NotFoundPage
```

## Rutas

| Ruta              | Página                         |
| ----------------- | ------------------------------ |
| `/`               | Home (todas las secciones)     |
| `/equipo`         | Nuestro equipo                 |
| `/equipo/:slug`   | Perfil individual de integrante|
| `/privacidad`     | Política de privacidad (base)  |
| `/terminos`       | Términos y condiciones (base)  |

## Cómo editar el contenido

Todo el contenido vive en `src/data/` y está tipado:

- **Marca y contacto** → `src/data/site.ts` (WhatsApp, correo, ubicación, redes).
- **Menú de navegación** → `src/data/navigation.ts`.
- **Soluciones de software** → `src/data/solutions.ts`.
- **Servicios tecnológicos** → `src/data/services.ts`.
- **Proceso, diferenciadores, FAQ, opciones del formulario** → `src/data/content.ts`.
- **Equipo, hitos y certificaciones** → `src/data/team.ts`.

### Agregar un integrante al equipo

Añade un objeto al arreglo `teamMembers` en `src/data/team.ts`. El `id` se usa
como ruta (`/equipo/<id>`). Si `photo` está vacío, se muestran las iniciales.
Cuando el contenido del equipo sea real y verificado, cambia `teamIsDemo` a
`false` para ocultar los avisos de contenido demostrativo.

## Paleta de identidad visual

| Elemento             | Color              | Código    |
| -------------------- | ------------------ | --------- |
| Primario             | Azul marino        | `#0B1F3A` |
| Secundario           | Azul acero         | `#3B82A0` |
| Acento               | Turquesa           | `#20C5B5` |
| Fondo principal      | Blanco             | `#FFFFFF` |
| Fondo alternativo    | Gris azulado claro | `#F1F5F9` |
| Texto principal      | Gris oscuro        | `#1E293B` |
| Texto secundario     | Gris azulado       | `#64748B` |

Definida en `tailwind.config.js` como `navy`, `steel`, `turquoise`, `surface`, `ink`.

## Integraciones pendientes (preparadas, no activas)

El sitio es la primera etapa comercial. Lo siguiente queda **documentado y
preparado**, sin simular que funciona:

- **Formulario de contacto**: hoy valida los campos y abre WhatsApp con el
  mensaje precargado. Cuando exista backend/CRM, enviar los datos al endpoint
  `VITE_CONTACT_ENDPOINT` (ver `.env.example`) desde `src/components/sections/Contact.tsx`.
- **WhatsApp Business API**: los enlaces usan `wa.me`. La API oficial se
  integrará más adelante.
- **Datos de contacto y redes sociales**: son temporales en `src/data/site.ts`.

## Escalabilidad (siguientes etapas)

La estructura permite incorporar sin rehacer el sitio:

- Sección de productos SaaS con planes y precios.
- Páginas individuales por sistema (los `slug` de `solutions.ts` ya están listos
  para rutas como `/soluciones/inventarios`).
- Portal de clientes y autenticación.
- Catálogo de soluciones de IA, casos de éxito y testimonios.

## Accesibilidad y SEO

- Metadatos y título por página (`src/components/ui/Seo.tsx`).
- Enlace "saltar al contenido", `aria-*` en navegación, acordeón y formulario.
- Foco visible y animaciones que respetan `prefers-reduced-motion`.
- HTML con `lang`, Open Graph y favicon.
