"use client";

import { useEffect, useMemo, useState } from "react";
import {
  encontrosDisponiveis,
  evento,
  formatBRL,
  nomeDoEncontro,
  whatsappUrl,
} from "@/lib/site";
import { pixPayload } from "@/lib/pix";
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckIcon,
  CopyIcon,
  WhatsAppIcon,
} from "@/components/icons";

/** Com um único encontro aberto, ele já vem escolhido (não há o que marcar). */
const encontroUnico =
  encontrosDisponiveis.length === 1 ? encontrosDisponiveis[0] : null;

type Etapa = "form" | "pix";

/**
 * Textos da declaração e da autorização de imagem — redigidos pela Marília.
 * Não alterar sem combinar com ela.
 */
const declaracao = {
  ciencia: [
    `Declaro estar ciente de que o “${evento.nome}” é um encontro de psicoeducação e reflexão sobre relacionamentos, conduzido por psicóloga, não se caracterizando como psicoterapia, atendimento psicológico ou serviço de urgência/emergência em saúde mental.`,
    "Comprometo-me a respeitar os demais participantes, contribuindo para um ambiente acolhedor e preservando a privacidade das pessoas presentes, não divulgando relatos ou informações pessoais compartilhadas durante os encontros sem autorização.",
  ],
  imagemContexto: `Durante os encontros poderão ser realizados registros fotográficos e/ou em vídeo para divulgação do projeto “${evento.nome}”. A autorização abaixo é voluntária e não é condição para participar do encontro.`,
  imagem: [
    "Autorizo o uso da minha imagem e, quando aplicável, da minha voz, em fotografias e vídeos produzidos durante o evento, para divulgação do projeto e de suas futuras edições, em redes sociais, site e demais materiais institucionais.",
    "Estou ciente de que esta autorização é gratuita e poderá ser revogada para utilizações futuras por meio de solicitação à organização, sem efeitos sobre materiais já publicados.",
  ],
};

