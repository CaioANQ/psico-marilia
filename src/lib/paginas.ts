/**
 * Páginas de atendimento — cada uma mira um tipo de busca no Google e nas IAs:
 *   /psicologa-ipiranga     → "psicóloga Ipiranga", "psicóloga em São Paulo", "perto do metrô Sacomã"
 *   /terapia-online         → "psicóloga online", "terapia online"
 *   /terapia-de-casal       → "terapia de casal Ipiranga / online"
 *   /dependencia-emocional  → "psicóloga para dependência emocional"
 *
 * O texto fica todo aqui; o layout está em src/components/PaginaAtendimento.tsx.
 * Regras do CFP para divulgação: sem prometer resultados, sem preço como
 * propaganda e sempre com nome + CRP (o layout já mostra o CRP).
 */
import type { Foto } from "@/lib/fotos";
import { fotosMarilia } from "@/lib/fotos";
import type { ItemFaq } from "@/lib/seo";
import { site } from "@/lib/site";

export type Fato = { icone: "local" | "online" | "tempo" | "metro"; texto: string };

export type Secao = {
  rotulo: string;
  titulo: string;
  paragrafos: string[];
  lista?: string[];
};

export type PaginaAtendimento = {
  path: string;
  /** Nome curto (breadcrumb e links internos) */
  nome: string;
  metaTitle: string;
  metaDescription: string;
  ogImage: string;
  eyebrow: string;
  h1: string;
  intro: string;
  foto: Foto;
  fotoFoco: string;
  fotoSelo: string;
  fatos: Fato[];
  secoes: Secao[];
  paraQuem: { rotulo: string; titulo: string; itens: string[]; nota?: string };
  passos: { titulo: string; texto: string }[];
  /** Índices em `avaliacoes` (src/lib/avaliacoes.ts) */
  depoimentos: number[];
  faqs: ItemFaq[];
  mensagem: string;
  servico: {
    nome: string;
    tipo: string;
    descricao: string;
    areaServed: "São Paulo" | "Brasil" | "ambos";
  };
  ctaFinal: { titulo: string; texto: string };
};

const anos = site.anosExperiencia;
const crp = site.crp;

const faqValor: ItemFaq = {
  pergunta: "Qual o valor da sessão?",
  resposta:
    "Os valores são informados no primeiro contato pelo WhatsApp, de acordo com a modalidade (individual ou de casal) e a frequência combinada. Me chama sem compromisso.",
};

