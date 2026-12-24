import solto from "@/assets/cenas/solto.webp";
import ordem from "@/assets/cenas/ordem.webp";

const quadros = [
  { img: solto, titulo: "Tudo solto", texto: "Aula, prompt e ferramenta de um lado. Do outro, a página em branco. Ninguém te mostrou a ordem.", borda: "border-[#22344f]" },
  { img: ordem, titulo: "Um passo por vez", texto: "Você sabe onde está, qual é a próxima etapa e qual agente chamar.", borda: "border-blue-400" },
];

const PainPointsSection = () => (
  <section className="border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="ty-h2 max-w-4xl">
        Você já tem a ideia. <span className="fpm-2tom">O que falta é terminar.</span>
      </h2>
      <div className="mt-12 grid gap-[18px] lg:grid-cols-[1fr_1.35fr]">
        {quadros.map((q) => (
          <article key={q.titulo} className={`relative h-[430px] overflow-hidden rounded-[18px] border bg-[#020a22] sm:h-[540px] ${q.borda}`}>
            <img src={q.img} alt="" width={1200} height={800} loading="lazy" className="fpm-some mix-blend-lighten brightness-[.6] absolute inset-x-0 top-[3%] h-[66%] w-full object-contain" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9">
              <h3 className="text-3xl font-extrabold text-white sm:text-4xl">{q.titulo}</h3>
              <p className="mt-3 max-w-lg text-lg leading-snug text-[#c5d3e8]">{q.texto}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default PainPointsSection;
