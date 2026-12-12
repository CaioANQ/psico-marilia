/**
 * Fotos profissionais usadas no site. Os arquivos em public/images já estão
 * otimizados (2000 px no lado maior); o next/image gera as versões menores.
 */

export type Foto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const retrato = { width: 1333, height: 2000 };
const paisagem = { width: 2000, height: 1333 };

/** Ensaio da Marília — consultório, Museu do Ipiranga e café */
export const fotosMarilia = {
  retrato: {
    src: "/images/marilia/retrato.jpg",
    alt: "Marília Santos, psicóloga clínica, sorrindo",
    ...retrato,
  },
  consultorio: {
    src: "/images/marilia/consultorio.jpg",
    alt: "Marília Santos sentada na poltrona do consultório, sorrindo",
    ...retrato,
  },
  consultorioPoltrona: {
    src: "/images/marilia/consultorio-poltrona.jpg",
    alt: "Marília Santos na poltrona do consultório, com luz natural da janela",
    ...retrato,
  },
  online: {
    src: "/images/marilia/online.jpg",
    alt: "Marília Santos sorrindo diante do notebook, pronta para uma sessão online",
    ...retrato,
  },
  museuDoIpiranga: {
    src: "/images/marilia/museu-do-ipiranga.jpg",
    alt: "Marília Santos sorrindo em frente ao Museu do Ipiranga",
    ...paisagem,
  },
  ipirangaRetrato: {
    src: "/images/marilia/ipiranga-retrato.jpg",
    alt: "Retrato de Marília Santos nos jardins do Museu do Ipiranga",
    ...retrato,
  },
  cafe: {
    src: "/images/marilia/cafe.jpg",
    alt: "Marília Santos sorrindo com uma xícara de café nas mãos",
    ...retrato,
  },
  cafeReflexao: {
    src: "/images/marilia/cafe-reflexao.jpg",
    alt: "Marília Santos em um café, segurando uma xícara e olhando pela janela, pensativa",
    ...retrato,
  },
} satisfies Record<string, Foto>;

/** Primeira jornada do "Vamos falar de amor?" (set/out) no Kiki Café */
export const fotosEvento = {
  mesaConversa: {
    src: "/images/evento/mesa-conversa.jpg",
    alt: "Participantes conversando e rindo ao redor da mesa, sob luzes quentes do Kiki Café",
    ...paisagem,
  },
  caderno: {
    src: "/images/evento/caderno.jpg",
    alt: "Caderno com as anotações do primeiro encontro: “Por que amamos como amamos”",
    ...paisagem,
  },
  mariliaConduzindo: {
    src: "/images/evento/marilia-conduzindo.jpg",
    alt: "Marília Santos se inclinando para orientar uma atividade com o grupo",
    ...paisagem,
  },
  ambiente: {
    src: "/images/evento/ambiente.jpg",
    alt: "Vista do Kiki Café com o grupo reunido em torno da mesa durante o encontro",
    ...paisagem,
  },
  mariliaChegando: {
    src: "/images/evento/marilia-chegando.jpg",
    alt: "Marília Santos, de costas, caminhando em direção ao grupo reunido no café",
    ...retrato,
  },
  partilha: {
    src: "/images/evento/partilha.jpg",
    alt: "Participante de pé compartilhando uma reflexão com o grupo",
    ...paisagem,
  },
  risadas: {
    src: "/images/evento/risadas.jpg",
    alt: "Participante sorrindo durante a conversa, com flores sobre a mesa",
    ...retrato,
  },
  mariliaAnotando: {
    src: "/images/evento/marilia-anotando.jpg",
    alt: "Marília Santos fazendo anotações enquanto escuta o grupo",
    ...paisagem,
  },
  escrita: {
    src: "/images/evento/escrita.jpg",
    alt: "Participantes escrevendo suas respostas em post-its durante uma atividade",
    ...paisagem,
  },
  conversa: {
    src: "/images/evento/conversa.jpg",
    alt: "Marília Santos conversando de perto com as participantes durante uma atividade",
    ...paisagem,
  },
  roda: {
    src: "/images/evento/roda.jpg",
    alt: "Grupo reunido em roda de conversa à mesa do café",
    ...paisagem,
  },
  turma: {
    src: "/images/evento/turma.jpg",
    alt: "Foto da turma reunida com Marília Santos, segurando um cartaz de post-its com a pergunta “O que é o amor?”",
    ...retrato,
  },
} satisfies Record<string, Foto>;

/**
 * Ordem da galeria da landing (fotos que não estão no topo da página).
 * O mosaico usa colunas CSS, preenchidas de cima para baixo. Com 3 retratos e
 * 6 paisagens nesta ordem, as colunas terminam alinhadas tanto em 3 colunas
 * (desktop: um retrato + duas paisagens cada) quanto em 2 (celular).
 */
export const galeriaEvento: Foto[] = [
  fotosEvento.ambiente,
  fotosEvento.mariliaChegando,
  fotosEvento.partilha,
  fotosEvento.risadas,
  fotosEvento.conversa,
  fotosEvento.escrita,
  fotosEvento.mariliaAnotando,
  fotosEvento.roda,
  fotosEvento.turma,
];
