import { BookmarkButton } from "@/components/ui/bookmark-button";
import { irParaCheckout } from "@/lib/checkout";
import { PARCELA, PRECO } from "@/lib/oferta";
import MicroVsl from "@/components/pacote/MicroVsl";
import ProvaTopo from "@/components/pacote/ProvaTopo";

const HeroSection = () => {
  const handleCTA = () => irParaCheckout("hero");

  return (
    <section id="hero" className="relative overflow-hidden bg-[#020617] pt-20 md:pt-24">
      <div className="mx-auto grid max-w-7xl gap-x-12 px-4 pb-14 pt-8 sm:px-6 lg:min-h-[720px] lg:grid-cols-[1fr_1.12fr] lg:content-center lg:pb-20">
        <div className="relative z-10 lg:self-end">
          <h1 className="text-[2.05rem] font-extrabold uppercase leading-[1.02] text-white sm:text-6xl xl:text-[4.25rem]" style={{ letterSpacing: "-0.04em" }}>
            Seu produto no ar. Vendendo.
            <span className="mt-2 block text-[0.72em] leading-[1.08] text-blue-400">Sem programador. Sem equipe. Com 11 agentes de IA.</span>
          </h1>
        </div>
        <p className="relative z-10 mt-5 max-w-xl text-[1.05rem] leading-snug text-white/85 lg:col-start-1 lg:text-lg lg:leading-relaxed lg:row-start-2 lg:mt-6 lg:self-start">
          Você copia o mapa que me levou a <strong className="font-semibold text-white">R$ 200 mil em low ticket</strong>: 10 etapas, da ideia à campanha no ar, com os agentes fazendo o trabalho pesado. <strong className="font-semibold text-white">Você só decide e aprova.</strong>
        </p>
        <div className="mb-8 mt-8 lg:mb-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:-translate-y-14 lg:self-center">
          <MicroVsl />
        </div>
        <div className="relative z-10 lg:col-start-1 lg:row-start-3">
          <div className="mt-8">
            <BookmarkButton
              size="xl"
              onClick={handleCTA}
              text={<><span className="text-sm sm:hidden">QUERO O PACOTE · R${PRECO}</span><span className="hidden sm:inline">QUERO O PACOTE COMPLETO · R${PRECO}</span></>}
              sub="acesso por e-mail após a aprovação"
              fullWidth
              className="w-full sm:w-auto"
            />
          </div>
          <p className="mt-5 text-white/75">ou {PARCELA}. 7 dias para desistir e receber tudo de volta.</p>
          <ProvaTopo />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
