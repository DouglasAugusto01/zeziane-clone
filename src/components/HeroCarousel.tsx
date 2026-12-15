"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ImagemLazy } from "@/components/ImagemLazy";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const INTERVALO_AUTOPLAY_MS = 6000;
const LIMIAR_SWIPE_PX = 40;

type Slide =
  | {
      tipo: "imagem";
      key: string;
      imagem: string;
      alt: string;
      href?: string;
      selo?: string;
    }
  | {
      tipo: "lancamentos";
      key: string;
      href: string;
    };

const SLIDES: Slide[] = [
  {
    tipo: "imagem",
    key: "melhores-marcas",
    imagem: "/banners/hero-melhores-marcas.webp",
    alt: "As melhores marcas, os modelos mais desejados — envios em até 48h para todo o Brasil, frete grátis a partir de dois pares",
    href: "/colecao",
  },
  {
    tipo: "lancamentos",
    key: "lancamentos",
    href: "/colecao?lancamento=true",
  },
  {
    tipo: "imagem",
    key: "infantil-em-breve",
    imagem: "/banners/hero-infantil-em-breve.webp",
    alt: "Calçados infantis, numeração 26 ao 33 — em breve na NOVA",
    selo: "Em breve",
  },
];

/** Carrossel de banners do topo da home — autoplay, setas, pontinhos e
 * swipe no celular. Pausa no hover (desktop) e retoma ao sair. */
export function HeroCarousel() {
  const [indiceAtivo, setIndiceAtivo] = useState(0);
  const [hover, setHover] = useState(false);
  const intervaloRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const pararAutoplay = () => {
    if (intervaloRef.current) {
      clearInterval(intervaloRef.current);
      intervaloRef.current = null;
    }
  };

  const iniciarAutoplay = () => {
    pararAutoplay();
    intervaloRef.current = setInterval(() => {
      setIndiceAtivo((i) => (i + 1) % SLIDES.length);
    }, INTERVALO_AUTOPLAY_MS);
  };

  useEffect(() => {
    if (!hover) iniciarAutoplay();
    return pararAutoplay;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  const irPara = (i: number) => {
    setIndiceAtivo(((i % SLIDES.length) + SLIDES.length) % SLIDES.length);
    if (!hover) iniciarAutoplay();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) < LIMIAR_SWIPE_PX) return;
    if (deltaX < 0) irPara(indiceAtivo + 1);
    else irPara(indiceAtivo - 1);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-secondary/30"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative aspect-[786/255] w-full">
        {SLIDES.map((slide, i) => {
          const conteudo =
            slide.tipo === "imagem" ? (
              <>
                <ImagemLazy
                  src={slide.imagem}
                  alt={slide.alt}
                  className="h-full w-full object-cover"
                />
                {slide.selo && (
                  <span className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-foreground shadow-sm sm:left-5 sm:top-5 sm:px-4 sm:py-1.5 sm:text-xs">
                    {slide.selo}
                  </span>
                )}
              </>
            ) : (
              <div className="flex h-full w-full items-center bg-foreground text-background">
                <div className="flex w-full items-center justify-between gap-4 px-5 sm:px-10 md:px-14">
                  <div className="space-y-1.5 sm:space-y-3">
                    <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-background/70 sm:text-xs sm:tracking-[0.3em]">
                      Novidades toda semana
                    </p>
                    <p className="font-heading text-lg font-semibold leading-tight tracking-tight sm:text-3xl md:text-4xl">
                      Lançamentos NOVA
                    </p>
                    <Button
                      asChild
                      size="sm"
                      className="mt-1 rounded-full bg-background px-4 text-[11px] text-foreground hover:bg-background/85 sm:mt-2 sm:px-6 sm:text-xs"
                    >
                      <span>Ver lançamentos</span>
                    </Button>
                  </div>
                  <div className="hidden h-full w-[40%] shrink-0 items-center py-4 sm:flex md:py-6">
                    <ImagemLazy
                      src="/produtos/adidas-samba-og-bambi-1.webp"
                      alt="Adidas Samba OG, um dos lançamentos da coleção NOVA"
                      className="h-full w-full object-contain"
                    />
                  </div>
                </div>
              </div>
            );

          return (
            <div
              key={slide.key}
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                i === indiceAtivo
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              )}
              aria-hidden={i !== indiceAtivo}
            >
              {slide.href ? (
                <Link href={slide.href} className="block h-full w-full">
                  {conteudo}
                </Link>
              ) : (
                conteudo
              )}
            </div>
          );
        })}

        <button
          type="button"
          aria-label="Banner anterior"
          onClick={() => irPara(indiceAtivo - 1)}
          className="absolute left-2 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background sm:left-4 sm:size-10"
        >
          <ChevronLeft className="size-4 sm:size-5" />
        </button>
        <button
          type="button"
          aria-label="Próximo banner"
          onClick={() => irPara(indiceAtivo + 1)}
          className="absolute right-2 top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm transition-colors hover:bg-background sm:right-4 sm:size-10"
        >
          <ChevronRight className="size-4 sm:size-5" />
        </button>

        <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-2 sm:bottom-4">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              aria-label={`Ver banner ${i + 1} de ${SLIDES.length}`}
              aria-current={i === indiceAtivo}
              onClick={() => irPara(i)}
              className={cn(
                "size-2 rounded-full transition-colors",
                i === indiceAtivo ? "bg-background" : "bg-background/50"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
