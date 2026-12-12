import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Tudo liberado — inclusive para os robôs de busca das IAs (ChatGPT,
 * Claude, Perplexity, Gemini). Só a API de inscrição fica de fora.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
