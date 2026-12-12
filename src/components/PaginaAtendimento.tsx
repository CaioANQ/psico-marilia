import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import Reveal from "@/components/Reveal";
import Estrelas from "@/components/avaliacoes/Estrelas";
import { avaliacoes, google } from "@/lib/avaliacoes";
import { fotosMarilia } from "@/lib/fotos";
import { paginas, type Fato, type PaginaAtendimento } from "@/lib/paginas";
import { breadcrumbJsonLd, faqJsonLd, ids } from "@/lib/seo";
import { site, whatsappUrl } from "@/lib/site";
import {
  ArrowRightIcon,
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

/** Metadados (título, descrição, canonical, prévia no WhatsApp) da página */
export function metadataDaPagina(p: PaginaAtendimento): Metadata {
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDescription,
    alternates: { canonical: p.path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: p.path,
      siteName: "Marília Santos · Psicóloga",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [{ url: p.ogImage, width: 1200, height: 630, alt: p.foto.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: p.metaTitle,
      description: p.metaDescription,
      images: [p.ogImage],
    },
  };
}

const iconeDoFato: Record<Fato["icone"], typeof MapPinIcon> = {
  local: MapPinIcon,
  online: VideoIcon,
  tempo: ClockIcon,
  metro: MapPinIcon,
};

const formacao = [
  "Graduação em Psicologia — Universidade São Marcos (2010)",
  "Especialização em Psicologia da Saúde e Hospitalar — PUC-SP",
  "Pós-graduação em Terapia Cognitivo-Comportamental — PUC-RS",
];

export default function PaginaAtendimentoView({
  pagina: p,
}: {
  pagina: PaginaAtendimento;
}) {
  const whats = whatsappUrl(p.mensagem);
  const outras = paginas.filter((o) => o.path !== p.path);
  const depoimentos = p.depoimentos
    .map((i) => avaliacoes[i])
    .filter(Boolean);

  const servicoJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${p.path}#servico`,
    name: p.servico.nome,
    serviceType: p.servico.tipo,
    description: p.servico.descricao,
    url: `${site.url}${p.path}`,
    provider: { "@id": ids.consultorio },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: whatsappUrl(p.mensagem),
      servicePhone: "+55 11 99686-4135",
    },
    areaServed:
      p.servico.areaServed === "São Paulo"
        ? { "@type": "City", name: "São Paulo" }
        : p.servico.areaServed === "Brasil"
          ? { "@type": "Country", name: "Brasil" }
          : [
              { "@type": "City", name: "São Paulo" },
              { "@type": "Country", name: "Brasil" },
            ],
  };

  return (
    <>
      {[
        servicoJsonLd,
        breadcrumbJsonLd([{ nome: p.nome, path: p.path }]),
        faqJsonLd(p.faqs),
      ].map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <Header />
      <main>
        {/* ===== HERO ===== */}
        <section className="wash grain relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Reveal>
                <nav aria-label="Você está em" className="text-sm text-ink-soft">
                  <ol className="flex flex-wrap items-center gap-1.5">
                    <li>
                      <Link href="/" className="hover:text-plum-700">
                        Início
                      </Link>
                    </li>
                    <li aria-hidden className="text-rose-400">
                      ›
                    </li>
                    <li aria-current="page" className="font-medium text-plum-800">
                      {p.nome}
                    </li>
                  </ol>
                </nav>
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-blush-300/60 bg-cream/70 px-4 py-1.5 text-xs font-semibold tracking-wide text-plum-700 uppercase backdrop-blur">
                  <FlowerIcon className="h-3.5 w-3.5 text-rose-400" />
                  {p.eyebrow}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="font-display mt-5 text-4xl leading-[1.1] font-semibold text-balance text-plum-900 sm:text-5xl">
                  {p.h1}
                </h1>
              </Reveal>
              <Reveal delay={160}>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
                  {p.intro}
                </p>
              </Reveal>
              <Reveal delay={240}>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={whats}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-7 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift"
                  >
                    <WhatsAppIcon />
                    Agendar pelo WhatsApp
                  </a>
                  <a
                    href="#duvidas"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-plum-300/50 bg-cream/70 px-7 py-4 text-base font-semibold text-plum-700 backdrop-blur transition-colors hover:bg-blush-50"
                  >
                    Tirar dúvidas
                  </a>
                </div>
              </Reveal>
              <Reveal delay={300}>
                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
                  {p.fatos.map((f) => {
                    const Icone = iconeDoFato[f.icone];
                    return (
                      <li key={f.texto} className="inline-flex items-center gap-2">
                        <Icone className="h-4 w-4 text-rose-400" />
                        {f.texto}
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={200} className="relative mx-auto w-full max-w-xs sm:max-w-sm">
              <div
                aria-hidden
                className="float-slow absolute -top-8 -right-6 h-28 w-28 rounded-full bg-lilac-200/70 blur-2xl"
              />
              <div className="arch relative aspect-[4/5] overflow-hidden border-8 border-cream shadow-lift">
                <Image
                  src={p.foto.src}
                  alt={p.foto.alt}
                  fill
                  priority
                  quality={85}
                  sizes="(max-width: 640px) 320px, 384px"
                  className={`object-cover ${p.fotoFoco}`}
                />
              </div>
              <p className="absolute -bottom-4 left-1/2 inline-flex w-max -translate-x-1/2 items-center gap-2 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-plum-800 shadow-card">
                <HeartIcon className="h-4 w-4 text-rose-400" />
                {p.fotoSelo}
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===== CONTEÚDO ===== */}
        {p.secoes.map((s, i) => (
          <section
            key={s.titulo}
            className={`py-16 sm:py-24 ${i % 2 === 0 ? "bg-cream" : ""}`}
          >
            <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  {s.rotulo}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-balance text-plum-900 sm:text-4xl">
                  {s.titulo}
                </h2>
              </Reveal>
              <Reveal delay={100}>
                <div className="space-y-4 text-lg leading-relaxed text-ink-soft">
                  {s.paragrafos.map((par) => (
                    <p key={par}>{par}</p>
                  ))}
                </div>
                {s.lista && (
                  <ul
                    className={`mt-7 grid gap-3 ${
                      s.lista.some((item) => item.length > 60) ? "" : "sm:grid-cols-2"
                    }`}
                  >
                    {s.lista.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-2xl border border-blush-100 bg-porcelain p-4 text-[0.95rem] leading-snug text-plum-900"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-200 text-plum-700">
                          <CheckIcon className="h-3 w-3" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </div>
          </section>
        ))}

        {/* ===== SINAIS / PARA QUEM ===== */}
        <section className="bg-plum-900 py-20 text-blush-100 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr]">
              <Reveal>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-300 uppercase">
                  {p.paraQuem.rotulo}
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-balance text-white sm:text-4xl">
                  {p.paraQuem.titulo}
                </h2>
                {p.paraQuem.nota && (
                  <p className="mt-5 leading-relaxed text-blush-200/85">
                    {p.paraQuem.nota}
                  </p>
                )}
                <a
                  href={whats}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-plum-800 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Quero dar o primeiro passo
                </a>
              </Reveal>
              <ul className="grid gap-3 sm:grid-cols-2">
                {p.paraQuem.itens.map((item, i) => (
                  <Reveal
                    key={item}
                    as="li"
                    delay={i * 70}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                  >
                    <HeartIcon className="h-5 w-5 text-rose-300" />
                    <p className="mt-3 text-[0.95rem] leading-snug text-blush-100">
                      {item}
                    </p>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===== COMO COMEÇAR ===== */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Como começar
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                Começar é mais simples do que parece
              </h2>
            </Reveal>
            <div className="relative mt-14">
              <div
                aria-hidden
                className="absolute top-7 right-[16%] left-[16%] hidden border-t-2 border-dashed border-blush-300 md:block"
              />
              <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
              {p.passos.map((passo, i) => (
                <Reveal key={passo.titulo} as="li" delay={i * 120} className="relative text-center">
                  <div className="font-display relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-plum-700 text-xl font-semibold text-white shadow-card">
                    {i + 1}
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold text-plum-900">
                    {passo.titulo}
                  </h3>
                  <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ink-soft">
                    {passo.texto}
                  </p>
                </Reveal>
              ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ===== QUEM TE ACOMPANHA + AVALIAÇÕES ===== */}
        <section className="bg-cream py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
              <Reveal className="relative mx-auto w-48 sm:w-56">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
                  <Image
                    src={fotosMarilia.consultorio.src}
                    alt={fotosMarilia.consultorio.alt}
                    fill
                    quality={85}
                    sizes="224px"
                    className="object-cover object-[50%_30%]"
                  />
                </div>
                <div className="absolute -right-6 -bottom-5 rounded-2xl bg-porcelain p-3 shadow-card">
                  <p className="font-display text-2xl font-semibold text-plum-700">
                    +{site.anosExperiencia}
                  </p>
                  <p className="text-[0.7rem] leading-tight text-ink-soft">
                    anos de
                    <br />
                    experiência
                  </p>
                </div>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                  Quem te acompanha
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                  Marília Santos, psicóloga clínica
                </h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
                  CRP {site.crp}. Há mais de {site.anosExperiencia} anos atendo
                  pessoas e casais que desejam transformar suas formas de amar,
                  se vincular e se posicionar nas relações — presencialmente no
                  Ipiranga, em São Paulo, e online para todo o Brasil.
                </p>
                <ul className="mt-6 space-y-2.5">
                  {formacao.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blush-200 text-plum-700">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      <span className="text-ink-soft">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#sobre"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-plum-600 transition-colors hover:text-plum-800"
                >
                  Conhecer minha trajetória
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            {depoimentos.length > 0 && (
              <div className="mt-16">
                <Reveal className="flex flex-wrap items-center justify-between gap-4">
                  <p className="flex items-center gap-2.5 text-sm text-ink-soft">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-card">
                      <GoogleIcon className="h-4 w-4" />
                    </span>
                    <Estrelas className="h-4 w-4" />
                    <span>
                      <strong className="font-semibold text-plum-900">
                        {google.nota}
                      </strong>{" "}
                      · {google.total} avaliações no Google
                    </span>
                  </p>
                  <Link
                    href="/#avaliacoes"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-plum-600 hover:text-plum-800"
                  >
                    Ler todas as avaliações
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </Reveal>
                <ul className="mt-6 grid gap-5 md:grid-cols-3">
                  {depoimentos.map((d, i) => (
                    <Reveal
                      key={d.autor}
                      as="li"
                      delay={i * 90}
                      className="flex flex-col rounded-3xl border border-blush-100 bg-porcelain p-6 shadow-card"
                    >
                      <Estrelas className="h-3.5 w-3.5" />
                      <p className="mt-4 line-clamp-6 flex-1 text-[0.95rem] leading-relaxed text-ink">
                        “{d.texto.replace(/\n+/g, " ")}”
                      </p>
                      <p className="mt-4 text-sm font-semibold text-plum-800">
                        {d.autor}
                      </p>
                    </Reveal>
                  ))}
                </ul>
                <p className="mt-4 text-xs text-ink-soft/80">
                  Relatos deixados no Google; nomes abreviados. Cada processo
                  terapêutico é único.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section id="duvidas" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal className="text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Dúvidas frequentes
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900 sm:text-4xl">
                Perguntas sobre {p.nome.toLowerCase().startsWith("psicóloga") ? "o atendimento" : p.nome.toLowerCase()}
              </h2>
            </Reveal>
            <div className="mt-10 space-y-3">
              {p.faqs.map((f, i) => (
                <Reveal key={f.pergunta} delay={i * 60}>
                  <details className="faq group rounded-2xl border border-blush-200 bg-porcelain px-6 py-1 transition-colors open:bg-blush-50">
                    <summary className="flex items-center justify-between gap-4 py-4">
                      <h3 className="font-display text-lg font-medium text-plum-900">
                        {f.pergunta}
                      </h3>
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

        {/* ===== OUTROS ATENDIMENTOS ===== */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <p className="text-sm font-semibold tracking-[0.18em] text-rose-500 uppercase">
                Veja também
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold text-plum-900">
                Outros atendimentos
              </h2>
            </Reveal>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {outras.map((o, i) => (
                <Reveal key={o.path} as="li" delay={i * 80}>
                  <Link
                    href={o.path}
                    className="group flex h-full flex-col rounded-3xl border border-blush-100 bg-porcelain p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                  >
                    <p className="font-display text-xl font-semibold text-plum-900">
                      {o.nome}
                    </p>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                      {o.eyebrow}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600">
                      Saiba mais
                      <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              ))}
              <Reveal as="li" delay={outras.length * 80}>
                <Link
                  href="/evento"
                  className="group wash-event flex h-full flex-col rounded-3xl p-6 shadow-card transition-all hover:-translate-y-1 hover:shadow-lift"
                >
                  <p className="font-display flex items-center gap-2 text-xl font-semibold text-plum-900">
                    Grupo terapêutico
                    <CoffeeIcon className="h-5 w-5 text-latte-600" />
                  </p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">
                    Vamos falar de amor? · Kiki Café
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600">
                    Conhecer o grupo
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            </ul>
          </div>
        </section>

        {/* ===== CTA FINAL ===== */}
        <section className="wash grain relative py-20 sm:py-28">
          <Reveal className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
            <h2 className="font-display text-3xl font-semibold text-balance text-plum-900 sm:text-4xl">
              {p.ctaFinal.titulo}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              {p.ctaFinal.texto}
            </p>
            <a
              href={whats}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-plum-700 px-8 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift"
            >
              <WhatsAppIcon />
              Chamar no WhatsApp · {site.telefoneDisplay}
            </a>
            <p className="mt-5 text-sm text-ink-soft">
              Marília Santos · Psicóloga Clínica · CRP {site.crp}
            </p>
          </Reveal>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
