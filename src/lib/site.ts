/**
 * Configuração central do site — edite aqui telefone, endereço, PIX e dados do evento.
 */

export const site = {
  nome: "Marília Santos",
  titulo: "Psicóloga Clínica",
  crp: "06/110313",
  /** Anos de experiência clínica — aparece na home e na landing do evento */
  anosExperiencia: 17,
  telefoneDisplay: "(11) 99686-4135",
  telefoneE164: "5511996864135",
  email: "",
  cidade: "São Paulo",
  endereco: {
    rua: "Rua Bom Pastor, 2224",
    bairro: "Ipiranga",
    cidadeUf: "São Paulo/SP",
    cep: "04203-002",
    /** Coordenadas do consultório (OpenStreetMap) — usadas nos dados estruturados */
    geo: { lat: -23.5961674, lng: -46.6061607 },
    /** Metrô mais próximo (Linha 2‑Verde), a menos de 1 km em linha reta */
    metro: "Sacomã e Alto do Ipiranga (Linha 2‑Verde)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Rua+Bom+Pastor%2C+2224+-+Ipiranga%2C+S%C3%A3o+Paulo+-+SP",
  },
  url: "https://www.mariliasantospsicologa.com.br",
  /**
   * Códigos de verificação de propriedade do site. Cole aqui só o valor do
   * atributo content da meta tag que o Google Search Console / Bing Webmaster
   * Tools mostrarem (ex.: "abc123..."). Vazio = não publica a tag.
   */
  verificacao: {
    google: "",
    bing: "",
  },
};

