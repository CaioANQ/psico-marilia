import type { NextConfig } from "next";

const canonico = "https://www.mariliasantospsicologa.com.br";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  /**
   * Um único endereço oficial: o domínio sem "www" e o *.vercel.app de
   * produção redirecionam (301) para o www — evita conteúdo duplicado no Google.
   */
  async redirects() {
    return ["mariliasantospsicologa.com.br", "psico-marilia.vercel.app"].map(
      (host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: `${canonico}/:path*`,
        permanent: true,
      }),
    );
  },
};

export default nextConfig;
