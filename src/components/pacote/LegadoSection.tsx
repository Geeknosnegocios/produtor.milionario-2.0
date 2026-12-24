import { Activity, BarChart3, Boxes, Code2, Gem, HelpCircle, Layout, LayoutGrid, Leaf, Megaphone, Puzzle, RotateCw, ScanFace, Scissors, Server, Sparkles, Waves } from "lucide-react";

// Contagem da tabela modules/lessons da comunidade em 23/12/2026.
const blocos: [string, string][] = [
  ["Bônus Oferta: João Campos", "4 aulas"],
  ["Bônus Plugins", "1 aula"],
  ["Bônus Curso Elementor", "24 aulas"],
  ["Checklist Notion GEEK", "8 aulas"],
  ["Agentes GPT GEEK", "8 aulas"],
  ["Mercado", "3 aulas"],
  ["Oferta", "4 aulas"],
  ["Estrutura de Copy VSL", "9 aulas"],
  ["Estrutura Própria VSL", "4 aulas"],
  ["Estrutura Própria Typebot", "3 aulas"],
  ["Estratégias Orgânicas", "6 aulas"],
  ["Recuperação de Vendas", "4 aulas"],
  ["Quiz Interativo PAGO/FREE", "4 aulas"],
  ["Biblioteca de materiais e templates", "Materiais"],
  ["Fundação, versão anterior", "5 aulas"],
  ["Pesquisa de nicho, versão anterior", "1 aula"],
  ["Funil e estrutura, versão anterior", "1 aula"],
  ["Copy com Schwartz e AGENTE-COPY", "1 aula"],
  ["Página, funil e infra", "3 aulas"],
];

const ferramentas = [
  { nome: "Elementor", Icone: Layout }, { nome: "CapCut", Icone: Scissors }, { nome: "Quiz", Icone: HelpCircle },
  { nome: "Tracking", Icone: Activity }, { nome: "CAPI + IA", Icone: Server }, { nome: "Plugins", Icone: Puzzle },
  { nome: "Criativos IA", Icone: Sparkles }, { nome: "Recovery", Icone: RotateCw }, { nome: "FB ADS", Icone: Megaphone },
  { nome: "Métricas", Icone: BarChart3 }, { nome: "API", Icone: Code2 }, { nome: "Vibe Coding", Icone: Waves },
  { nome: "Estrutura", Icone: LayoutGrid }, { nome: "Deep Fake", Icone: ScanFace }, { nome: "Sofisticar", Icone: Gem },
  { nome: "Orgânicas", Icone: Leaf }, { nome: "OOP", Icone: Boxes },
];

const LegadoSection = () => (
  <section id="legado" className="scroll-mt-20 border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="rounded-[22px] border border-[#28466f] bg-[#071225] p-5 sm:p-10 lg:p-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="ty-h2 max-w-3xl">Biblioteca legado. <span className="fpm-2tom">Tudo o que veio antes continua aqui.</span></h2>
            <p className="ty-lead mt-5 max-w-2xl">Para estudar fundamentos, ferramentas e operações anteriores com mais profundidade.</p>
          </div>
          <p className="text-blue-300"><strong className="text-6xl font-extrabold leading-none text-white sm:text-7xl">{blocos.length}</strong> <span className="text-xl font-semibold">blocos</span></p>
        </div>
        <ol className="mt-10 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
          {blocos.map(([nome, qtd], i) => (
            <li key={nome} className="flex min-h-[84px] flex-col gap-1.5 rounded-xl border border-[#22344f] bg-[#0b1b32] p-3.5 last:col-span-full sm:flex-row sm:items-center sm:gap-4 sm:px-5 sm:py-4 transition-colors hover:border-blue-400">
              <span className="font-mono text-lg font-bold tabular-nums text-blue-400">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-semibold leading-tight text-white sm:text-lg">{nome}</span>
                <span className="mt-1 block text-blue-300">{qtd}</span>
              </span>
            </li>
          ))}
        </ol>
        <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Ferramentas e temas">
          {ferramentas.map(({ nome, Icone }) => (
            <li key={nome} className="flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 font-mono text-sm font-semibold text-blue-200 sm:text-base">
              <Icone className="h-4 w-4" aria-hidden="true" />{nome}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default LegadoSection;
