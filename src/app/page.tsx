import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Reveal from "@/components/Reveal";
import CarrosselAvaliacoes from "@/components/avaliacoes/CarrosselAvaliacoes";
import Estrelas from "@/components/avaliacoes/Estrelas";
import { avaliacoes, google } from "@/lib/avaliacoes";
import { fotosEvento, fotosMarilia } from "@/lib/fotos";
import {
  evento,
  formatBRL,
  inscricoesAbertas,
  mensagens,
  proximoEncontro,
  site,
  whatsappUrl,
} from "@/lib/site";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  ClockIcon,
  CoffeeIcon,
  FlowerIcon,
  GoogleIcon,
  HeartIcon,
  MapPinIcon,
  VideoIcon,
  WhatsAppIcon,
} from "@/components/icons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const servicos = [
  {
    titulo: "Terapia individual",
    duracao: "Sessões de 50 min",
    descricao:
      "Um espaço só seu, para compreender seus padrões, fortalecer sua autonomia emocional e se posicionar com mais clareza nas relações.",
    imagem: fotosMarilia.consultorioPoltrona.src,
    alt: "Marília Santos na poltrona do consultório, no Ipiranga",
    foco: "object-[50%_72%]",
    mensagem: mensagens.individual,
    pagina: "/dependencia-emocional",
  },
  {
    titulo: "Terapia para relacionamentos",
    duracao: "Sessões de 1h20",
    descricao:
      "Terapia de casal e de vínculos: para melhorar a comunicação, compreender os conflitos e construir uma relação mais consciente — juntos.",
    imagem: fotosMarilia.museuDoIpiranga.src,
    alt: fotosMarilia.museuDoIpiranga.alt,
    foco: "object-[62%_40%]",
    mensagem: mensagens.relacionamentos,
    pagina: "/terapia-de-casal",
  },
  {
    titulo: "Grupos terapêuticos",
    duracao: "Encontros em grupo",
    descricao:
      "Espaço de troca e elaboração emocional, com foco em vínculos, pertencimento e nos padrões que repetimos ao amar.",
    imagem: fotosEvento.mariliaConduzindo.src,
    alt: "Marília Santos conduzindo um encontro do grupo terapêutico Vamos falar de amor?",
    foco: "object-[35%_40%]",
    mensagem: mensagens.grupos,
    pagina: "/evento",
  },
];

const sinais = [
  "Você repete os mesmos padrões em relacionamentos diferentes",
  "Sente dependência emocional ou medo de ficar só",
  "Vive conflitos constantes com quem ama",
  "Tem dificuldade de se posicionar e dizer não",
  "Carrega términos e perdas que ainda doem",
  "Sente ansiedade, insegurança ou ciúme pesando na relação",
];

const passos = [
  {
    titulo: "Primeiro contato",
    texto:
      "Você me chama no WhatsApp e conta, sem compromisso, um pouco do que está vivendo e do que procura.",
  },
  {
    titulo: "Sessão inicial",
    texto:
      "Nos conhecemos, entendo sua história e alinhamos juntas(os) os objetivos do processo — com sigilo absoluto.",
  },
  {
    titulo: "Acompanhamento no seu ritmo",
    texto:
      "Sessões semanais, online ou presenciais no Ipiranga. Um processo construído com profundidade e respeito ao seu tempo.",
  },
];

