import type { ReactNode } from "react";
import { Seo } from "../components/ui/Seo";
import { site } from "../data/site";

interface LegalPageProps {
  variant: "privacy" | "terms";
}

/** Páginas legales con contenido base (placeholder) fácilmente editable. */
export function LegalPage({ variant }: LegalPageProps) {
  const isPrivacy = variant === "privacy";
  const title = isPrivacy ? "Política de privacidad" : "Términos y condiciones";

  return (
    <>
      <Seo title={title} />
      <section className="bg-navy py-16 text-white lg:py-20">
        <div className="container-page">
          <h1 className="heading-lg text-white">{title}</h1>
          <p className="mt-3 max-w-2xl text-steel-100">
            Documento base de {site.brand.name}. Reemplaza este contenido por el
            texto legal definitivo revisado por tu asesor correspondiente.
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-page prose-sm mx-auto max-w-3xl space-y-6 text-ink-soft">
          <p className="rounded-xl bg-surface-alt p-4 text-sm">
            Contenido de ejemplo. Esta página está preparada para alojar el texto
            legal real cuando esté disponible.
          </p>

          {isPrivacy ? (
            <>
              <LegalBlock title="1. Datos que recopilamos">
                Describe aquí qué datos personales se recopilan a través del
                formulario de contacto y otros medios.
              </LegalBlock>
              <LegalBlock title="2. Uso de la información">
                Explica con qué finalidad se utilizan los datos y por cuánto
                tiempo se conservan.
              </LegalBlock>
              <LegalBlock title="3. Derechos del usuario">
                Indica cómo puede el usuario acceder, rectificar o eliminar sus
                datos personales.
              </LegalBlock>
              <LegalBlock title="4. Contacto">
                Para consultas sobre privacidad, escribe a {site.contact.email}.
              </LegalBlock>
            </>
          ) : (
            <>
              <LegalBlock title="1. Objeto">
                Describe el alcance de los servicios y productos ofrecidos.
              </LegalBlock>
              <LegalBlock title="2. Condiciones de uso">
                Define las condiciones de contratación, suscripción y uso de las
                soluciones.
              </LegalBlock>
              <LegalBlock title="3. Responsabilidades">
                Detalla las responsabilidades de las partes y las limitaciones
                aplicables.
              </LegalBlock>
              <LegalBlock title="4. Contacto">
                Para consultas, escribe a {site.contact.email}.
              </LegalBlock>
            </>
          )}
        </div>
      </section>
    </>
  );
}

function LegalBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="text-lg font-bold text-navy">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed">{children}</p>
    </div>
  );
}
