import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import InscricaoCard from "@/components/evento/InscricaoCard";
import GaleriaEvento from "@/components/evento/GaleriaEvento";
import Estrelas from "@/components/avaliacoes/Estrelas";
import { google } from "@/lib/avaliacoes";
import { fotosEvento, fotosMarilia, galeriaEvento } from "@/lib/fotos";
import {
  encontrosDisponiveis,
  encontrosRealizados,
  evento,
  formatBRL,
  inscricoesAbertas,
  mensagens,
  nomeDoEncontro,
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
  WhatsAppIcon,
} from "@/components/icons";
import { ids } from "@/lib/seo";

const prox = proximoEncontro;

/** "Quinta, 17 de dezembro" */
const dataDoProximo = prox
  ? `${prox.diaSemana ? `${prox.diaSemana.split("-")[0].replace(/^./, (c) => c.toUpperCase())}, ` : ""}${prox.dataLonga}`
  : null;

export const metadata: Metadata = {
  title: prox
    ? `Vamos falar de amor? ☕ ${prox.rotulo ?? "Próximo encontro"} · ${prox.data} no Kiki Café`
    : "Vamos falar de amor? ☕ Grupo terapêutico no Kiki Café · Ipiranga",
  description: `${evento.descricaoCurta} Inscrição rápida e pagamento por PIX.`,
  alternates: { canonical: "/evento" },
  openGraph: {
    title: prox
      ? `Vamos falar de amor? ☕ ${prox.titulo}`
      : "Vamos falar de amor? ☕",
    url: "/evento",
    description: evento.descricaoCurta,
    images: [{ url: "/images/og-evento.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vamos falar de amor? ☕",
    description: evento.descricaoCurta,
    images: ["/images/og-evento.jpg"],
  },
};

const eventoJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: evento.nome,
          item: `${site.url}/evento`,
        },
      ],
    },
    // Apenas os encontros que ainda vão acontecer — encontros já realizados
    // não devem aparecer como eventos disponíveis nos resultados de busca.
    ...encontrosDisponiveis.map((e) => ({
      "@type": "Event",
      name: `${evento.nome} — ${nomeDoEncontro(e)}: ${e.titulo}`,
      description: `${e.pergunta} ${e.descricao?.join(" ") ?? ""} Grupo terapêutico conduzido pela psicóloga Marília Santos (CRP 06/110313), no ${evento.local}, Ipiranga — São Paulo.`.replace(/\s+/g, " "),
      startDate: `${e.iso}T19:00:00-03:00`,
      endDate: `${e.iso}T20:30:00-03:00`,
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      image: [
        `${site.url}/images/og-evento.jpg`,
        `${site.url}${fotosEvento.mariliaChegando.src}`,
      ],
      inLanguage: "pt-BR",
      location: {
        "@type": "Place",
        name: `${evento.local} — ${evento.sala}`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Rua Bom Pastor, 2224 — Sala 1404",
          addressLocality: "São Paulo",
          addressRegion: "SP",
          addressCountry: "BR",
        },
      },
      organizer: {
        "@type": "Person",
        "@id": ids.marilia,
        name: "Marília Santos",
        url: site.url,
      },
      performer: { "@type": "Person", "@id": ids.marilia, name: "Marília Santos" },
      offers: {
        "@type": "Offer",
        price: evento.precoPorEncontro.toFixed(2),
        priceCurrency: "BRL",
        availability: "https://schema.org/InStock",
        url: `${site.url}/evento`,
        validFrom: "2026-12-11",
      },
    })),
  ],
};

const paraQuemPadrao = [
  "Sente que seus relacionamentos seguem sempre o mesmo roteiro",
  "Quer entender por que se aproxima de determinadas pessoas",
  "Deseja construir vínculos mais conscientes e saudáveis",
  "Gosta de trocar experiências em um ambiente acolhedor (com um bom café ☕)",
];

const paraQuem = prox?.paraQuem ?? paraQuemPadrao;

const comoParticipar = [
  {
    titulo: "Preencha a inscrição",
    texto: "Leva menos de um minuto: nome, WhatsApp e e-mail.",
  },
  {
    titulo: "Pague via PIX",
    texto: "O QR Code aparece na hora, já com o valor certinho.",
  },
  {
    titulo: "Envie o comprovante",
    texto: "Mande no WhatsApp e pronto: sua vaga está confirmada. 💗",
  },
];

