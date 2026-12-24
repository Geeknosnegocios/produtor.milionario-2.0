import { useState, useEffect } from "react";

import { ArrowRight, Zap } from "lucide-react";
import { BookmarkButton } from "@/components/ui/bookmark-button";
import { irParaCheckout } from "@/lib/checkout";
import { PARCELA, PRECO, SEPARADO, reais } from "@/lib/oferta";

const desconto = Math.round((1 - PRECO / SEPARADO) * 100);

const FixedCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleCTA = () => irParaCheckout("fixed-cta", { novaAba: true });

  if (!isVisible) return null;

  return (
    <div className="safe-bottom pointer-events-none fixed inset-x-0 bottom-0 z-50 bg-gradient-to-t from-[#020617] to-transparent p-2 sm:p-4">
      <div className="pointer-events-auto mx-auto max-w-5xl overflow-hidden rounded-xl border border-blue-500/50 bg-[#081127] shadow-[0_-8px_40px_rgba(0,0,0,0.6)]">
        <p className="hidden border-b border-blue-500/25 bg-[#0b1b32] py-1.5 text-center font-mono text-xs text-white/80 md:block">
          <strong className="mr-3 uppercase tracking-wider text-orange-300">Pacote completo</strong>8 cursos, 11 agentes, GeekZap e 8 bônus
        </p>
        <div className="flex items-center justify-between gap-3 p-2.5 sm:gap-5 sm:p-4">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-blue-500/50 bg-blue-500/15 sm:flex">
              <Zap className="h-6 w-6 text-blue-300" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="hidden truncate text-lg font-extrabold leading-tight text-white sm:block">Produtor Milionário 2.0</p>
              <p className="flex flex-wrap items-center gap-x-2 sm:mt-1">
                <span className="font-mono text-sm text-white/65 line-through">{reais(SEPARADO)}</span>
                <ArrowRight className="hidden h-3.5 w-3.5 text-blue-400 sm:block" aria-hidden="true" />
                <span className="whitespace-nowrap text-xl font-extrabold text-blue-300">R$ {PRECO}</span>
                <span className="hidden text-sm text-white/75 lg:inline">ou {PARCELA}</span>
                <span className="hidden rounded border border-blue-500/40 bg-blue-500/15 px-1.5 py-0.5 font-mono text-xs font-bold text-blue-200 sm:inline">{desconto}% OFF</span>
              </p>
            </div>
          </div>
          <BookmarkButton size="lg" onClick={handleCTA} text="QUERO AGORA" className="shrink-0 sm:min-w-[220px]" />
        </div>
      </div>
    </div>
  );
};

export default FixedCTA;