export const psicologaIpiranga: PaginaAtendimento = {
  path: "/psicologa-ipiranga",
  nome: "Psicóloga no Ipiranga",
  metaTitle: "Psicóloga no Ipiranga, São Paulo (SP) | Marília Santos",
  metaDescription: `Psicóloga clínica no Ipiranga, em São Paulo, perto do Metrô Sacomã. Terapia individual e de casal com Marília Santos, CRP ${crp}. Agende pelo WhatsApp.`,
  ogImage: "/images/og-ipiranga.jpg",
  eyebrow: "Atendimento presencial · Ipiranga, SP",
  h1: "Psicóloga no Ipiranga, em São Paulo",
  intro: `Sou a Marília Santos, psicóloga clínica (CRP ${crp}), e atendo no meu consultório na Rua Bom Pastor, no Ipiranga, perto das estações Sacomã e Alto do Ipiranga do Metrô. Há mais de ${anos} anos acompanho pessoas e casais que querem compreender a forma como amam, se vinculam e se posicionam nas relações.`,
  foto: fotosMarilia.ipirangaRetrato,
  fotoFoco: "object-[50%_25%]",
  fotoSelo: "Pertinho do Museu do Ipiranga",
  fatos: [
    { icone: "local", texto: `${site.endereco.rua} · Ipiranga` },
    { icone: "metro", texto: "Metrô Sacomã e Alto do Ipiranga" },
    { icone: "tempo", texto: "Sessões de 50 min ou 1h20 (casal)" },
  ],
  secoes: [
    {
      rotulo: "O consultório",
      titulo: "Um lugar acolhedor e fácil de chegar",
      paragrafos: [
        `O consultório fica na ${site.endereco.rua}, no Ipiranga (CEP ${site.endereco.cep}), a cerca de 1 km do Museu do Ipiranga e a poucos minutos das estações Sacomã e Alto do Ipiranga, da Linha 2‑Verde do Metrô.`,
        "É uma boa opção para quem mora ou trabalha no Ipiranga e nos bairros vizinhos — como Sacomã, Vila Mariana, Saúde, Cursino, Vila Prudente e Cambuci — e também para quem vem do ABC, como de São Caetano do Sul.",
        "E, se em algum momento ficar difícil vir até aqui, também atendo online.",
      ],
    },
    {
      rotulo: "Atendimentos",
      titulo: "Como posso te acompanhar no consultório",
      paragrafos: [
        "Cada história pede um cuidado. No consultório do Ipiranga, atendo em três formatos:",
      ],
      lista: [
        "Terapia individual — para compreender seus padrões afetivos, fortalecer sua autonomia emocional e se posicionar com mais clareza.",
        "Terapia de casal — para melhorar a comunicação, compreender os conflitos e construir uma relação mais consciente.",
        "Grupos terapêuticos — encontros como o “Vamos falar de amor?”, no Kiki Café, aqui no Ipiranga.",
      ],
    },
  ],
  paraQuem: {
    rotulo: "Quando buscar terapia?",
    titulo: "Talvez seja a hora de conversar com uma psicóloga se você…",
    itens: [
      "Repete os mesmos padrões em relacionamentos diferentes",
      "Sente dependência emocional ou medo de ficar só",
      "Vive conflitos constantes com quem ama",
      "Tem dificuldade de se posicionar e dizer não",
      "Carrega términos e perdas que ainda doem",
      "Sente ansiedade, insegurança ou ciúme pesando na relação",
    ],
  },
  passos: [
    {
      titulo: "Primeiro contato",
      texto:
        "Você me chama no WhatsApp e conta, sem compromisso, um pouco do que está vivendo.",
    },
    {
      titulo: "Sessão inicial no consultório",
      texto:
        "Nos conhecemos, entendo sua história e alinhamos os objetivos do processo — com sigilo absoluto.",
    },
    {
      titulo: "Acompanhamento semanal",
      texto:
        "Sessões no Ipiranga no seu ritmo, com a opção de seguir online quando precisar.",
    },
  ],
  depoimentos: [1, 3, 7],
  faqs: [
    {
      pergunta: "Onde fica o consultório?",
      resposta: `Na ${site.endereco.rua}, no Ipiranga, em São Paulo (CEP ${site.endereco.cep}). As estações de Metrô mais próximas são Sacomã e Alto do Ipiranga, da Linha 2‑Verde, e o Museu do Ipiranga fica a cerca de 1 km.`,
    },
    {
      pergunta: "Quanto tempo dura cada sessão?",
      resposta:
        "As sessões individuais têm 50 minutos e as de casal, 1h20. Em geral, os encontros são semanais — o ritmo ideal para o seu momento é combinado na sessão inicial.",
    },
    faqValor,
    {
      pergunta: "Também atende online?",
      resposta:
        "Sim. Além do consultório no Ipiranga, atendo por videochamada pessoas de todo o Brasil, com a mesma duração e o mesmo sigilo do presencial.",
    },
    {
      pergunta: "Como agendar a primeira sessão?",
      resposta: `É só me chamar no WhatsApp ${site.telefoneDisplay}. Respondo pessoalmente para entender o que você procura e combinar o melhor horário.`,
    },
  ],
  mensagem:
    "Olá, Marília! Vim pelo seu site e gostaria de agendar uma sessão presencial no Ipiranga.",
  servico: {
    nome: "Psicoterapia presencial no Ipiranga",
    tipo: "Psicoterapia",
    descricao:
      "Terapia individual e de casal no consultório da Rua Bom Pastor, no Ipiranga, em São Paulo.",
    areaServed: "São Paulo",
  },
  ctaFinal: {
    titulo: "Vamos conversar?",
    texto:
      "Me conte um pouco do que você está vivendo. Respondo pessoalmente para combinarmos a primeira sessão no consultório do Ipiranga.",
  },
};