const faqsEvento = [
  {
    pergunta: "Preciso ter participado dos encontros anteriores?",
    resposta:
      "Não. Cada encontro do Vamos falar de amor? tem tema próprio e é completo em si. Você pode chegar agora, mesmo sem ter participado da primeira jornada.",
  },
  {
    pergunta: "Preciso já ter feito terapia antes?",
    resposta:
      "Não. O grupo é aberto a qualquer pessoa interessada em compreender melhor suas relações — solteira, namorando ou casada. Não é preciso nenhuma experiência prévia.",
  },
  {
    pergunta: "É terapia em grupo?",
    resposta:
      "É um grupo terapêutico de reflexão conduzido por psicóloga, com atividades e discussões baseadas na Psicologia. É um espaço de escuta e troca — e não substitui a psicoterapia individual.",
  },
  {
    pergunta: "Quanto custa e como funciona o pagamento?",
    resposta: `O encontro custa ${formatBRL(evento.precoPorEncontro)}, pago por PIX (o QR Code aparece logo depois da inscrição). A vaga é confirmada quando você envia o comprovante pelo WhatsApp.`,
  },
  {
    pergunta: "E se eu pagar e não puder ir?",
    resposta:
      "Sem estresse: me chama no WhatsApp que encontramos juntas(os) a melhor solução.",
  },
];

