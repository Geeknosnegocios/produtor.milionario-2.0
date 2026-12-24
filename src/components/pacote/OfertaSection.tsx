import { CSSProperties } from "react";
import { BookmarkButton } from "@/components/ui/bookmark-button";
import { irParaCheckout } from "@/lib/checkout";
import { ACESSO, PACOTE_ATE, PARCELA, PRECO, SEPARADO, pecas, reais } from "@/lib/oferta";
import { cursos } from "@/lib/capas";
import { bonusDaFormacao } from "@/lib/bonus";

// Capas na ordem da lista de peças.
const capaDe: Record<string, string[]> = {
  "Formação Produtor Milionário 2.0": ["Formação Produtor Milionário 2.0"],
  "Claude Code e Codex": ["Claude Code: agentes com IA", "Codex: IA para seus projetos"],
  "GeekZap por 3 meses": ["GeekZap"],
};
const capas = (nome: string) => cursos.filter((c) => (capaDe[nome] ?? [nome]).includes(c.nome));
const leque = cursos.map((c, i) => ({ ...c, giro: (i - 4) * 3, desce: (i - 4) ** 2 * 5 }));

const OfertaSection = () => {
  const handleCTA = () => irParaCheckout("value-section", { novaAba: true });

  return (
    <section id="oferta" className="scroll-mt-20 border-white/[0.06] border-t pt-24 pb-24 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]" />
      <div className="container mx-auto max-w-4xl relative">
        <div className="text-center mb-12">
          <h2 className="ty-h2 mb-6">
            Separado, {reais(SEPARADO)}. <span className="fpm-2tom">No pacote, <span className="whitespace-nowrap">R$ {PRECO}.</span></span>
          </h2>
          <p className="ty-lead max-w-2xl mx-auto">
            A Formação sozinha custa R$ {pecas[0].preco}. Os outros cursos e 3 meses de GeekZap, que somam {reais(SEPARADO - pecas[0].preco)}, entram sem você pagar a mais.
          </p>
          {PACOTE_ATE && (
            <p className="mt-4 text-lg text-white">
              Vale até {PACOTE_ATE}. Depois, os R$ {PRECO} levam só a Formação.
            </p>
          )}
        </div>

        <ul className="mb-14 grid grid-cols-3 gap-2 sm:relative sm:left-1/2 sm:mb-28 sm:flex sm:w-[min(94vw,1200px)] sm:-translate-x-1/2 sm:justify-center sm:gap-0" aria-label="Capas dos cursos incluídos">
          {leque.map((c) => (
            <li key={c.nome} className="fpm-leque relative aspect-[37/47] overflow-hidden rounded-xl border border-[#3a5f92] bg-[#071225] sm:-mx-[0.3%] sm:w-[11.6%]" style={{ "--desce": `${c.desce}px`, "--giro": `${c.giro}deg` } as CSSProperties}>
              <img src={c.capa} alt="" width={640} height={960} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
              <span className="fpm-sombra absolute inset-0" />
              <span className="absolute inset-x-2 bottom-2.5 text-sm font-extrabold leading-tight text-white" style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{c.curto}</span>
            </li>
          ))}
        </ul>

        <div className="relative rounded-2xl border-2 border-blue-500/50 bg-[#081127] p-5 sm:p-10">
          <ul>
            {pecas.map((p) => (
              <li key={p.nome} className="flex items-center gap-4 border-b border-white/[0.08] py-4">
                <span className="flex w-16 shrink-0 -space-x-6 sm:w-[100px] sm:space-x-1.5" aria-hidden="true">
                  {capas(p.nome).map((c) => (
                    <img key={c.nome} src={c.capa} alt="" width={640} height={960} loading="lazy" className="h-11 w-11 rounded-lg border border-[#3a5f92] object-cover object-[50%_22%] brightness-125" />
                  ))}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-semibold text-white sm:text-lg">{p.nome}</p>
                  <p className="text-sm text-white/60 sm:text-base">{p.resumo}</p>
                </div>
                <p className="whitespace-nowrap font-semibold text-blue-300 sm:text-lg">{p.preco ? `R$ ${p.preco}` : "Incluso"}</p>
              </li>
            ))}
            <li className="flex items-center justify-between gap-4 border-b border-white/[0.08] py-4">
              <div>
                <p className="font-semibold text-white sm:text-lg">{bonusDaFormacao.length} bônus da Formação</p>
                <p className="text-sm text-white/60 sm:text-base">Quiz, templates, comandos, auditoria e mais</p>
              </div>
              <p className="whitespace-nowrap font-semibold text-blue-300 sm:text-lg">Grátis</p>
            </li>
          </ul>
          <p className="flex justify-between py-5 text-lg text-white/70">
            <span>Comprando separado</span>
            <span className="line-through">{reais(SEPARADO)}</span>
          </p>

          <div className="text-center">
            <p className="text-lg font-semibold text-white">Pacote completo</p>
            <p className="mt-1 whitespace-nowrap font-extrabold leading-none text-white tracking-tight">
              <span className="text-3xl font-light sm:text-4xl">R$ </span>
              <span className="text-8xl sm:text-9xl">{PRECO}</span>
            </p>
            <p className="mt-4 text-white/75">à vista ou {PARCELA}</p>
            <div className="mt-8 flex justify-center">
              <BookmarkButton size="xl" onClick={handleCTA} text={`QUERO O PACOTE · R$${PRECO}`} sub="acesso por e-mail após a aprovação" />
            </div>
            <p className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-white/60">
              {ACESSO} aos cursos e GeekZap por 3 meses. O checkout soma R$ 0,99 de taxa de serviço. 7 dias para desistir e receber tudo de volta.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfertaSection;
