import { produtos } from "@/data/produtos";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoriasDestaque } from "@/components/CategoriasDestaque";
import { GrupoPromocoes } from "@/components/GrupoPromocoes";
import { TenisDestaque } from "@/components/TenisDestaque";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroCarousel />
      <CategoriasDestaque />
      <GrupoPromocoes />
      <TenisDestaque produtos={produtos} />
      <Footer />
    </div>
  );
}
