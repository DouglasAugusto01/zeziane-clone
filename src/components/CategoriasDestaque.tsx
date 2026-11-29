import Link from "next/link";
import { ImagemLazy } from "@/components/ImagemLazy";

const CATEGORIAS = [
  {
    label: "Masculino",
    href: "/colecao?genero=masculino",
    imagem: "/produtos/nike-air-max-excee-bege-1.webp",
  },
  {
    label: "Feminino",
    href: "/colecao?genero=feminino",
    imagem: "/produtos/adidas-tokyo-preto-branco-1.webp",
  },
  {
    label: "Unissex",
    href: "/colecao?genero=unissex",
    imagem: "/produtos/asics-onitsuka-tiger-branco-prata-1.webp",
  },
  {
    label: "Streetwear",
    href: "/colecao?categoria=Streetwear",
    imagem: "/produtos/jordan-1-low-travis-scott-1.webp",
  },
];

/** Atalhos de categoria logo abaixo do banner do topo — cada tile leva
 * direto para a coleção já filtrada. */
export function CategoriasDestaque() {
  return (
    <section className="container mx-auto px-4 py-10 sm:px-6 sm:py-12">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {CATEGORIAS.map((categoria) => (
          <Link
            key={categoria.href}
            href={categoria.href}
            className="group relative aspect-square overflow-hidden rounded-2xl bg-secondary/50"
          >
            <ImagemLazy
              src={categoria.imagem}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
            <span className="absolute bottom-3 left-4 font-heading text-base font-semibold tracking-tight text-white sm:bottom-4 sm:text-lg">
              {categoria.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