export default function InscricaoCard() {
  const [etapa, setEtapa] = useState<Etapa>("form");
  const [enviando, setEnviando] = useState(false);

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [email, setEmail] = useState("");
  const [selecionados, setSelecionados] = useState<string[]>(
    encontroUnico ? [encontroUnico.optionValue] : [],
  );
  const [ciente, setCiente] = useState(false);
  const [usoImagem, setUsoImagem] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [copiado, setCopiado] = useState<"payload" | "chave" | null>(null);

  const total = selecionados.length * evento.precoPorEncontro;

  const payload = useMemo(
    () =>
      pixPayload({
        chave: evento.pix.chave,
        nomeRecebedor: evento.pix.nomeRecebedor,
        cidade: evento.pix.cidade,
        valor: total > 0 ? total : undefined,
      }),
    [total],
  );

  useEffect(() => {
    if (etapa !== "pix") return;
    let ativo = true;
    import("qrcode").then((QRCode) => {
      QRCode.toDataURL(payload, {
        width: 480,
        margin: 1,
        color: { dark: "#3f2331", light: "#ffffff" },
        errorCorrectionLevel: "M",
      }).then((url) => {
        if (ativo) setQrDataUrl(url);
      });
    });
    return () => {
      ativo = false;
    };
  }, [etapa, payload]);

  function toggleEncontro(optionValue: string) {
    const encontro = evento.encontros.find((e) => e.optionValue === optionValue);
    if (!encontro || encontro.encerrado) return;
    setErro(null);
    setSelecionados((atual) =>
      atual.includes(optionValue)
        ? atual.filter((o) => o !== optionValue)
        : [...atual, optionValue],
    );
  }

  function formatarTelefone(valor: string) {
    const digitos = valor.replace(/\D/g, "").slice(0, 11);
    if (digitos.length <= 2) return digitos;
    if (digitos.length <= 7) return `(${digitos.slice(0, 2)}) ${digitos.slice(2)}`;
    return `(${digitos.slice(0, 2)}) ${digitos.slice(2, 7)}-${digitos.slice(7)}`;
  }

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    setErro(null);

    if (nome.trim().length < 3) {
      setErro("Escreva seu nome completo, por favor.");
      return;
    }
    if (telefone.replace(/\D/g, "").length < 10) {
      setErro("Confira o número de WhatsApp — inclua o DDD.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErro("Confira o e-mail digitado, por favor.");
      return;
    }
    if (selecionados.length === 0) {
      setErro("Escolha pelo menos um encontro para participar.");
      return;
    }
    if (!ciente) {
      setErro("Para continuar, marque a declaração de ciência.");
      return;
    }

    setEnviando(true);
    try {
      // Registra na planilha da Marília (Google Forms). Se o registro falhar,
      // nada se perde: a mensagem do comprovante leva todos os dados.
      await fetch("/api/inscricao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: nome.trim(),
          telefone: telefone.trim(),
          email: email.trim(),
          encontros: selecionados,
          ciente,
          usoImagem,
        }),
      });
    } catch {
      // segue para o pagamento mesmo assim
    } finally {
      setEnviando(false);
      setEtapa("pix");
      // rola até o topo do card para mostrar a etapa de pagamento
      document
        .getElementById("inscricao")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  async function copiar(texto: string, tipo: "payload" | "chave") {
    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      const area = document.createElement("textarea");
      area.value = texto;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopiado(tipo);
    setTimeout(() => setCopiado(null), 2200);
  }

  const encontrosEscolhidos = evento.encontros.filter((e) =>
    selecionados.includes(e.optionValue),
  );

  const msgComprovante = `Olá, Marília! Acabei de me inscrever no *${evento.nome}* ☕\n\n*Nome:* ${nome.trim()}\n*WhatsApp:* ${telefone.trim()}\n*E-mail:* ${email.trim()}\n*Encontro:* ${encontrosEscolhidos.map((e) => `${e.data} — ${e.titulo}`).join(" · ")}\n*Total:* ${formatBRL(total)}\n*Declaração de ciência:* li e concordo\n*Uso de imagem:* ${usoImagem ? "autorizo" : "não autorizo"}\n\nSegue o comprovante do PIX:`;

  /* ============ ETAPA 2 — PAGAMENTO PIX ============ */
  if (etapa === "pix") {
    return (
      <div className="overflow-hidden rounded-[2rem] bg-cream shadow-lift">
        <div className="bg-plum-800 px-6 py-5 text-center sm:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-blush-300 uppercase">
            Etapa 2 de 2 · Pagamento
          </p>
          <h3 className="font-display mt-1 text-2xl font-semibold text-white">
            Quase lá, {nome.trim().split(" ")[0]}! 💗
          </h3>
        </div>

        <div className="p-6 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-start">
            <div className="mx-auto w-full max-w-[240px] text-center">
              <div className="rounded-3xl border border-blush-200 bg-white p-4 shadow-card">
                {qrDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={qrDataUrl}
                    alt="QR Code do PIX para pagamento da inscrição"
                    className="h-auto w-full"
                  />
                ) : (
                  <div className="flex aspect-square items-center justify-center text-sm text-ink-soft">
                    Gerando QR Code…
                  </div>
                )}
              </div>
              <p className="mt-3 text-xs text-ink-soft">
                Abra o app do seu banco e escaneie
              </p>
            </div>

            <div className="min-w-0">
              <div className="rounded-2xl bg-blush-50 p-5">
                <p className="text-sm font-semibold text-plum-900">
                  Resumo da inscrição
                </p>
                <ul className="mt-3 space-y-2 text-sm text-ink-soft">
                  {encontrosEscolhidos.map((e) => (
                    <li key={e.id} className="flex justify-between gap-4">
                      <span>
                        {e.data} · {e.titulo}
                      </span>
                      <span className="shrink-0 font-medium text-plum-800">
                        {formatBRL(evento.precoPorEncontro)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-blush-200 pt-3 text-base font-bold text-plum-900">
                  <span>Total</span>
                  <span>{formatBRL(total)}</span>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => copiar(payload, "payload")}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-blush-200 bg-white px-5 py-4 text-left transition-colors hover:border-plum-400"
                >
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold tracking-wide text-ink-soft uppercase">
                      PIX copia e cola
                    </span>
                    <span className="block truncate text-sm text-plum-800">
                      {payload}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-blush-100 px-3 py-1.5 text-xs font-semibold text-plum-700">
                    {copiado === "payload" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" /> Copiado!
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" /> Copiar
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => copiar(evento.pix.chaveDisplay.replace(/\D/g, ""), "chave")}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-blush-200 bg-white px-5 py-4 text-left transition-colors hover:border-plum-400"
                >
                  <span>
                    <span className="block text-xs font-semibold tracking-wide text-ink-soft uppercase">
                      Ou use a chave celular
                    </span>
                    <span className="block text-sm font-medium text-plum-800">
                      {evento.pix.chaveDisplay} · {evento.pix.nomeRecebedor}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-blush-100 px-3 py-1.5 text-xs font-semibold text-plum-700">
                    {copiado === "chave" ? (
                      <>
                        <CheckIcon className="h-3.5 w-3.5" /> Copiado!
                      </>
                    ) : (
                      <>
                        <CopyIcon className="h-3.5 w-3.5" /> Copiar
                      </>
                    )}
                  </span>
                </button>
              </div>

              <div className="mt-6 rounded-2xl border-2 border-dashed border-blush-300 bg-blush-50/60 p-5 text-center">
                <p className="text-sm font-medium text-plum-900">
                  Pagou? Agora é só enviar o comprovante 👇
                </p>
                <a
                  href={whatsappUrl(msgComprovante)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-base font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift sm:w-auto"
                >
                  <WhatsAppIcon />
                  Enviar comprovante no WhatsApp
                </a>
                <p className="mt-3 text-xs text-ink-soft">
                  Sua vaga é confirmada assim que recebermos o comprovante. 💗
                </p>
              </div>

              <button
                type="button"
                onClick={() => setEtapa("form")}
                className="mt-5 text-sm font-medium text-ink-soft underline-offset-4 hover:text-plum-700 hover:underline"
              >
                ← Voltar e editar minha inscrição
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ============ ETAPA 1 — DADOS ============ */
  return (
    <form
      onSubmit={enviar}
      className="overflow-hidden rounded-[2rem] bg-cream shadow-lift"
    >
      <div className="bg-plum-800 px-6 py-5 text-center sm:px-10">
        <p className="text-xs font-semibold tracking-[0.2em] text-blush-300 uppercase">
          Etapa 1 de 2 · Seus dados
        </p>
        <h3 className="font-display mt-1 text-2xl font-semibold text-white">
          Garanta a sua vaga
        </h3>
      </div>

      <div className="space-y-5 p-6 sm:p-10">
        <div>
          <label
            htmlFor="nome"
            className="mb-1.5 block text-sm font-semibold text-plum-900"
          >
            Nome completo
          </label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Como você gostaria de ser chamada(o)?"
            autoComplete="name"
            className="w-full rounded-2xl border border-blush-200 bg-white px-5 py-3.5 text-plum-900 transition-colors outline-none placeholder:text-ink-soft/50 focus:border-plum-500 focus:ring-4 focus:ring-blush-200"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="telefone"
              className="mb-1.5 block text-sm font-semibold text-plum-900"
            >
              WhatsApp
            </label>
            <input
              id="telefone"
              type="tel"
              inputMode="tel"
              value={telefone}
              onChange={(e) => setTelefone(formatarTelefone(e.target.value))}
              placeholder="(11) 90000-0000"
              autoComplete="tel"
              className="w-full rounded-2xl border border-blush-200 bg-white px-5 py-3.5 text-plum-900 transition-colors outline-none placeholder:text-ink-soft/50 focus:border-plum-500 focus:ring-4 focus:ring-blush-200"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-plum-900"
            >
              E-mail
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="voce@email.com"
              autoComplete="email"
              className="w-full rounded-2xl border border-blush-200 bg-white px-5 py-3.5 text-plum-900 transition-colors outline-none placeholder:text-ink-soft/50 focus:border-plum-500 focus:ring-4 focus:ring-blush-200"
            />
          </div>
        </div>

        {encontroUnico ? (
          <div className="flex flex-col gap-4 rounded-2xl border-2 border-plum-500 bg-blush-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-plum-700 text-white">
                <CalendarIcon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold tracking-wide text-rose-500 uppercase">
                  Seu encontro · {encontroUnico.dataLonga} · {evento.horario}
                </span>
                <span className="font-display mt-1 block text-lg leading-snug font-semibold text-plum-900">
                  {encontroUnico.titulo}
                </span>
                <span className="mt-0.5 block text-sm text-ink-soft">
                  {nomeDoEncontro(encontroUnico)} · {evento.local}, Ipiranga
                </span>
              </span>
            </div>
            <span className="shrink-0 self-start rounded-full bg-cream px-4 py-1.5 text-sm font-bold text-plum-800 shadow-card sm:self-center">
              {formatBRL(evento.precoPorEncontro)}
            </span>
          </div>
        ) : (
          <fieldset>
            <legend className="mb-2 text-sm font-semibold text-plum-900">
              De qual(is) encontro(s) você quer participar?
              <span className="ml-2 font-normal text-ink-soft">
                ({formatBRL(evento.precoPorEncontro)} cada)
              </span>
            </legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {encontrosDisponiveis.map((e) => {
                const ativo = selecionados.includes(e.optionValue);
                return (
                  <label
                    key={e.id}
                    className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-all ${
                      ativo
                        ? "border-plum-500 bg-blush-50 shadow-card"
                        : "border-blush-200 bg-white hover:border-blush-300"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={ativo}
                      onChange={() => toggleEncontro(e.optionValue)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                        ativo
                          ? "border-plum-600 bg-plum-600 text-white"
                          : "border-blush-300 bg-white text-transparent"
                      }`}
                    >
                      <CheckIcon className="h-3 w-3" />
                    </span>
                    <span>
                      <span className="block text-xs font-bold tracking-wide text-rose-500 uppercase">
                        {e.dataLonga}
                      </span>
                      <span className="mt-0.5 block text-sm leading-snug font-semibold text-plum-900">
                        {e.titulo}
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <fieldset className="space-y-4 border-t border-blush-100 pt-5">
          <legend className="sr-only">Declaração e autorização</legend>

          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-plum-900">
              Declaração de ciência
              <span className="rounded-full bg-plum-700 px-2 py-0.5 text-[0.7rem] font-semibold text-white">
                Obrigatório
              </span>
            </p>
            <CaixaDeAceite
              marcado={ciente}
              aoMudar={(v) => {
                setCiente(v);
                if (v) setErro(null);
              }}
              destaque={!!erro && !ciente && erro.includes("declaração")}
              paragrafos={declaracao.ciencia}
            />
          </div>

          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-semibold text-plum-900">
              Uso de imagem
              <span className="rounded-full bg-blush-200 px-2 py-0.5 text-[0.7rem] font-semibold text-plum-800">
                Opcional
              </span>
            </p>
            <p className="mb-2 text-sm leading-relaxed text-ink-soft">
              {declaracao.imagemContexto}
            </p>
            <CaixaDeAceite
              marcado={usoImagem}
              aoMudar={setUsoImagem}
              paragrafos={declaracao.imagem}
            />
          </div>
        </fieldset>

        {erro && (
          <p
            role="alert"
            className="rounded-2xl bg-rose-300/25 px-4 py-3 text-sm font-medium text-plum-800"
          >
            {erro}
          </p>
        )}

        <div className="flex flex-col items-center gap-4 border-t border-blush-100 pt-5 sm:flex-row sm:justify-between">
          <p className="text-lg font-bold text-plum-900">
            Total:{" "}
            <span className={total > 0 ? "text-plum-600" : "text-ink-soft/60"}>
              {formatBRL(total)}
            </span>
            {selecionados.length > 0 && !encontroUnico && (
              <span className="ml-2 text-sm font-normal text-ink-soft">
                ({selecionados.length}{" "}
                {selecionados.length === 1 ? "encontro" : "encontros"})
              </span>
            )}
          </p>
          <button
            type="submit"
            disabled={enviando}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-plum-700 px-8 py-4 text-base font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-plum-800 hover:shadow-lift disabled:cursor-wait disabled:opacity-70 sm:w-auto"
          >
            {enviando ? (
              "Enviando…"
            ) : (
              <>
                Continuar para o pagamento
                <ArrowRightIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>

        <p className="text-center text-xs text-ink-soft">
          Seus dados são usados apenas para organizar o evento e não são
          compartilhados com terceiros.
        </p>
      </div>
    </form>
  );
}

/** Caixa de seleção grande, com o texto inteiro clicável (declaração/autorização). */
function CaixaDeAceite({
  marcado,
  aoMudar,
  paragrafos,
  destaque = false,
}: {
  marcado: boolean;
  aoMudar: (valor: boolean) => void;
  paragrafos: string[];
  destaque?: boolean;
}) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 p-4 transition-all has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-blush-200 ${
        marcado
          ? "border-plum-500 bg-blush-50"
          : destaque
            ? "border-rose-400 bg-white"
            : "border-blush-200 bg-white hover:border-blush-300"
      }`}
    >
      <input
        type="checkbox"
        checked={marcado}
        onChange={(e) => aoMudar(e.target.checked)}
        className="sr-only"
      />
      <span
        aria-hidden
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
          marcado
            ? "border-plum-600 bg-plum-600 text-white"
            : "border-blush-300 bg-white text-transparent"
        }`}
      >
        <CheckIcon className="h-3 w-3" />
      </span>
      <span className="space-y-2 text-sm leading-relaxed text-plum-900">
        {paragrafos.map((p) => (
          <span key={p} className="block">
            {p}
          </span>
        ))}
      </span>
    </label>
  );
}