export const terapiaOnline: PaginaAtendimento = {
  path: "/terapia-online",
  nome: "Terapia online",
  metaTitle: "Psicóloga Online · Terapia por Videochamada | Marília Santos",
  metaDescription: `Terapia online com a psicóloga Marília Santos (CRP ${crp}): sessões por videochamada para todo o Brasil, com sigilo e mais de ${anos} anos de experiência.`,
  ogImage: "/images/og-online.jpg",
  eyebrow: "Atendimento online · Todo o Brasil",
  h1: "Psicóloga online: terapia por videochamada",
  intro: `Sou a Marília Santos, psicóloga clínica (CRP ${crp}), e atendo online pessoas de todo o Brasil. A terapia online tem a mesma duração, o mesmo sigilo e o mesmo cuidado do atendimento presencial — e cabe na sua rotina, de onde você estiver.`,
  foto: fotosMarilia.online,
  fotoFoco: "object-[50%_35%]",
  fotoSelo: "Sessões por videochamada",
  fatos: [
    { icone: "online", texto: "Por videochamada, de qualquer lugar do Brasil" },
    { icone: "tempo", texto: "Sessões de 50 min ou 1h20 (casal)" },
  ],
  secoes: [
    {
      rotulo: "Como funciona",
      titulo: "Terapia online, do primeiro contato às sessões",
      paragrafos: [
        "As sessões acontecem por videochamada, em plataforma segura, no dia e horário que combinarmos. Você só precisa de um lugar reservado, onde possa falar à vontade, e de uma conexão estável.",
        "Antes de começar, conversamos pelo WhatsApp para entender o que você procura. A partir daí, os encontros costumam ser semanais, para que o processo tenha continuidade e profundidade.",
      ],
    },
    {
      rotulo: "Terapia online funciona?",
      titulo: "O mesmo cuidado, sem precisar sair de casa",
      paragrafos: [
        "A psicoterapia online é regulamentada pelo Conselho Federal de Psicologia e, para muitas pessoas, é tão proveitosa quanto a presencial — às vezes, é justamente o que torna possível começar.",
        "Ela não é indicada para situações de crise ou de risco imediato. Nesses casos, ligue 188 (CVV) ou procure o serviço de saúde mais próximo.",
      ],
      lista: [
        "Sem deslocamento: mais tempo para você",
        "Continuidade do processo mesmo em viagens ou mudanças de cidade",
        "O conforto de falar de um lugar que é seu",
        `Acompanhamento com uma psicóloga com mais de ${anos} anos de experiência em relacionamentos, mesmo longe de São Paulo`,
      ],
    },
  ],
  paraQuem: {
    rotulo: "Para quem é",
    titulo: "A terapia online pode ser para você se…",
    itens: [
      "Sua rotina não deixa espaço para ir até um consultório",
      "Você mora longe de São Paulo ou onde há poucas opções de atendimento",
      "Você se sente mais à vontade falando de casa",
      "Viaja com frequência e não quer interromper o processo",
      "Quer cuidar dos seus relacionamentos e da sua autonomia emocional",
      "Vocês são um casal com agendas corridas",
    ],
  },
  passos: [
    {
      titulo: "Primeiro contato",
      texto:
        "Você me chama no WhatsApp e conta, sem compromisso, um pouco do que está vivendo.",
    },
    {
      titulo: "Sessão inicial por vídeo",
      texto:
        "Nos conhecemos por videochamada, entendo sua história e alinhamos os objetivos do processo.",
    },
    {
      titulo: "Acompanhamento no seu ritmo",
      texto:
        "Sessões semanais online, com o mesmo sigilo e a mesma profundidade do presencial.",
    },
  ],
  depoimentos: [5, 9, 13],
  faqs: [
    {
      pergunta: "A terapia online é sigilosa?",
      resposta:
        "Sim. O sigilo é garantido pelo Código de Ética Profissional do Psicólogo e vale da mesma forma no online. As sessões acontecem em plataforma segura, e o ideal é que você esteja em um lugar reservado.",
    },
    {
      pergunta: "Atende pessoas de outras cidades e estados?",
      resposta:
        "Sim. Atendo online pessoas de todo o Brasil — basta uma conexão estável e um lugar tranquilo.",
    },
    {
      pergunta: "Quanto tempo dura a sessão online?",
      resposta:
        "50 minutos na terapia individual e 1h20 na terapia de casal — a mesma duração do presencial.",
    },
    faqValor,
    {
      pergunta: "Casais também podem fazer terapia online?",
      resposta:
        "Sim. A terapia de casal também pode acontecer por videochamada, com sessões de 1h20.",
    },
  ],
  mensagem:
    "Olá, Marília! Vim pelo seu site e tenho interesse na terapia online.",
  servico: {
    nome: "Terapia online",
    tipo: "Psicoterapia online",
    descricao:
      "Psicoterapia individual e de casal por videochamada, para pessoas de todo o Brasil.",
    areaServed: "Brasil",
  },
  ctaFinal: {
    titulo: "Começar pode ser hoje, de onde você estiver",
    texto:
      "Me conte um pouco do que você está vivendo. Respondo pessoalmente para combinarmos a primeira sessão online.",
  },
};