export function whatsappUrl(mensagem: string): string {
  return `https://wa.me/${site.telefoneE164}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagens = {
  agendar:
    "Olá, Marília! Vim pelo seu site e gostaria de agendar uma conversa. 😊",
  individual:
    "Olá, Marília! Vim pelo seu site e tenho interesse na terapia individual.",
  relacionamentos:
    "Olá, Marília! Vim pelo seu site e tenho interesse na terapia para relacionamentos.",
  grupos:
    "Olá, Marília! Vim pelo seu site e tenho interesse nos grupos terapêuticos.",
  duvidaEvento:
    'Olá! Tenho uma dúvida sobre o grupo "Vamos falar de amor?" ☕',
};

export type Encontro = {
  id: string;
  data: string;
  dataLonga: string;
  /** Data ISO (usada no schema.org do Google) */
  iso: string;
  titulo: string;
  pergunta: string;
  /** Valor exato da opção no Google Forms — não alterar */
  optionValue: string;
  /** Encontro que já aconteceu: aparece no site, mas sem inscrição */
  encerrado?: boolean;
  /** Nome exibido no lugar de "Encontro N" (encontros avulsos/especiais) */
  rotulo?: string;
  /** Ex.: "quinta-feira" */
  diaSemana?: string;
  /** Texto de apresentação do tema (um item por parágrafo) */
  descricao?: string[];
  /** Frase de fechamento, exibida em destaque */
  destaque?: string;
  /** Para quem é esse encontro */
  paraQuem?: string[];
};

export const evento = {
  nome: "Vamos falar de amor?",
  slug: "evento",
  descricaoCurta:
    "Encontro especial de fim de ano do grupo terapêutico Vamos falar de amor?, com a psicóloga Marília Santos — quinta, 17 de dezembro, às 19h, no Kiki Café (Ipiranga).",
  precoPorEncontro: 65,
  local: "Kiki Café",
  sala: "Sala 1404",
  endereco: "Rua Bom Pastor, 2224 · Ipiranga – São Paulo/SP",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Bom+Pastor%2C+2224+-+Ipiranga%2C+S%C3%A3o+Paulo+-+SP",
  /** Primeira jornada do grupo — os 4 encontros já realizados */
  primeiraJornada: "setembro e outubro",
  horario: "19h às 20h30",
  duracao: "90 minutos",
  pix: {
    /** Chave PIX tipo celular, no formato exigido pelo BR Code */
    chave: "+5511996864135",
    chaveDisplay: "(11) 99686-4135",
    /**
     * Recebedor conforme o QR Code oficial do Bradesco — com estes dados o
     * payload gerado é idêntico ao do banco (+ valor embutido automaticamente).
     */
    nomeRecebedor: "MARILIA DA SILVA E SANTOS",
    cidade: "SAO PAULO",
  },
  /** Endpoint de envio do Google Forms já existente da Marília */
  formAction:
    "https://docs.google.com/forms/d/e/1FAIpQLSe-TL3V3_X5PTZr29fyyqfvSsRGn51f6huxC4xOe_U3WF4m5Q/formResponse",
  entries: {
    nome: "entry.1505072735",
    telefone: "entry.1562461962",
    email: "entry.1823395644",
    encontros: "entry.838914633",
  },
  /**
   * Datas dos encontros. Os `optionValue` são os rótulos originais das opções
   * do Google Forms e NÃO podem ser alterados — o formulário rejeita valores
   * fora da lista. Cada opção continua identificando o encontro pelo número e
   * pelo tema, mesmo quando a data do site muda.
   */
  encontros: [
    {
      id: "e1",
      data: "03/09",
      dataLonga: "3 de setembro",
      iso: "2026-09-03",
      titulo: "Por que amamos como amamos?",
      pergunta:
        "Onde aprendemos, pela primeira vez, o que significa amar e ser amado?",
      optionValue: "03/09 - Encontro 1 - Porque amamos como amamos",
      encerrado: true,
    },
    {
      id: "e2",
      data: "10/09",
      dataLonga: "10 de setembro",
      iso: "2026-09-10",
      titulo: "Quando o amor encontra o medo",
      pergunta:
        "Por que algumas relações despertam tanto medo, ansiedade ou necessidade de controle?",
      optionValue: "10/09 - Encontro 2 - Quando o amor encontra o medo",
      encerrado: true,
    },
    {
      id: "e3",
      data: "24/09",
      dataLonga: "24 de setembro",
      iso: "2026-09-24",
      titulo: "As histórias que levamos para o amor",
      pergunta: "O que carregamos conosco quando estamos em um relacionamento?",
      optionValue: "17/09 - Encontro 3 - As histórias que levamos para o amor",
      encerrado: true,
    },
    {
      id: "e4",
      data: "08/10",
      dataLonga: "8 de outubro",
      iso: "2026-10-08",
      titulo: "Amar de forma mais consciente",
      pergunta: "É possível amar sem deixar de ser quem somos?",
      optionValue: "24/09 - Encontro 4 - Amar de forma mais consciente",
      encerrado: true,
    },
    {
      id: "e5",
      data: "17/12",
      dataLonga: "17 de dezembro",
      diaSemana: "quinta-feira",
      iso: "2026-12-17",
      rotulo: "Encontro de fim de ano",
      titulo: "O que o fim do ano desperta em nós",
      pergunta: "Nem todo mundo espera o fim do ano com alegria.",
      /**
       * Opção NOVA — ainda não existe no Google Forms. Enquanto a Marília não
       * criar no formulário uma opção com exatamente este texto, o Forms
       * recusa o envio e a inscrição chega só pelo WhatsApp (com todos os
       * dados). Depois que ela criar, passa a cair na planilha sozinha.
       */
      optionValue:
        "17/12 - Encontro de fim de ano - O que o fim do ano desperta em nós",
      descricao: [
        "Para alguns, dezembro significa reencontros. Para outros, conflitos, saudade, solidão ou a sensação de precisar agradar a todos.",
        "Neste encontro do “Vamos falar de amor?”, vamos conversar sobre as relações que o fim do ano desperta em nós e como podemos atravessar esse período com mais consciência, limites e acolhimento.",
      ],
      destaque:
        "Porque, às vezes, o melhor presente que podemos oferecer é uma forma diferente de nos relacionarmos — com os outros e conosco.",
      paraQuem: [
        "Sente o coração apertar quando dezembro se aproxima",
        "Vai reencontrar a família e já sente o peso de conflitos antigos",
        "Está atravessando saudade ou solidão nesta época do ano",
        "Tem dificuldade de dizer não e sente que precisa agradar a todos",
        "Quer viver o fim do ano com mais limites, consciência e acolhimento",
      ],
    },
  ] satisfies Encontro[],
};

/** Encontros ainda disponíveis para inscrição (os que não aconteceram). */
export const encontrosDisponiveis: Encontro[] = evento.encontros.filter(
  (e) => !e.encerrado,
);

/** Encontros que já aconteceram — a "primeira jornada" do grupo. */
export const encontrosRealizados: Encontro[] = evento.encontros.filter(
  (e) => e.encerrado,
);

/** Próximo encontro com inscrições abertas (o destaque da landing). */
export const proximoEncontro: Encontro | undefined = encontrosDisponiveis[0];

/** "Encontro de fim de ano" ou "Encontro 3" */
export function nomeDoEncontro(e: Encontro): string {
  return e.rotulo ?? `Encontro ${evento.encontros.findIndex((x) => x.id === e.id) + 1}`;
}

/** Há algum encontro ainda aberto para inscrição? */
export const inscricoesAbertas = encontrosDisponiveis.length > 0;

/** Ex.: "10/09 · 24/09 · 08/10" — ou "8 de outubro", se sobrar só um. */
export const datasDisponiveisDisplay =
  encontrosDisponiveis.length === 0
    ? "Encontros realizados"
    : encontrosDisponiveis.length === 1
      ? encontrosDisponiveis[0].dataLonga
      : encontrosDisponiveis.map((e) => e.data).join(" · ");

export function formatBRL(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
