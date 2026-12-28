import { useEffect } from "react";
import { site } from "../../data/site";

interface SeoProps {
  title: string;
  description?: string;
}

function upsertMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Gestiona el título y la meta description por página.
 * Alternativa ligera a react-helmet para mantener el SEO básico sin
 * dependencias extra.
 */
export function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = `${title} | ${site.brand.name}`;
    if (description) {
      upsertMeta("description", description);
    }
  }, [title, description]);

  return null;
}