const faqs = [
  {
    pergunta: "Como funciona a terapia online?",
    resposta:
      "As sessões acontecem por videochamada, em plataforma segura, com a mesma duração, sigilo e qualidade do atendimento presencial. Basta um lugar tranquilo e uma boa conexão — atendo pacientes de todo o Brasil.",
  },
  {
    pergunta: "Qual o valor das sessões?",
    resposta:
      "Os valores são informados no primeiro contato pelo WhatsApp, de acordo com a modalidade (individual ou para relacionamentos) e a frequência combinada. Me chama sem compromisso. 😊",
  },
  {
    pergunta: "Com que frequência acontecem as sessões?",
    resposta:
      "Em geral, as sessões são semanais — é o ritmo que permite continuidade e profundidade ao processo. A frequência ideal para o seu momento é combinada na sessão inicial.",
  },
  {
    pergunta: "A terapia é sigilosa?",
    resposta:
      "Sim, completamente. O sigilo é garantido pelo Código de Ética Profissional do Psicólogo e vale para tudo o que é compartilhado em sessão, no online e no presencial.",
  },
  {
    pergunta: "Terapia de casal funciona mesmo?",
    resposta:
      "A terapia para relacionamentos é um espaço neutro para que o casal compreenda seus padrões de comunicação e conflito. O objetivo não é apontar culpados, e sim construir uma relação mais consciente — o que, muitas vezes, transforma a forma de estar junto.",
  },
  {
    pergunta: "Onde ficam os atendimentos presenciais?",
    resposta: `No Ipiranga, em São Paulo — ${site.endereco.rua}. O consultório fica em região de fácil acesso, e também há a opção de atendimento 100% online.`,
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.pergunta,
    acceptedAnswer: { "@type": "Answer", text: f.resposta },
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>
        {/* ===== HERO ===== */}
        <section className="wash grain relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <p className="inline-flex items-center gap-2 rounded-full border border-blush-300/60 bg-cream/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-plum-700 uppercase backdrop-blur">
                  <FlowerIcon className="h-3.5 w-3.5 text-rose-400" />
                  Marília Santos · CRP {site.crp}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display mt-5 text-4xl leading-[1.08] font-semibold text-plum-900 sm:text-5xl lg:text-[3.4rem]">
                  <span className="mb-4 block font-sans text-base font-semibold tracking-wide text-plum-600 sm:text-lg">
                    Psicóloga em São Paulo (Ipiranga) e online
                  </span>
                  Psicoterapia para relações mais{" "}
                  <em className="text-plum-600 not-italic underline decoration-rose-300 decoration-4 underline-offset-8">
                    conscientes
                  </em>{" "}
                  e saudáveis
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  Um espaço de escuta para compreender seus padrões afetivos,
                  fortalecer sua autonomia emocional e construir vínculos mais
                  seguros — com os outros e com você.
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whatsappUrl(mensagens.agendar)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-7 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift"
                  >
                    <WhatsAppIcon />
                    Agendar uma conversa
                  </a>
                  <Link
                    href="#atendimentos"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-plum-300/50 bg-cream/70 px-7 py-4 text-base font-semibold text-plum-700 backdrop-blur transition-colors hover:bg-blush-50"
                  >
                    Conhecer os atendimentos
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <a
                  href="#avaliacoes"
                  className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-cream/80 py-1.5 pr-4 pl-1.5 text-sm text-ink-soft shadow-card backdrop-blur transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
                    <GoogleIcon className="h-4 w-4" />
                  </span>
                  <Estrelas className="h-3.5 w-3.5" />
                  <span>
                    <strong className="font-semibold text-plum-900">
                      {google.nota}
                    </strong>{" "}
                    · {google.total} avaliações
                    <span className="hidden sm:inline"> no Google</span>
                  </span>
                </a>
              </Reveal>
              <Reveal delay={360}>
                <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
                  <li className="inline-flex items-center gap-2">
                    <HeartIcon className="h-4 w-4 text-rose-400" />
                    +{site.anosExperiencia} anos de experiência clínica
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <VideoIcon className="h-4 w-4 text-rose-400" />
                    Online para todo o Brasil
                  </li>
                  <li className="inline-flex items-center gap-2">
                    <MapPinIcon className="h-4 w-4 text-rose-400" />
                    Presencial no Ipiranga · SP
                  </li>
                </ul>
              </Reveal>
            </div>

            <Reveal delay={200} className="relative mx-auto w-full max-w-sm lg:max-w-md">
              <div
                aria-hidden
                className="float-slow absolute -top-8 -right-6 h-28 w-28 rounded-full bg-lilac-200/70 blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-10 -left-8 h-36 w-36 rounded-full bg-rose-300/50 blur-3xl"
              />
              <div className="arch relative aspect-[4/5] overflow-hidden border-8 border-cream shadow-lift">
                <Image
                  src={fotosMarilia.retrato.src}
                  alt={fotosMarilia.retrato.alt}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 1024px) 384px, 448px"
                  className="object-cover object-[50%_22%]"
                />
              </div>
              <div className="absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-full bg-cream px-5 py-2.5 shadow-card">
                <p className="text-sm font-semibold text-plum-800">
                  Marília Santos
                  <span className="ml-2 font-normal text-ink-soft">
                    Psicóloga · CRP {site.crp}
                  </span>
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== ATENDIMENTOS ===== */}
        <section id="atendimentos" className="scroll-mt-24 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Atendimentos
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                Como posso te acompanhar
              </h2>
              <p className="mt-4 text-lg text-ink-soft">
                Cada história pede um cuidado. Os atendimentos acontecem{" "}
                <Link
                  href="/psicologa-ipiranga"
                  className="font-medium text-plum-700 underline decoration-rose-300 underline-offset-4 hover:text-plum-900"
                >
                  presencialmente no Ipiranga
                </Link>{" "}
                ou{" "}
                <Link
                  href="/terapia-online"
                  className="font-medium text-plum-700 underline decoration-rose-300 underline-offset-4 hover:text-plum-900"
                >
                  online
                </Link>
                , sempre com escuta, profundidade e respeito ao seu tempo.
              </p>
            </Reveal>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {servicos.map((s, i) => (
                <Reveal
                  key={s.titulo}
                  delay={i * 100}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-porcelain shadow-card transition-all hover:-translate-y-1.5 hover:shadow-lift"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={s.imagem}
                      alt={s.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 768px) 100vw, 360px"
                      className={`object-cover transition-transform duration-700 group-hover:scale-105 ${s.foco}`}
                    />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-plum-700 backdrop-blur">
                      <ClockIcon className="h-3.5 w-3.5" />
                      {s.duracao}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-plum-900">
                      {s.titulo}
                    </h3>
                    <p className="mt-3 flex-1 leading-relaxed text-ink-soft">
                      {s.descricao}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-blush-100 pt-4">
                      <Link
                        href={s.pagina}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-plum-600 transition-colors hover:text-plum-800"
                      >
                        Saiba mais
                        <span className="sr-only"> sobre {s.titulo.toLowerCase()}</span>
                        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <a
                        href={whatsappUrl(s.mensagem)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-plum-800"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Agendar
                      </a>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== SOBRE ===== */}
        <section id="sobre" className="scroll-mt-24 overflow-hidden py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal className="relative mx-auto mb-10 w-full max-w-sm sm:mb-0">
              <div
                aria-hidden
                className="absolute -top-6 -left-6 h-full w-full rounded-[2rem] bg-blush-200"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
                <Image
                  src={fotosMarilia.consultorio.src}
                  alt={fotosMarilia.consultorio.alt}
                  fill
                  quality={85}
                  sizes="384px"
                  className="object-cover object-[50%_30%]"
                />
              </div>
              <div className="absolute -bottom-10 -left-4 w-28 overflow-hidden rounded-2xl border-4 border-cream shadow-lift sm:-left-12 sm:w-36">
                <div className="relative aspect-[3/4]">
                  <Image
                    src={fotosMarilia.ipirangaRetrato.src}
                    alt={fotosMarilia.ipirangaRetrato.alt}
                    fill
                    quality={85}
                    sizes="144px"
                    className="object-cover object-[50%_25%]"
                  />
                </div>
              </div>
              <div className="absolute -right-4 -bottom-6 rounded-2xl bg-cream p-4 shadow-card sm:-right-8">
                <p className="font-display text-3xl font-semibold text-plum-700">
                  +{site.anosExperiencia}
                </p>
                <p className="text-xs text-ink-soft">
                  anos de
                  <br />
                  experiência
                </p>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  Quem te acompanha
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                  Cuidar das relações é, muitas vezes, cuidar de si.
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <div className="mt-6 space-y-4 leading-relaxed text-ink-soft">
                  <p>
                    Sou a Marília Santos, psicóloga clínica no Ipiranga, em São
                    Paulo, e também atendo online, para todo o Brasil. Acompanho
                    pessoas que desejam compreender e transformar suas
                    formas de amar, se vincular e se posicionar nas relações —
                    sejam elas afetivas, familiares ou consigo mesmas.
                  </p>
                  <p>
                    Questões como dependência emocional, dificuldades nos
                    relacionamentos, padrões repetitivos e conflitos ligados ao
                    amor e ao pertencimento podem ser trabalhadas com
                    profundidade e respeito ao seu tempo.
                  </p>
                  <p className="font-medium text-plum-800">
                    A psicoterapia é um espaço de escuta, construção e mudança.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={180}>
                <ul className="mt-8 space-y-3">
                  {[
                    "Graduação em Psicologia — Universidade São Marcos (2010)",
                    "Especialização em Psicologia da Saúde e Hospitalar — PUC-SP",
                    "Pós-graduação em Terapia Cognitivo-Comportamental — PUC-RS",
                    "Formação complementar em Coaching Ontológico",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-200 text-plum-700">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-ink-soft">{f}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ===== AVALIAÇÕES ===== */}
        <section id="avaliacoes" className="scroll-mt-24 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
              <Reveal className="max-w-2xl">
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  Avaliações
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                  Palavras de quem já caminhou comigo
                </h2>
                <p className="mt-4 text-lg text-ink-soft">
                  Relatos deixados espontaneamente no Google por pessoas que
                  passaram pelo consultório.
                </p>
              </Reveal>

              <Reveal delay={120}>
                <div className="rounded-3xl border border-blush-100 bg-porcelain p-6 shadow-card sm:w-80">
                  <p className="flex items-center gap-2 text-sm font-semibold text-ink-soft">
                    <GoogleIcon className="h-5 w-5" />
                    Avaliações no Google
                  </p>
                  <div className="mt-3 flex items-center gap-4">
                    <p className="font-display text-5xl leading-none font-semibold text-plum-900">
                      {google.nota}
                    </p>
                    <div>
                      <Estrelas className="h-5 w-5" />
                      <p className="mt-1 text-sm text-ink-soft">
                        {google.total} avaliações
                      </p>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-blush-200/70 pt-4 text-sm font-semibold">
                    <a
                      href={google.perfilUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-plum-600 transition-colors hover:text-plum-800"
                    >
                      Ver no Google
                      <ArrowRightIcon className="h-4 w-4 -rotate-45" />
                    </a>
                    <a
                      href={google.avaliarUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink-soft transition-colors hover:text-plum-800"
                    >
                      Deixar uma avaliação
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={160} className="mt-12">
              <CarrosselAvaliacoes avaliacoes={avaliacoes}>
                <p className="max-w-md text-xs leading-relaxed text-ink-soft/80">
                  Nomes abreviados para preservar quem avaliou. Cada processo
                  terapêutico é único — os relatos refletem experiências
                  individuais.
                </p>
              </CarrosselAvaliacoes>
            </Reveal>
          </div>
        </section>

        {/* ===== SINAIS ===== */}
        <section className="bg-plum-900 py-20 text-blush-100 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-300 uppercase">
                  Quando buscar terapia?
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
                  Se algo aqui parece a sua história, você não está só.
                </h2>
                <p className="mt-5 leading-relaxed text-blush-200/85">
                  Muitas vezes seguimos repetindo roteiros que nos fazem sofrer
                  — não por falta de vontade de mudar, mas porque ainda não
                  tivemos espaço para compreendê-los. A terapia é esse espaço.
                </p>
                <Link
                  href="/dependencia-emocional"
                  className="mt-4 flex w-max items-center gap-1.5 text-sm font-semibold text-rose-300 transition-colors hover:text-white"
                >
                  Entenda a dependência emocional
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappUrl(mensagens.agendar)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-plum-800 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Quero dar o primeiro passo
                </a>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {sinais.map((s, i) => (
                  <Reveal
                    key={s}
                    as="li"
                    delay={i * 70}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <HeartIcon className="h-5 w-5 text-rose-300" />
                    <p className="mt-3 text-[0.95rem] leading-snug text-blush-100">
                      {s}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===== COMO FUNCIONA ===== */}
        <section id="como-funciona" className="scroll-mt-24 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Como funciona
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                Começar é mais simples do que parece
              </h2>
            </Reveal>
            <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              <div
                aria-hidden
                className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-blush-300 md:block"
              />
              {passos.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 120} className="relative text-center">
                  <div className="font-display relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-plum-700 text-xl font-semibold text-white shadow-card">
                    {i + 1}
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold text-plum-900">
                    {p.titulo}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ink-soft">
                    {p.texto}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== BANNER EVENTO ===== */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="wash-event grain relative overflow-hidden rounded-[2.5rem] px-6 py-10 shadow-soft sm:px-12 sm:py-14">
              <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full bg-cream/80 px-4 py-1.5 text-xs font-semibold tracking-wide text-latte-800 uppercase backdrop-blur">
                    <CoffeeIcon className="h-4 w-4" />
                    {proximoEncontro
                      ? `${proximoEncontro.rotulo ?? "Próximo encontro"} · ${proximoEncontro.data} · ${evento.local}`
                      : `Grupo terapêutico · ${evento.local}`}
                  </p>
                  <h2 className="font-display mt-4 text-3xl font-semibold text-plum-900 sm:text-4xl lg:text-[2.6rem]">
                    {evento.nome}
                  </h2>
                  {proximoEncontro ? (
                    <>
                      <p className="font-display mt-2 text-xl font-medium text-plum-700 sm:text-2xl">
                        {proximoEncontro.titulo}
                      </p>
                      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                        {proximoEncontro.pergunta} Um encontro para conversar
                        sobre as relações que dezembro desperta — com mais
                        consciência, limites e acolhimento.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-plum-800">
                        <span className="inline-flex items-center gap-2">
                          <CalendarIcon className="h-4 w-4 text-latte-600" />
                          {proximoEncontro.dataLonga}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <ClockIcon className="h-4 w-4 text-latte-600" />
                          {evento.horario}
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <HeartIcon className="h-4 w-4 text-latte-600" />
                          {formatBRL(evento.precoPorEncontro)}
                        </span>
                      </div>
                    </>
                  ) : (
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
                      Encontros em grupo para compreender por que amamos como
                      amamos — em um ambiente acolhedor, intimista e com um bom
                      café.
                    </p>
                  )}
                  <Link
                    href="/evento"
                    className="group mt-8 inline-flex items-center gap-3 rounded-full bg-plum-700 px-8 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift"
                  >
                    {inscricoesAbertas ? "Conhecer o encontro e se inscrever" : "Conhecer o evento"}
                    <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                <Link
                  href="/evento"
                  aria-label={`Ver fotos e detalhes do ${evento.nome}`}
                  className="group relative mx-auto block w-full max-w-md lg:max-w-none"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border-8 border-cream shadow-lift transition-transform duration-500 group-hover:-rotate-1 lg:aspect-[4/4.2]">
                    <Image
                      src={fotosEvento.mariliaChegando.src}
                      alt={fotosEvento.mariliaChegando.alt}
                      fill
                      quality={85}
                      sizes="(max-width: 1024px) 448px, 420px"
                      className="object-cover object-[50%_45%] transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-plum-800 shadow-card">
                    <HeartIcon className="h-3.5 w-3.5 text-rose-400" />
                    Primeira jornada · {evento.primeiraJornada}
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="duvidas" className="scroll-mt-24 bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal className="text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Dúvidas frequentes
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                O que você precisa saber antes de começar
              </h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {faqs.map((f, i) => (
                <Reveal key={f.pergunta} delay={i * 60}>
                  <details className="faq group rounded-2xl border border-blush-200 bg-porcelain px-6 py-1 transition-colors open:bg-blush-50">
                    <summary className="flex items-center justify-between gap-4 py-4">
                      <span className="font-display text-lg font-medium text-plum-900">
                        {f.pergunta}
                      </span>
                      <span className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush-200 text-lg font-medium text-plum-700">
                        +
                      </span>
                    </summary>
                    <p className="pb-5 leading-relaxed text-ink-soft">
                      {f.resposta}
                    </p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ===== CONTATO ===== */}
        <section id="contato" className="wash grain relative scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <Reveal className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:order-none">
                <div className="arch relative aspect-[4/5] overflow-hidden border-8 border-cream shadow-lift">
                  <Image
                    src={fotosMarilia.online.src}
                    alt={fotosMarilia.online.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 640px) 320px, 384px"
                    className="object-cover object-[50%_35%]"
                  />
                </div>
                <p className="absolute -bottom-4 left-1/2 inline-flex w-max -translate-x-1/2 items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-plum-800 shadow-card">
                  <VideoIcon className="h-4 w-4 text-rose-400" />
                  Online para todo o Brasil
                </p>
              </Reveal>
              <div>
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  Contato
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                  O primeiro passo pode ser uma simples mensagem
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
                  Me conte um pouco do que você está vivendo. Vou te responder
                  pessoalmente para conversarmos sobre o melhor caminho para o
                  seu momento.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappUrl(mensagens.agendar)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-7 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift"
                  >
                    <WhatsAppIcon />
                    Chamar no WhatsApp
                  </a>
                </div>
              </Reveal>
              <Reveal delay={120} className="mt-10">
                <div className="rounded-3xl bg-cream p-7 shadow-soft sm:p-8">
                  <ul className="grid gap-6 sm:grid-cols-2">
                    <li className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-plum-700">
                        <WhatsAppIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-plum-900">WhatsApp</p>
                        <a
                          href={whatsappUrl(mensagens.agendar)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-ink-soft hover:text-plum-700"
                        >
                          {site.telefoneDisplay}
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-plum-700">
                        <MapPinIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-plum-900">
                          Consultório
                        </p>
                        <p className="text-ink-soft">
                          {site.endereco.rua} · {site.endereco.bairro}
                          <br />
                          {site.endereco.cidadeUf}
                        </p>
                        <a
                          href={site.endereco.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-plum-600 hover:text-plum-800"
                        >
                          Como chegar
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </li>
                    <li className="flex items-start gap-4 sm:col-span-2">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blush-100 text-plum-700">
                        <VideoIcon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-plum-900">
                          Atendimento online
                        </p>
                        <p className="text-ink-soft">
                          Para todo o Brasil, por videochamada segura.
                        </p>
                        <Link
                          href="/terapia-online"
                          className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-plum-600 hover:text-plum-800"
                        >
                          Como funciona a terapia online
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </li>
                  </ul>
                </div>
              </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
