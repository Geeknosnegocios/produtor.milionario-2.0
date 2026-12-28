import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AgenteId, agentes } from "@/lib/agentes";
import ilha01 from "@/assets/trilha/ilha-01.webp";
import ilha02 from "@/assets/trilha/ilha-02.webp";
import ilha03 from "@/assets/trilha/ilha-03.webp";
import ilha04 from "@/assets/trilha/ilha-04.webp";
import ilha05 from "@/assets/trilha/ilha-05.webp";
import ilha06 from "@/assets/trilha/ilha-06.webp";
import ilha07 from "@/assets/trilha/ilha-07.webp";
import ilha08 from "@/assets/trilha/ilha-08.webp";
import ilha09 from "@/assets/trilha/ilha-09.webp";
import ilha10 from "@/assets/trilha/ilha-10.webp";

type Etapa = { img: string; nome: string; fim: string; quem: AgenteId[] };

// Quem conduz cada etapa segue os pedidos do Mapa da Formação.
const etapas: Etapa[] = [
  { img: ilha01, nome: "Comece aqui", fim: "Contas criadas e a pasta do projeto pronta.", quem: ["geekmaster"] },
  { img: ilha02, nome: "Equipe de agentes", fim: "Seu coordenador instalado e conhecendo o seu negócio.", quem: ["geekmaster"] },
  { img: ilha03, nome: "Pesquisa e validação", fim: "Uma oferta escolhida por sinais do mercado, não por palpite.", quem: ["minerador"] },
  { img: ilha04, nome: "Oferta, preço e funil", fim: "A copy escrita e a página abrindo em um link.", quem: ["minerador", "financeiro", "copy", "dev"] },
  { img: ilha05, nome: "Produto e entrega", fim: "Um produto que funciona, só para quem comprou.", quem: ["dev"] },
  { img: ilha06, nome: "Página e checkout", fim: "Seu domínio no ar e uma compra de teste feita.", quem: ["copy", "criativos", "financeiro", "dev"] },
  { img: ilha07, nome: "Medição", fim: "Cada visita e cada compra chegando na Meta uma vez só.", quem: ["tracking", "dev", "financeiro"] },
  { img: ilha08, nome: "Tráfego", fim: "Campanha montada e pausada, esperando o seu sim.", quem: ["trafego", "criativos", "tracking", "financeiro"] },
  { img: ilha09, nome: "Análise e escala", fim: "Você sabe onde o funil trava e o que cortar.", quem: ["financeiro", "trafego", "tracking", "criativos"] },
  { img: ilha10, nome: "Pós-venda", fim: "Atendimento, reembolso e recompra funcionando.", quem: ["sucesso", "minerador", "copy"] },
];

const EtapasSection = () => {
  const [atual, setAtual] = useState(0);
  const [tocou, setTocou] = useState(0);
  const e = etapas[atual];

  // No celular a etapa avança sozinha; tocar numa etapa reinicia a contagem.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAtual((a) => (a + 1) % etapas.length), 4500);
    return () => clearInterval(t);
  }, [tocou]);

  return (
    <section id="modules" className="scroll-mt-20 bg-[#020617] px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="ty-h2 max-w-4xl">
          Você faz o pedido. <span className="fpm-2tom">A etapa termina pronta.</span>
        </h2>
        <p className="ty-lead mt-5 max-w-xl">Toque em cada etapa do mapa para ver quem trabalha nela e o que fica pronto.</p>

        <div className="mt-12 overflow-hidden rounded-2xl border border-blue-400/30 bg-[#081127] lg:grid lg:grid-cols-[300px_1fr]">
          <ol className="flex snap-x gap-1 overflow-x-auto scroll-smooth border-b border-white/10 p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:block lg:border-b-0 lg:border-r">
            {etapas.map((x, i) => (
              <li key={x.nome} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={i === atual}
                  onClick={() => { setAtual(i); setTocou((n) => n + 1); }}
                  className={`flex w-[86px] flex-col items-center gap-1 rounded-xl px-2 py-2 text-center text-xs font-semibold sm:text-sm leading-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300 lg:w-full lg:flex-row lg:gap-3 lg:px-3 lg:text-left lg:text-base ${i === atual ? "bg-blue-600 text-white" : "text-white/75 hover:bg-white/5 hover:text-white"}`}
                >
                  <img src={x.img} alt="" width={400} height={400} loading="lazy" className={`h-9 w-9 object-contain sm:h-12 sm:w-12 ${i === atual ? "brightness-[.8]" : "brightness-[.6]"}`} />
                  <span>{i + 1}. {x.nome}</span>
                </button>
              </li>
            ))}
          </ol>

          <div key={atual} className="grid items-center gap-4 p-5 sm:gap-6 sm:p-10 xl:grid-cols-[1.1fr_1fr]" aria-live="polite">
            <img src={e.img} alt="" width={400} height={400} className="fpm-surge mx-auto w-full max-w-[170px] brightness-[.6] sm:max-w-[300px] lg:max-w-[440px]" />
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue-300">Etapa {atual + 1} de {etapas.length}</p><h3 className="mt-1 text-2xl font-extrabold leading-tight text-white sm:text-4xl">{e.nome}</h3>
              <p className="mt-3 flex gap-3 text-base leading-snug text-white/85 sm:mt-5 sm:text-lg">
                <Check className="mt-0.5 h-6 w-6 shrink-0 text-blue-400" aria-hidden="true" />
                {e.fim}
              </p>
              <ul className="mt-5 flex flex-wrap gap-3 sm:mt-7 sm:gap-4">
                {e.quem.map((id) => (
                  <li key={id} className="w-[68px] text-center sm:w-[88px]">
                    <img src={agentes[id].img} alt="" width={520} height={520} className="w-full brightness-[.7]" />
                    <span className="mt-1 block text-sm font-semibold leading-tight text-white/85">{agentes[id].nome.replace("Geek ", "")}</span>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => { setAtual((atual + 1) % etapas.length); setTocou((n) => n + 1); }} className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-blue-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300">
                {atual === etapas.length - 1 ? "Voltar ao começo" : "Próxima etapa"}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        <p className="mt-8 text-lg text-white">
          A campanha fica pausada até você aprovar. <span className="text-blue-400">A verba é sua, a decisão também.</span>
        </p>
      </div>
    </section>
  );
};

export default EtapasSection;