export const terapiaDeCasal: PaginaAtendimento = {
  path: "/terapia-de-casal",
  nome: "Terapia de casal",
  metaTitle: "Terapia de Casal no Ipiranga (SP) e Online | Marília Santos",
  metaDescription:
    "Terapia de casal com a psicóloga Marília Santos: sessões de 1h20 no Ipiranga (SP) ou online, para melhorar a comunicação e atravessar crises juntos.",
  ogImage: "/images/og-casal.jpg",
  eyebrow: "Terapia para relacionamentos",
  h1: "Terapia de casal no Ipiranga e online",
  intro: `A terapia de casal é um espaço neutro para que vocês compreendam os próprios padrões de comunicação e de conflito — sem apontar culpados. Sou a Marília Santos, psicóloga clínica (CRP ${crp}), e acompanho casais presencialmente no Ipiranga, em São Paulo, e online.`,
  foto: fotosMarilia.consultorioPoltrona,
  fotoFoco: "object-[50%_40%]",
  fotoSelo: "Sessões de 1h20",
  fatos: [
    { icone: "tempo", texto: "Sessões de 1h20" },
    { icone: "local", texto: "Presencial no Ipiranga · SP" },
    { icone: "online", texto: "Ou online, por videochamada" },
  ],
  secoes: [
    {
      rotulo: "Quando procurar",
      titulo: "Não é preciso esperar uma crise",
      paragrafos: [
        "Muitos casais procuram a terapia quando percebem que as mesmas discussões se repetem, que conversar ficou difícil ou que a relação perdeu espaço na rotina. Outros chegam em momentos decisivos — depois de uma traição, diante de uma mudança importante ou na dúvida sobre seguir juntos.",
        "Em todos esses casos, a terapia ajuda a desacelerar, a escutar o outro de verdade e a entender o que cada um traz da própria história para a relação.",
      ],
    },
    {
      rotulo: "Como funciona",
      titulo: "Um espaço seguro para os dois",
      paragrafos: [
        "As sessões duram 1h20 e, em geral, são semanais. No início, conheço a história de vocês e o que os trouxe até aqui; a partir daí, construímos juntos os objetivos do processo.",
        "Meu papel não é escolher um lado nem dizer o que vocês devem fazer, e sim criar um espaço em que cada um possa falar e ser ouvido — para que encontrem, juntos, uma forma mais consciente de se relacionar.",
      ],
      lista: [
        "Comunicação e conflitos que se repetem",
        "Ciúme, insegurança e confiança",
        "Crises depois de uma traição",
        "Distanciamento e falta de intimidade",
        "Expectativas e projetos de vida diferentes",
        "Decidir o futuro da relação com respeito",
      ],
    },
  ],
  paraQuem: {
    rotulo: "Sinais",
    titulo: "Pode ser a hora de buscar ajuda se vocês…",
    itens: [
      "Brigam sempre pelos mesmos motivos",
      "Não conseguem mais conversar sem se magoar",
      "Estão distantes, vivendo quase como colegas de casa",
      "Passaram por uma traição e não sabem como seguir",
      "Têm dúvidas sobre o futuro da relação",
      "Querem fortalecer a relação antes de um novo passo",
    ],
  },
  passos: [
    {
      titulo: "Primeiro contato",
      texto:
        "Um de vocês me chama no WhatsApp e conta, sem compromisso, o que estão vivendo.",
    },
    {
      titulo: "Sessão inicial",
      texto:
        "Conheço a história do casal e alinhamos juntos os objetivos do processo — com sigilo absoluto.",
    },
    {
      titulo: "Acompanhamento",
      texto:
        "Sessões de 1h20, em geral semanais, no consultório do Ipiranga ou online.",
    },
  ],
  depoimentos: [4, 11, 18],
  faqs: [
    {
      pergunta: "Terapia de casal funciona mesmo?",
      resposta:
        "A terapia de casal é um espaço neutro para que o casal compreenda seus padrões de comunicação e conflito. O objetivo não é apontar culpados, e sim construir uma relação mais consciente — o que, muitas vezes, transforma a forma de estar junto.",
    },
    {
      pergunta: "E se a outra pessoa não quiser fazer terapia?",
      resposta:
        "É comum que um dos dois chegue com mais resistência. Uma primeira conversa ajuda a entender como a terapia funciona e a tirar dúvidas. E, quando só uma pessoa deseja o processo, a terapia individual também é um caminho para olhar para a relação.",
    },
    {
      pergunta: "Quanto tempo dura a terapia de casal?",
      resposta:
        "Cada sessão tem 1h20. A duração do processo varia de casal para casal e é conversada ao longo do acompanhamento.",
    },
    {
      pergunta: "A terapia de casal pode ser online?",
      resposta:
        "Sim. As sessões podem acontecer por videochamada, com a mesma duração e o mesmo sigilo do atendimento presencial no Ipiranga.",
    },
    {
      pergunta: "A terapia serve para decidir se vamos nos separar?",
      resposta:
        "A terapia não tem como objetivo manter o casal junto a qualquer custo. O foco é ajudar vocês a se entenderem melhor — e, se a decisão for seguir caminhos diferentes, a fazer isso com mais clareza e respeito.",
    },
    faqValor,
  ],
  mensagem: "Olá, Marília! Vim pelo seu site e tenho interesse na terapia de casal.",
  servico: {
    nome: "Terapia de casal",
    tipo: "Terapia de casal",
    descricao:
      "Sessões de 1h20 para casais e relacionamentos, presenciais no Ipiranga (São Paulo) ou online.",
    areaServed: "ambos",
  },
  ctaFinal: {
    titulo: "O primeiro passo pode ser de um de vocês",
    texto:
      "Me contem um pouco do que estão vivendo. Respondo pessoalmente para combinarmos a primeira sessão — no Ipiranga ou online.",
  },
};

