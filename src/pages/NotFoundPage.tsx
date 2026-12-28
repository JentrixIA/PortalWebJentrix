import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Seo } from "../components/ui/Seo";

export function NotFoundPage() {
  return (
    <>
      <Seo title="Página no encontrada" />
      <section className="section bg-surface">
        <div className="container-page flex min-h-[40vh] flex-col items-center justify-center text-center">
          <p className="text-6xl font-extrabold text-navy">404</p>
          <h1 className="mt-4 text-2xl font-bold text-navy">
            No encontramos esta página
          </h1>
          <p className="mt-2 max-w-md text-ink-soft">
            Puede que el enlace haya cambiado o la página ya no exista.
          </p>
          <Link to="/" className="btn-navy mt-8">
            <Home className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </section>
    </>
  );
}
