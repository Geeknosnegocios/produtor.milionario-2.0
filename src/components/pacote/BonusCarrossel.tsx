import CarrosselVertical, { CartaoGeek } from "@/components/pacote/CarrosselVertical";
import { VALOR_BONUS, bonus, bonusNovos } from "@/lib/bonus";
import { reais } from "@/lib/oferta";

const itens = bonus.map((b, i) => ({
  id: b.nome,
  conteudo: (
    <CartaoGeek etiqueta={b.novo ? "Bônus novo" : "Bônus da Formação"} rodape={`${String(i + 1).padStart(2, "0")} / ${bonus.length}`} nome={b.nome} texto={b.texto} className="sm:h-[500px]">
      <img src={b.capa} alt="" width={640} height={960} loading="lazy" className="fpm-respira absolute inset-0 h-full w-full object-cover object-top" style={{ animationDelay: `${i * -1.7}s` }} />
      <p className="absolute right-5 top-5 z-10 flex items-center gap-2 rounded-full border border-blue-400/50 bg-[#081127] py-1 pl-3 pr-1 text-sm">
        <span className="text-white/70 line-through">{reais(b.preco)}</span>
        <span className="rounded-full bg-blue-600 px-2.5 py-0.5 font-bold text-white">Grátis</span>
      </p>
    </CartaoGeek>
  ),
}));

const BonusCarrossel = () => (
  <section id="bonus" className="fpm-noite scroll-mt-20 border-y border-blue-500/20 py-20 sm:py-28">
    <CarrosselVertical
      rotulo="Bônus incluídos"
      titulo={<>{bonus.length} bônus incluídos. <span className="fpm-2tom">{bonusNovos.length} são novos.</span></>}
      texto="Os 8 que já acompanhavam a Formação continuam. Os outros cursos e o GeekZap entraram agora."
      itens={itens}
    />
    <div className="mx-auto mt-14 max-w-3xl px-4 sm:px-6">
      <div className="rounded-[22px] border-2 border-blue-400/60 bg-[#081127] px-6 py-10 text-center sm:py-14">
        <p className="text-lg font-semibold text-blue-200 sm:text-xl">Valor total dos bônus</p>
        <p className="mt-3 whitespace-nowrap text-6xl font-extrabold leading-none tracking-tight text-white sm:text-8xl">
          R$ <span className="text-blue-400">{VALOR_BONUS.toLocaleString("pt-BR")}</span>
        </p>
        <p className="mt-6 text-lg text-white/80">Você não paga nada a mais por eles no pacote.</p>
      </div>
    </div>
  </section>
);

export default BonusCarrossel;
