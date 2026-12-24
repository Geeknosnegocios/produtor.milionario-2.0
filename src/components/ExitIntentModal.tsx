import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { BookmarkButton } from "@/components/ui/bookmark-button";
import { BookOpen, Gift, Map, ShieldCheck } from "lucide-react";
import { irParaCheckout } from "@/lib/checkout";
import capa from "@/assets/cursos/vertical/formacao.webp";

interface ExitIntentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ExitIntentModal = ({ open, onOpenChange }: ExitIntentModalProps) => {
  const handleAccept = () => {
    localStorage.setItem('produtor-milionario-exit-accepted', 'true');
    // Exit modal vende o downsell (R$ 197), mesmo destino do X
    irParaCheckout("exit-modal", { popup: true });
  };

  const handleDecline = () => {
    onOpenChange(false);
  };

  // X close → backredirect pro checkout de saída (R$ 197)
  const handleClose = (nextOpen: boolean) => {
    if (!nextOpen) {
      // Mark accepted to avoid re-showing
      localStorage.setItem('produtor-milionario-exit-accepted', 'true');
      // Backredirect pro checkout de saída (R$ 197)
      irParaCheckout("exit-modal-x", { popup: true });
      return;
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-h-[95vh] max-w-4xl gap-0 overflow-y-auto rounded-[20px] border-2 border-blue-500/60 bg-[#081127] p-0 shadow-[0_30px_80px_rgba(0,0,0,0.7)] max-md:max-w-[94vw] md:grid md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative h-32 overflow-hidden sm:h-44 md:h-auto">
          <img src={capa} alt="" width={640} height={960} className="absolute inset-0 h-full w-full object-cover object-[50%_35%]" />
          <span className="absolute inset-0 bg-gradient-to-t from-[#081127] to-transparent md:bg-gradient-to-l md:from-[#081127] md:via-transparent" />
        </div>

        <div className="relative px-5 pb-6 pt-3 sm:px-8 md:py-9">
          <DialogTitle className="text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl" style={{ fontFamily: "Poppins, Inter, sans-serif" }}>
            Antes de fechar, <span className="text-blue-400">leve só a Formação.</span>
          </DialogTitle>
          <DialogDescription className="mt-3 text-base leading-snug text-white/80">
            Sem os outros cursos e o GeekZap. O mapa, os 11 agentes e as 158 aulas continuam.
          </DialogDescription>

          <div className="mt-5 flex items-center gap-4 rounded-xl border border-blue-400/60 bg-[#0b1b32] p-3.5 sm:p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600"><Gift className="h-6 w-6 text-white" aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-semibold text-blue-300">Bônus extra desta tela</p>
              <p className="font-bold leading-tight text-white sm:text-lg">Pack 7 Comandos Geek OS Lite</p>
              <p className="mt-0.5 text-sm text-white/75"><span className="line-through">R$ 297</span> <strong className="text-white">grátis</strong></p>
            </div>
          </div>

          <div className="mt-5 flex items-end gap-4">
            <p className="whitespace-nowrap font-extrabold leading-none tracking-tight text-white"><span className="text-2xl">R$ </span><span className="text-7xl sm:text-8xl">197</span></p>
            <p className="pb-1.5 text-white/75">em vez de <span className="whitespace-nowrap line-through">R$ 247</span></p>
          </div>

          <ul className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-4">
            {[{ I: Map, t: "10 etapas" }, { I: ShieldCheck, t: "7 e 30 dias de garantia" }, { I: BookOpen, t: "1 ano de acesso" }].map(({ I, t }) => (
              <li key={t} className="flex flex-col items-center gap-2 text-center text-sm font-semibold leading-tight text-white"><I className="h-6 w-6 text-blue-400" aria-hidden="true" />{t}</li>
            ))}
          </ul>

          <div className="mt-5">
            <BookmarkButton size="lg" onClick={handleAccept} text="QUERO A FORMAÇÃO · R$197" sub="acesso por e-mail após a aprovação" fullWidth />
          </div>
          <button type="button" onClick={handleDecline} className="mt-2 min-h-11 w-full text-center text-white/75 underline-offset-4 hover:text-white hover:underline">
            Continuar vendo o pacote completo
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ExitIntentModal;
