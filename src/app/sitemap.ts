import type { MetadataRoute } from "next";
import { paginas } from "@/lib/paginas";
import { site } from "@/lib/site";

/** Data da última revisão de conteúdo — atualize ao mudar textos das páginas */
const revisado = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: revisado,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${site.url}/images/marilia/retrato.jpg`],
    },
    ...paginas.map((p) => ({
      url: `${site.url}${p.path}`,
      lastModified: revisado,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: [`${site.url}${p.foto.src}`],
    })),
    {
      url: `${site.url}/evento`,
      lastModified: revisado,
      changeFrequency: "weekly",
      priority: 0.8,
      images: [`${site.url}/images/evento/marilia-chegando.jpg`],
    },
  ];
}