export default function EventoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventoJsonLd) }}
      />
      {/* Header enxuto da landing */}
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/logo.png"
              alt="Logo Marília Santos Psicóloga"
              width={44}
              height={44}
              className="h-11 w-11"
              priority
            />
            <span className="leading-tight">
              <span className="font-display block text-lg font-semibold text-plum-800">
                Marília Santos
              </span>
              <span className="block text-[0.68rem] tracking-[0.14em] text-ink-soft uppercase">
                Psicóloga · CRP {site.crp}
              </span>
            </span>
          </Link>
          {inscricoesAbertas && (
            <a
              href="#inscricao"
              className="hidden items-center gap-2 rounded-full bg-plum-700 px-6 py-3 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 sm:inline-flex"
            >
              Quero me inscrever
            </a>
          )}
        </div>
      </header>

      <main>
        {/* ===== HERO ===== */}
        <section className="wash-event grain relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
          <div
            aria-hidden
            className="float-slow absolute top-24 right-[8%] hidden text-latte-600/40 lg:block"
          >
            <CoffeeIcon className="h-20 w-20" />
          </div>
          <div
            aria-hidden
            className="absolute top-[22rem] left-[6%] hidden text-rose-300/50 lg:block"
          >
            <FlowerIcon className="h-16 w-16" />
          </div>

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
            <Reveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-latte-200 bg-cream/80 px-5 py-2 text-xs font-semibold tracking-wide text-latte-800 uppercase backdrop-blur">
                <CoffeeIcon className="h-4 w-4" />
                {prox
                  ? `${prox.rotulo ?? "Próximo encontro"} · ${evento.local}`
                  : `Grupo terapêutico · ${evento.local}`}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="font-display mt-6 text-5xl leading-[1.02] font-semibold text-plum-900 sm:text-6xl lg:text-7xl">
                Vamos falar
                <br />
                de <em className="text-plum-600 not-italic underline decoration-rose-300 decoration-8 underline-offset-[10px]">amor</em>?
              </h1>
            </Reveal>
            {prox && (
              <Reveal delay={140}>
                <p className="font-display mx-auto mt-7 max-w-2xl text-2xl leading-snug font-medium text-plum-700 sm:text-3xl">
                  {prox.titulo}
                </p>
              </Reveal>
            )}
            <Reveal delay={200}>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
                {prox ? (
                  <>
                    {prox.pergunta} Uma noite para conversar sobre as relações
                    que dezembro desperta em nós — em um ambiente acolhedor,
                    intimista e com um bom café.
                  </>
                ) : (
                  <>
                    Você já se perguntou por que alguns relacionamentos parecem
                    seguir sempre o mesmo roteiro? Encontros em um ambiente
                    acolhedor, intimista e com um bom café para refletir sobre
                    nossas histórias, crenças e experiências afetivas.
                  </>
                )}
              </p>
            </Reveal>
            {prox && (
              <Reveal delay={260}>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-plum-800">
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2.5 shadow-card">
                    <CalendarIcon className="h-4 w-4 text-latte-600" />
                    {dataDoProximo}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2.5 shadow-card">
                    <ClockIcon className="h-4 w-4 text-latte-600" />
                    {evento.horario}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream/90 px-4 py-2.5 shadow-card">
                    <MapPinIcon className="h-4 w-4 text-latte-600" />
                    {evento.local} · Ipiranga
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-4 py-2.5 text-white shadow-card">
                    <HeartIcon className="h-4 w-4" />
                    {formatBRL(evento.precoPorEncontro)}
                  </span>
                </div>
              </Reveal>
            )}
            <Reveal delay={320}>
              {inscricoesAbertas ? (
                <>
                  <a
                    href="#inscricao"
                    className="group mt-10 inline-flex items-center gap-3 rounded-full bg-plum-700 px-9 py-4.5 text-lg font-bold text-white shadow-lift transition-all hover:-translate-y-0.5 hover:bg-plum-800"
                  >
                    Garantir minha vaga
                    <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </a>
                  <p className="mt-4 text-sm text-ink-soft">
                    Vagas limitadas — o grupo é intimista de propósito. 😉
                  </p>
                </>
              ) : (
                <p className="mx-auto mt-10 max-w-md rounded-2xl bg-cream/90 px-6 py-4 text-sm leading-relaxed font-medium text-plum-800 shadow-card">
                  Os encontros desta temporada já aconteceram. Quer ser
                  avisada(o) quando vier o próximo? Chama a gente no WhatsApp. 💌
                </p>
              )}
            </Reveal>
          </div>

          {/* Fotos reais dos encontros */}
          <div className="mx-auto mt-14 max-w-5xl px-4 sm:mt-16 sm:px-6">
            <Reveal delay={420}>
              <div className="grid grid-cols-2 gap-3 sm:h-[24rem] sm:grid-cols-3 sm:grid-rows-2 sm:gap-4 lg:h-[30rem]">
                <div className="relative col-span-2 aspect-[4/3] overflow-hidden rounded-2xl border-4 border-cream shadow-lift sm:row-span-2 sm:aspect-auto sm:rounded-[1.75rem] sm:border-8">
                  <Image
                    src={fotosEvento.mesaConversa.src}
                    alt={fotosEvento.mesaConversa.alt}
                    fill
                    priority
                    quality={85}
                    sizes="(max-width: 640px) 100vw, 640px"
                    className="object-cover object-[50%_60%]"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-cream shadow-card sm:aspect-auto sm:rounded-[1.5rem] sm:border-[6px]">
                  <Image
                    src={fotosEvento.caderno.src}
                    alt={fotosEvento.caderno.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 640px) 50vw, 320px"
                    className="object-cover object-[60%_50%]"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-4 border-cream shadow-card sm:aspect-auto sm:rounded-[1.5rem] sm:border-[6px]">
                  <Image
                    src={fotosEvento.mariliaConduzindo.src}
                    alt={fotosEvento.mariliaConduzindo.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 640px) 50vw, 320px"
                    className="object-cover object-[30%_40%]"
                  />
                </div>
              </div>
              <p className="mt-4 text-center text-xs text-ink-soft sm:text-sm">
                Fotos da primeira jornada do grupo, em {evento.primeiraJornada},
                no {evento.local}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===== O TEMA ===== */}
        {prox && (
          <section className="overflow-hidden bg-cream py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <Reveal className="relative mx-auto w-full max-w-sm lg:max-w-none">
                <div
                  aria-hidden
                  className="absolute -top-5 -left-5 h-full w-full rounded-[2rem] bg-latte-100"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
                  <Image
                    src={fotosMarilia.cafeReflexao.src}
                    alt={fotosMarilia.cafeReflexao.alt}
                    fill
                    quality={85}
                    sizes="(max-width: 1024px) 384px, 460px"
                    className="object-cover object-[50%_35%]"
                  />
                </div>
                <div className="absolute -right-3 -bottom-5 flex items-center gap-3 rounded-2xl bg-cream px-4 py-3 shadow-card sm:-right-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-latte-100 text-latte-800">
                    <CalendarIcon className="h-5 w-5" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-sm font-bold text-plum-900">
                      {prox.dataLonga}
                    </span>
                    <span className="block text-xs text-ink-soft">
                      {evento.horario} · {evento.local}
                    </span>
                  </span>
                </div>
              </Reveal>

              <div>
                <Reveal>
                  <p className="text-sm font-semibold tracking-[0.18em] text-latte-600 uppercase">
                    O tema do encontro
                  </p>
                  <h2 className="font-display mt-3 text-3xl leading-tight font-semibold text-plum-900 sm:text-4xl lg:text-[2.6rem]">
                    {prox.pergunta}
                  </h2>
                </Reveal>
                <Reveal delay={100}>
                  <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
                    {prox.descricao?.map((p) => <p key={p}>{p}</p>)}
                  </div>
                </Reveal>
                {prox.destaque && (
                  <Reveal delay={180}>
                    <figure className="mt-8 rounded-3xl bg-blush-50 p-6 sm:p-7">
                      <HeartIcon className="h-6 w-6 text-rose-400" />
                      <blockquote className="font-display mt-3 text-xl leading-snug font-medium text-plum-800 sm:text-2xl">
                        {prox.destaque}
                      </blockquote>
                      <figcaption className="mt-4 text-sm font-semibold text-ink-soft">
                        — Marília Santos, psicóloga
                      </figcaption>
                    </figure>
                  </Reveal>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ===== PARA QUEM ===== */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-latte-600 uppercase">
                {prox ? "Esse encontro é pra você que…" : "Esse grupo é pra você que…"}
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                {prox
                  ? "Se dezembro pesa, você não está só."
                  : "Compreender a própria forma de amar muda tudo"}
              </h2>
            </Reveal>
            <ul className="mt-12 flex flex-wrap justify-center gap-4">
              {paraQuem.map((item, i) => (
                <Reveal
                  key={item}
                  as="li"
                  delay={i * 80}
                  className="w-full rounded-3xl border border-blush-100 bg-cream p-6 shadow-card sm:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)]"
                >
                  <HeartIcon className="h-5 w-5 text-rose-400" />
                  <p className="mt-3 leading-snug text-plum-900">{item}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== GALERIA — PRIMEIRA JORNADA ===== */}
        <section className="bg-plum-900 py-20 text-blush-100 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-300 uppercase">
                Como são os encontros
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Um pouco do que já vivemos juntos
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-blush-200/85">
                Em {evento.primeiraJornada}, a primeira jornada do “
                {evento.nome}” reuniu um grupo no {evento.local} em{" "}
                {encontrosRealizados.length} encontros de escuta, troca, café e
                muitas descobertas sobre a forma como amamos.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-12">
              <GaleriaEvento fotos={galeriaEvento} />
            </Reveal>

            <Reveal className="mt-14">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-300 uppercase">
                Temas da primeira jornada
              </p>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {encontrosRealizados.map((e, i) => (
                  <li
                    key={e.id}
                    className="flex gap-4 rounded-2xl border border-white/10 bg-white/5 p-5"
                  >
                    <span
                      aria-hidden
                      className="font-display text-3xl leading-none font-semibold text-rose-300/60"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="font-display block text-lg leading-snug text-white">
                        {e.titulo}
                      </span>
                      <span className="mt-1 block text-sm text-blush-200/65">
                        {e.dataLonga}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* ===== QUEM CONDUZ + LOCAL ===== */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <Reveal className="flex flex-col gap-6 rounded-[2rem] bg-porcelain p-8 shadow-card sm:flex-row sm:items-center sm:p-9">
              <div className="relative h-44 w-36 shrink-0 overflow-hidden rounded-3xl shadow-card">
                <Image
                  src={fotosMarilia.cafe.src}
                  alt="Psicóloga Marília Santos, que conduz o grupo, com uma xícara de café"
                  fill
                  quality={85}
                  sizes="144px"
                  className="object-cover object-[50%_32%]"
                />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  Quem conduz
                </p>
                <h3 className="font-display mt-2 text-2xl font-semibold text-plum-900">
                  Marília Santos
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-soft">
                  Psicóloga Clínica · CRP {site.crp}
                </p>
                <Link
                  href="/#avaliacoes"
                  className="mt-2 inline-flex items-center gap-2 text-sm text-ink-soft transition-colors hover:text-plum-800"
                >
                  <GoogleIcon className="h-4 w-4" />
                  <Estrelas className="h-3.5 w-3.5" />
                  <span>
                    <strong className="font-semibold text-plum-900">
                      {google.nota}
                    </strong>{" "}
                    · {google.total} avaliações
                  </span>
                </Link>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Há mais de {site.anosExperiencia} anos acompanhando pessoas
                  em suas formas de amar, se vincular e se posicionar nas
                  relações.
                </p>
                <Link
                  href="/"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 hover:text-plum-800"
                >
                  Conhecer o trabalho da Marília
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={100} className="wash-event grain relative overflow-hidden rounded-[2rem] p-8 shadow-card sm:p-9">
              <p className="text-xs font-semibold tracking-[0.18em] text-latte-800 uppercase">
                O lugar
              </p>
              <h3 className="font-display mt-2 flex items-center gap-2 text-2xl font-semibold text-plum-900">
                <CoffeeIcon className="h-6 w-6 text-latte-600" />
                {evento.local}
              </h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Um café acolhedor e intimista no coração do Ipiranga — o cenário
                perfeito para boas conversas sobre o amor.
              </p>
              <p className="mt-4 text-sm font-medium text-plum-800">
                {evento.endereco.split("·")[0]} · {evento.sala}
                <br />
                Ipiranga – São Paulo/SP
              </p>
              <a
                href={evento.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-plum-700 shadow-card transition-all hover:-translate-y-0.5"
              >
                <MapPinIcon className="h-4 w-4" />
                Ver no mapa
              </a>
            </Reveal>
          </div>
        </section>

        {/* ===== COMO PARTICIPAR + INSCRIÇÃO ===== */}
        <section id="inscricao" className="wash-event grain relative scroll-mt-6 overflow-hidden py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <Reveal className="text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-latte-800 uppercase">
                Inscrição
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                Como participar
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {comoParticipar.map((p, i) => (
                <Reveal key={p.titulo} delay={i * 100} className="rounded-3xl bg-cream/80 p-6 text-center shadow-card backdrop-blur">
                  <div className="font-display mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-plum-700 text-lg font-semibold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 font-semibold text-plum-900">{p.titulo}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {p.texto}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={150} className="mt-10">
              {inscricoesAbertas ? (
                <InscricaoCard />
              ) : (
                <div className="rounded-[2rem] bg-cream/90 p-8 text-center shadow-card backdrop-blur sm:p-10">
                  <HeartIcon className="mx-auto h-8 w-8 text-rose-400" />
                  <h3 className="font-display mt-3 text-2xl font-semibold text-plum-900">
                    Inscrições encerradas
                  </h3>
                  <p className="mx-auto mt-2 max-w-md leading-relaxed text-ink-soft">
                    Os encontros desta temporada já foram realizados. Se você
                    quer participar do próximo, fala com a Marília no WhatsApp.
                  </p>
                  <a
                    href={whatsappUrl(mensagens.duvidaEvento)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-plum-700 px-7 py-3 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800"
                  >
                    Avisar-me da próxima turma
                  </a>
                </div>
              )}
            </Reveal>

            <Reveal className="mt-8 text-center">
              <p className="text-sm text-ink-soft">
                Alguma dúvida antes de se inscrever?{" "}
                <a
                  href={whatsappUrl(mensagens.duvidaEvento)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-plum-700 underline decoration-rose-300 decoration-2 underline-offset-4 hover:text-plum-900"
                >
                  Chama a gente no WhatsApp
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===== FAQ EVENTO ===== */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal className="text-center">
              <h2 className="font-display text-3xl font-semibold text-plum-900 sm:text-4xl">
                Perguntas frequentes
              </h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {faqsEvento.map((f, i) => (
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

            <Reveal className="mt-14 rounded-[2rem] bg-plum-900 p-8 text-center text-blush-100 sm:p-10">
              <HeartIcon className="mx-auto h-8 w-8 text-rose-300" />
              <p className="font-display mx-auto mt-4 max-w-xl text-2xl font-medium text-white">
                {prox
                  ? "Se dezembro mexe com você, venha atravessá-lo em boa companhia — esse espaço foi feito para você."
                  : "Se você sente que é hora de compreender melhor a sua forma de amar, esse espaço foi feito para você."}
              </p>
              {inscricoesAbertas && (
                <a
                  href="#inscricao"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-base font-bold text-plum-800 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  Quero me inscrever
                  <ArrowRightIcon className="h-5 w-5" />
                </a>
              )}
            </Reveal>
          </div>
        </section>
      </main>

      {/* Footer compacto */}
      <footer className="bg-plum-900 py-8 text-center text-sm text-blush-200/80">
        <p>
          <span className="font-display font-semibold text-white">
            Marília Santos
          </span>{" "}
          · Psicóloga Clínica · CRP {site.crp}
        </p>
        <p className="mt-1">
          Uma parceria com o {evento.local} ☕ ·{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-white">
            mariliasantospsicologa.com.br
          </Link>
        </p>
        <a
          href={whatsappUrl(mensagens.duvidaEvento)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-blush-200/80 hover:text-white"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {site.telefoneDisplay}
        </a>
      </footer>
    </>
  );
}
