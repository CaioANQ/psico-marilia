/**
 * Dados estruturados (schema.org) compartilhados por todas as páginas.
 *
 * O Google, o Bing e os buscadores de IA (ChatGPT, Perplexity, Gemini…) leem
 * estes blocos para entender QUEM é a Marília, ONDE ela atende e O QUE oferece.
 * Mantenha os dados idênticos aos da ficha do Google (nome, endereço,
 * telefone): a consistência é o que dá força à busca local.
 */
import { google } from "@/lib/avaliacoes";
import { site } from "@/lib/site";

export const ids = {
  website: `${site.url}/#website`,
  consultorio: `${site.url}/#consultorio`,
  marilia: `${site.url}/#marilia`,
};

/** Perfis oficiais da Marília em outros sites (Google, Instagram, Doctoralia…) */
export const perfis: string[] = [google.perfilUrl];

const formacao = [
  { nome: "Universidade São Marcos", curso: "Graduação em Psicologia (2010)" },
  {
    nome: "Pontifícia Universidade Católica de São Paulo (PUC-SP)",
    curso: "Especialização em Psicologia da Saúde e Hospitalar",
  },
  {
    nome: "Pontifícia Universidade Católica do Rio Grande do Sul (PUC-RS)",
    curso: "Pós-graduação em Terapia Cognitivo-Comportamental",
  },
];

const temas = [
  "Psicoterapia individual",
  "Terapia de casal",
  "Terapia para relacionamentos",
  "Dependência emocional",
  "Ansiedade nos relacionamentos",
  "Ciúme e insegurança",
  "Términos e luto afetivo",
  "Terapia Cognitivo-Comportamental",
  "Grupos terapêuticos",
  "Terapia online",
];

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": ids.website,
      url: site.url,
      name: "Marília Santos · Psicóloga",
      alternateName: ["Psicóloga Marília Santos", "Marília Santos Psicóloga"],
      inLanguage: "pt-BR",
      publisher: { "@id": ids.marilia },
    },
    {
      "@type": "Person",
      "@id": ids.marilia,
      name: "Marília Santos",
      givenName: "Marília",
      familyName: "Santos",
      jobTitle: "Psicóloga clínica",
      description: `Psicóloga clínica (CRP ${site.crp}) com mais de ${site.anosExperiencia} anos de experiência. Oferece psicoterapia individual, terapia de casal e grupos terapêuticos, com foco em relacionamentos e dependência emocional — presencialmente no Ipiranga, em São Paulo, e online para todo o Brasil.`,
      url: site.url,
      image: `${site.url}/images/marilia/retrato.jpg`,
      telephone: "+55 11 99686-4135",
      gender: "Female",
      knowsLanguage: "pt-BR",
      hasOccupation: {
        "@type": "Occupation",
        name: "Psicóloga clínica",
        occupationLocation: { "@type": "City", name: "São Paulo" },
      },
      identifier: {
        "@type": "PropertyValue",
        propertyID: "CRP",
        value: site.crp,
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Registro profissional",
        name: `Psicóloga registrada no CRP-SP sob o nº ${site.crp}`,
        recognizedBy: {
          "@type": "Organization",
          name: "Conselho Regional de Psicologia de São Paulo (CRP-SP)",
          url: "https://www.crpsp.org.br",
        },
      },
      alumniOf: formacao.map((f) => ({
        "@type": "CollegeOrUniversity",
        name: f.nome,
      })),
      knowsAbout: temas,
      worksFor: { "@id": ids.consultorio },
      sameAs: perfis,
    },
    {
      "@type": "MedicalBusiness",
      "@id": ids.consultorio,
      name: "Marília Santos · Psicóloga",
      alternateName: "Marília Santos | Psicóloga Especialista",
      description:
        "Consultório de psicologia no Ipiranga, em São Paulo, com atendimento presencial e online para todo o Brasil. Terapia individual, terapia de casal e grupos terapêuticos com a psicóloga Marília Santos.",
      url: site.url,
      telephone: "+55 11 99686-4135",
      image: [
        `${site.url}/images/marilia/retrato.jpg`,
        `${site.url}/images/marilia/consultorio.jpg`,
        `${site.url}/images/marilia/museu-do-ipiranga.jpg`,
      ],
      logo: `${site.url}/images/logo.png`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.endereco.rua,
        addressLocality: "São Paulo",
        addressRegion: "SP",
        postalCode: site.endereco.cep,
        addressCountry: "BR",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.endereco.geo.lat,
        longitude: site.endereco.geo.lng,
      },
      hasMap: google.perfilUrl,
      areaServed: [
        { "@type": "City", name: "São Paulo" },
        { "@type": "Country", name: "Brasil" },
      ],
      priceRange: "$$",
      currenciesAccepted: "BRL",
      founder: { "@id": ids.marilia },
      employee: { "@id": ids.marilia },
      knowsAbout: temas,
      sameAs: perfis,
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Terapia individual",
            serviceType: "Psicoterapia individual",
            url: `${site.url}/dependencia-emocional`,
            description:
              "Sessões de 50 minutos, presenciais no Ipiranga ou online.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Terapia de casal",
            serviceType: "Terapia de casal",
            url: `${site.url}/terapia-de-casal`,
            description:
              "Sessões de 1h20 para casais e relacionamentos, presenciais ou online.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Terapia online",
            serviceType: "Psicoterapia online",
            url: `${site.url}/terapia-online`,
            description:
              "Psicoterapia por videochamada para pessoas de todo o Brasil.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Grupos terapêuticos",
            serviceType: "Grupo terapêutico",
            url: `${site.url}/evento`,
            description:
              "Encontros em grupo sobre vínculos, pertencimento e padrões relacionais.",
          },
        },
      ],
    },
  ],
};

export type ItemFaq = { pergunta: string; resposta: string };

export function faqJsonLd(faqs: ItemFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };
}

export function breadcrumbJsonLd(itens: { nome: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ nome: "Início", path: "/" }, ...itens].map(
      (item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.nome,
        item: `${site.url}${item.path === "/" ? "" : item.path}`,
      }),
    ),
  };
}
