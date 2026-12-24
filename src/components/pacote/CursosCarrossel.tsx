import CarrosselVertical, { CartaoGeek } from "@/components/pacote/CarrosselVertical";
import { cursos } from "@/lib/capas";

const itens = cursos.map((c, i) => ({
  id: c.nome,
  conteudo: (
    <CartaoGeek etiqueta={c.etiqueta} rodape={`${String(i + 1).padStart(2, "0")} / ${c.qtd}`} nome={c.nome} texto={c.texto}>
      <img src={c.capa} alt="" width={640} height={960} loading="lazy" className="fpm-respira absolute inset-0 h-full w-full object-cover object-top" style={{ animationDelay: `${i * -1.7}s` }} />
    </CartaoGeek>
  ),
}));

const CursosCarrossel = () => (
  <section id="cursos" className="fpm-noite scroll-mt-20 overflow-hidden py-20 sm:py-28">
    <CarrosselVertical
      rotulo="Cursos incluídos no pacote"
      titulo={<>8 cursos e o GeekZap. <span className="fpm-2tom">Tudo no mesmo acesso.</span></>}
      texto="São 287 aulas. A Formação mostra o caminho e os outros entram quando você precisar."
      itens={itens}
    />
  </section>
);

export default CursosCarrossel;
