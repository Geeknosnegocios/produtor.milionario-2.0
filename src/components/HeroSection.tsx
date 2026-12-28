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
          <h1 className="text-[2.5rem] font-extrabold uppercase leading-[1.03] text-white sm:text-6xl xl:text-[4.25rem]" style={{ letterSpacing: "-0.04em" }}>
            Seu produto digital no ar.
            <span className="mt-2 block text-[0.76em] leading-[1.1] text-blue-400">Com 11 agentes de IA trabalhando com você.</span>
          </h1>
        </div>
        <p className="relative z-10 mt-5 max-w-xl text-lg leading-relaxed text-white/80 lg:col-start-1 lg:row-start-2 lg:mt-6 lg:self-start">
          Um mapa de 10 etapas, do nicho até a campanha montada. Os agentes pesquisam, escrevem, programam e conferem. <strong className="font-semibold text-white">Você decide.</strong>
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
