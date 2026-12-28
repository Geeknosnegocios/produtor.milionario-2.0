import TrilhaAnimada from "@/components/pacote/TrilhaAnimada";
const complementares = [
  ["Geek Track, tracking avançado", 14],
  ["Vibe Coding com ferramentas grátis", 13],
  ["Recuperação de vendas com N8N", 8],
  ["Facebook Ads", 4],
  ["Oferta, com João Campos", 4],
  ["Análise de métricas", 2],
];

const partes = [
  { nome: "Trilha nova", aulas: 24, cor: "bg-blue-600 text-white" },
  { nome: "Complementares", aulas: 45, cor: "bg-blue-900 text-white" },
  { nome: "Acervo anterior", aulas: 89, cor: "bg-[#131f3d] text-white" },
];

const AulasSection = () => (
  <section className="border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="ty-h2 max-w-4xl">
        158 aulas na Formação. <span className="fpm-2tom">Comece pelas 24 novas.</span>
      </h2>

      <ul className="mt-12 grid h-32 grid-cols-3 items-stretch gap-1.5 overflow-hidden rounded-2xl sm:flex sm:h-48">
        {partes.map((p) => (
          <li key={p.nome} style={{ flexGrow: p.aulas }} className={`flex min-w-0 basis-0 flex-col justify-end p-3 sm:min-w-[18%] sm:p-6 ${p.cor}`}>
            <strong className="text-3xl font-extrabold leading-none tabular-nums sm:text-6xl">{p.aulas}</strong>
            <span className="mt-2 whitespace-nowrap text-[11px] font-semibold leading-tight sm:text-lg">{p.nome}</span>
          </li>
        ))}
      </ul>

      <TrilhaAnimada />

      <details className="mt-12 rounded-2xl bg-[#0B1226] ring-1 ring-white/10">
        <summary className="cursor-pointer p-6 text-lg font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300">Ver o que tem nas complementares</summary>
        <div className="px-6 pb-7">
          <ul>
            {complementares.map(([nome, aulas]) => (
              <li key={nome} className="flex justify-between gap-4 border-t border-white/10 py-3 text-white/80">
                <span>{nome}</span>
                <span className="tabular-nums text-blue-300">{aulas}</span>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </div>
  </section>
);

export default AulasSection;