export const dependenciaEmocional: PaginaAtendimento = {
  path: "/dependencia-emocional",
  nome: "Dependência emocional",
  metaTitle: "Dependência Emocional: Terapia com Psicóloga | Marília Santos",
  metaDescription: `Sente que se perde de si nos relacionamentos? Terapia para dependência emocional com a psicóloga Marília Santos (CRP ${crp}), no Ipiranga (SP) e online.`,
  ogImage: "/images/og-dependencia.jpg",
  eyebrow: "Terapia individual",
  h1: "Dependência emocional: terapia para amar sem se perder de si",
  intro: `Quando o medo de perder alguém começa a decidir por você, a relação deixa de ser um lugar de troca e vira um lugar de angústia. Sou a Marília Santos, psicóloga clínica (CRP ${crp}), e acompanho pessoas que querem compreender esse padrão e construir vínculos com mais autonomia — no Ipiranga, em São Paulo, ou online.`,
  foto: fotosMarilia.cafeReflexao,
  fotoFoco: "object-[50%_30%]",
  fotoSelo: "Terapia individual · 50 min",
  fatos: [
    { icone: "tempo", texto: "Sessões individuais de 50 min" },
    { icone: "local", texto: "Presencial no Ipiranga · SP" },
    { icone: "online", texto: "Ou online, para todo o Brasil" },
  ],
  secoes: [
    {
      rotulo: "Entendendo",
      titulo: "O que é dependência emocional",
      paragrafos: [
        "Dependência emocional não é um diagnóstico formal, e sim uma forma de se vincular em que a própria segurança passa a depender quase inteiramente do outro: da presença, da aprovação, da resposta à mensagem. É comum se anular para manter a relação, aceitar o que machuca ou sentir um vazio enorme diante da possibilidade de ficar só.",
        "Esse padrão costuma ter raízes na nossa história — nas primeiras experiências de amor e de cuidado — e tende a se repetir em relações diferentes: afetivas, familiares e até de amizade.",
      ],
    },
    {
      rotulo: "Como a terapia ajuda",
      titulo: "Construir relações em que você também caiba",
      paragrafos: [
        "Na terapia, olhamos com cuidado para esses padrões: de onde vêm, o que protegem e o que custam. O processo ajuda a reconhecer as próprias necessidades, a colocar limites e a se posicionar sem tanto medo de perder o outro.",
        "O objetivo não é deixar de amar ou de precisar de alguém — vínculos são essenciais —, e sim amar sem se perder de si.",
        `Com pós-graduação em Terapia Cognitivo-Comportamental e mais de ${anos} anos de experiência clínica, conduzo esse processo com escuta, profundidade e respeito ao seu tempo.`,
      ],
    },
  ],
  paraQuem: {
    rotulo: "Sinais",
    titulo: "Alguns sinais de dependência emocional",
    itens: [
      "Medo intenso de ser deixada(o) ou de ficar só",
      "Dificuldade de dizer não e de colocar limites",
      "Sensação de que a sua felicidade depende do outro",
      "Permanecer em relações que machucam",
      "Ansiedade quando o outro demora a responder",
      "Repetir o mesmo tipo de relação, com pessoas diferentes",
    ],
    nota: "Reconhecer-se em alguns desses sinais não define quem você é — mas pode ser um convite para olhar com mais cuidado para a forma como você ama.",
  },
  passos: [
    {
      titulo: "Primeiro contato",
      texto:
        "Você me chama no WhatsApp e conta, sem compromisso, um pouco do que está vivendo.",
    },
    {
      titulo: "Sessão inicial",
      texto:
        "Nos conhecemos, entendo sua história e alinhamos juntas(os) os objetivos do processo.",
    },
    {
      titulo: "Acompanhamento no seu ritmo",
      texto:
        "Sessões semanais de 50 minutos, presenciais no Ipiranga ou online.",
    },
  ],
  depoimentos: [0, 8, 14],
  faqs: [
    {
      pergunta: "Dependência emocional tem tratamento?",
      resposta:
        "Sim, a dependência emocional pode ser trabalhada na psicoterapia. O processo ajuda a compreender a origem do padrão e a desenvolver formas mais seguras de se relacionar. O tempo de cada processo é individual.",
    },
    {
      pergunta: "Preciso estar em um relacionamento para fazer terapia?",
      resposta:
        "Não. Muitas pessoas procuram a terapia depois de um término, entre uma relação e outra ou justamente para entender por que repetem os mesmos padrões.",
    },
    {
      pergunta: "Dependência emocional só acontece em relacionamentos amorosos?",
      resposta:
        "Não. Ela também pode aparecer em relações familiares, de amizade e até no trabalho — sempre que a própria segurança passa a depender demais da aprovação do outro.",
    },
    {
      pergunta: "A terapia para dependência emocional pode ser online?",
      resposta:
        "Sim. As sessões individuais de 50 minutos podem ser presenciais, no Ipiranga, ou online, para pessoas de todo o Brasil.",
    },
    {
      pergunta: "E se eu estiver em uma relação violenta?",
      resposta:
        "Se você sofre ameaças ou qualquer tipo de violência, procure ajuda o quanto antes: ligue 190 em caso de emergência ou 180 (Central de Atendimento à Mulher). A terapia pode ser um apoio importante nesse caminho, junto com a rede de proteção.",
    },
  ],
  mensagem:
    "Olá, Marília! Vim pelo seu site e gostaria de conversar sobre terapia para dependência emocional.",
  servico: {
    nome: "Terapia para dependência emocional",
    tipo: "Psicoterapia individual",
    descricao:
      "Terapia individual de 50 minutos para dependência emocional e padrões nos relacionamentos, presencial no Ipiranga (São Paulo) ou online.",
    areaServed: "ambos",
  },
  ctaFinal: {
    titulo: "Você não precisa atravessar isso sozinha(o)",
    texto:
      "Me conte um pouco do que você está vivendo. Respondo pessoalmente para conversarmos sobre o melhor caminho para o seu momento.",
  },
};

export const paginas = [
  psicologaIpiranga,
  terapiaOnline,
  terapiaDeCasal,
  dependenciaEmocional,
];
