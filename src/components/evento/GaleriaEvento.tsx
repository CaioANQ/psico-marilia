"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, CloseIcon } from "@/components/icons";
import type { Foto } from "@/lib/fotos";

type Props = { fotos: Foto[] };

/**
 * Galeria em mosaico (colunas) que abre cada foto em tela cheia.
 * Na foto ampliada: setas do teclado, botões ou deslizar o dedo para navegar.
 */
export default function GaleriaEvento({ fotos }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const toqueInicio = useRef<number | null>(null);
  const [aberta, setAberta] = useState<number | null>(null);

  useEffect(() => {
    if (aberta !== null && !dialogo.current?.open) dialogo.current?.showModal();
  }, [aberta]);

  function navegar(sentido: 1 | -1) {
    setAberta((i) =>
      i === null ? i : (i + sentido + fotos.length) % fotos.length,
    );
  }

  const atual = aberta === null ? null : fotos[aberta];

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {fotos.map((f, i) => (
          <li key={f.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setAberta(i)}
              aria-label={`Ampliar foto: ${f.alt}`}
              className="group relative block w-full overflow-hidden rounded-2xl bg-plum-800 shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300 sm:rounded-3xl"
            >
              <Image
                src={f.src}
                alt=""
                width={f.width}
                height={f.height}
                sizes="(max-width: 1024px) 50vw, 360px"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-plum-900/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span
                aria-hidden
                className="absolute right-3 bottom-3 flex h-9 w-9 scale-90 items-center justify-center rounded-full bg-cream/90 text-plum-800 opacity-0 shadow-card transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Foto ampliada — Esc ou clique no fundo fecham */}
      <dialog
        ref={dialogo}
        aria-label="Foto ampliada"
        onClose={() => setAberta(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") navegar(1);
          if (e.key === "ArrowLeft") navegar(-1);
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-transparent p-0 text-white backdrop:bg-plum-900/92 backdrop:backdrop-blur-md"
      >
        {atual && aberta !== null && (
          <div
            className="flex h-full flex-col"
            onClick={(e) => {
              // clique fora da foto e dos botões fecha
              if (e.target === e.currentTarget) dialogo.current?.close();
            }}
          >
            <div className="flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
              <p className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold tabular-nums text-blush-100">
                {aberta + 1} / {fotos.length}
              </p>
              <button
                type="button"
                autoFocus
                onClick={() => dialogo.current?.close()}
                aria-label="Fechar foto"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <CloseIcon className="h-6 w-6" />
              </button>
            </div>

            <div
              className="relative mx-auto my-3 w-full max-w-6xl flex-1 px-2 sm:px-20"
              onClick={(e) => {
                if (e.target === e.currentTarget) dialogo.current?.close();
              }}
              onTouchStart={(e) => {
                toqueInicio.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (toqueInicio.current === null) return;
                const dx = e.changedTouches[0].clientX - toqueInicio.current;
                toqueInicio.current = null;
                if (Math.abs(dx) > 50) navegar(dx < 0 ? 1 : -1);
              }}
            >
              <div className="pointer-events-none relative h-full w-full">
                <Image
                  key={atual.src}
                  src={atual.src}
                  alt={atual.alt}
                  fill
                  quality={85}
                  sizes="100vw"
                  className="animate-[foto-entra_.35s_ease-out] object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() => navegar(-1)}
                aria-label="Foto anterior"
                className="absolute top-1/2 left-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
              >
                <ArrowRightIcon className="h-6 w-6 rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => navegar(1)}
                aria-label="Próxima foto"
                className="absolute top-1/2 right-3 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:flex"
              >
                <ArrowRightIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 px-4 pb-5 sm:justify-center sm:px-6 sm:pb-6">
              <button
                type="button"
                onClick={() => navegar(-1)}
                aria-label="Foto anterior"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 sm:hidden"
              >
                <ArrowRightIcon className="h-5 w-5 rotate-180" />
              </button>
              <p className="max-w-2xl text-center text-sm leading-snug text-blush-100/85">
                {atual.alt}
              </p>
              <button
                type="button"
                onClick={() => navegar(1)}
                aria-label="Próxima foto"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 sm:hidden"
              >
                <ArrowRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
