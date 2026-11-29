import { ImagemLazy } from "@/components/ImagemLazy";
import { LINK_GRUPO_WHATSAPP } from "@/lib/empresa";

/** Banner clicável que leva direto para o grupo de promoções no WhatsApp. */
export function GrupoPromocoes() {
  return (
    <section id="grupo-promocoes" className="container mx-auto px-4 py-6 sm:px-6 sm:py-8">
      <a
        href={LINK_GRUPO_WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Entrar no grupo de promoções da NOVA no WhatsApp: descontos exclusivos e acesso antecipado aos lançamentos"
        className="group block overflow-hidden rounded-2xl transition-opacity hover:opacity-90"
      >
        <div className="relative aspect-[786/255] w-full">
          <ImagemLazy
            src="/banners/grupo-whatsapp.webp"
            alt="Grupo de compras NOVA no WhatsApp: promoções exclusivas e acesso antecipado aos lançamentos"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      </a>
    </section>
  );
}
