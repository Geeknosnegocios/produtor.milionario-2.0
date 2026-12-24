import CarrosselVertical, { CartaoGeek } from "@/components/pacote/CarrosselVertical";
import { agentes } from "@/lib/agentes";

const lista = Object.values(agentes);
const itens = lista.map((a, i) => ({
  id: a.nome,
  conteudo: (
    <CartaoGeek rodape={`${String(i + 1).padStart(2, "0")} / ${a.fase}`} nome={a.nome} texto={a.faz}>
      <div className="fpm-cartao-azul absolute inset-0" />
      <div className="absolute left-1/2 top-3 w-[280px] -translate-x-1/2 sm:w-[320px]">
        <img src={a.img} alt="" width={520} height={520} loading="lazy" className="fpm-flutua w-full brightness-[.6]" style={{ animationDelay: `${i * -0.7}s` }} />
      </div>
    </CartaoGeek>
  ),
}));

const AgentesSection = () => (
  <section className="fpm-noite overflow-hidden border-y border-blue-500/20 py-20 sm:py-28">
    <CarrosselVertical
      rotulo="Agentes da Formação"
      titulo={<>Conheça sua equipe. <span className="fpm-2tom">São 11 agentes.</span></>}
      texto="Você conta onde está. O GeekMaster diz o próximo passo e chama o agente certo."
      itens={itens}
      sentido="backward"
    />
  </section>
);

export default AgentesSection;
