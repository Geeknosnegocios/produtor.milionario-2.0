import { ReactNode } from "react";
import { Calendar, Check, Crown, Infinity as Infinito, Lock, Phone, Scale, ShieldCheck, Trophy, X } from "lucide-react";

const Topo = ({ n, prazo, forte }: { n: number; prazo: string; forte?: boolean }) => (
  <div className="flex items-center justify-between">
    <span className={`flex h-14 w-14 items-center justify-center rounded-xl border text-2xl font-extrabold ${forte ? "border-blue-300 bg-blue-600 text-white" : "border-blue-500/40 bg-blue-500/15 text-blue-300"}`}>{n}</span>
    <span className="text-right font-mono text-sm font-bold uppercase tracking-wider text-blue-300">{prazo}</span>
  </div>
);
const Quadro = ({ children }: { children: ReactNode }) => (
  <div className="mt-6 flex h-40 items-center justify-center rounded-xl border border-blue-500/25 bg-[radial-gradient(circle_at_50%_40%,#0f2a63_0%,#071a40_45%,#050d20_85%)]" aria-hidden="true">{children}</div>
);
const cartao = "relative flex flex-col rounded-[20px] border bg-[#081127] p-6 sm:p-8";
const numeros = [
  { Icone: ShieldCheck, valor: "3 camadas", texto: "de proteção" },
  { Icone: Lock, valor: "5 dias úteis", texto: "para a devolução" },
  { Icone: Infinito, valor: "Vitalício", texto: "o acesso da camada 3" },
];

const GarantiaSection = () => (
  <section id="garantia" className="scroll-mt-20 border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:gap-8">
        <span className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 border-blue-600 bg-[#081127] sm:h-28 sm:w-28">
          <span className="fpm-gira absolute -inset-3 rounded-full border-2 border-dashed border-blue-500/40" />
          <ShieldCheck className="h-12 w-12 text-blue-300" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className="ty-h2 text-center sm:text-left">Garantia de execução. <span className="fpm-2tom block">Não só de reembolso.</span></h2>
      </div>
      <p className="ty-lead mx-auto mt-8 max-w-3xl text-center">
        Nos 7 primeiros dias você desiste sem explicar nada. Depois disso, <strong className="font-semibold text-blue-300">a garantia é para quem executa</strong>.
      </p>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        <article className={`${cartao} border-blue-500/30`}>
          <Topo n={1} prazo="7 dias, CDC" />
          <Quadro><span className="text-center"><Scale className="mx-auto h-14 w-14 text-blue-400" strokeWidth={1.5} /><span className="mt-2 block font-mono text-sm font-bold uppercase text-blue-300">Art. 49</span></span></Quadro>
          <h3 className="mt-6 text-2xl font-extrabold text-white">Lei do Consumidor</h3>
          <p className="mt-3 flex-1 text-lg leading-snug text-white/80">Desista por qualquer motivo e receba tudo de volta. É seu direito.</p>
          <ul className="mt-6 space-y-2.5 text-blue-200">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4" aria-hidden="true" />Sem ligação de retenção</li>
            <li className="flex items-center gap-3"><Calendar className="h-4 w-4" aria-hidden="true" />Devolução em 5 dias úteis</li>
          </ul>
        </article>

        <article className={`${cartao} border-blue-500/30`}>
          <Topo n={2} prazo="30 dias" />
          <Quadro>
            <ul className="space-y-2 font-mono text-sm text-blue-200">
              {["instalacao.png", "link-pagina.txt", "tentativa-de-venda.png"].map((t) => <li key={t} className="flex items-center gap-2.5"><span className="flex h-5 w-5 items-center justify-center rounded bg-blue-600"><Check className="h-3.5 w-3.5 text-white" /></span>{t}</li>)}
              <li className="flex items-center gap-2.5 text-red-300"><span className="flex h-5 w-5 items-center justify-center rounded border border-red-400/60"><X className="h-3.5 w-3.5" /></span>sem-provas.txt</li>
            </ul>
          </Quadro>
          <h3 className="mt-6 text-2xl font-extrabold text-white">Execução comprovada</h3>
          <p className="mt-3 flex-1 text-lg leading-snug text-white/80">Quer mais tempo? Tem. Mostre três provas: a instalação feita, o link da página e o registro da tentativa de venda.</p>
          <dl className="mt-6 space-y-2.5">
            <div className="flex justify-between text-blue-200"><dt>Executou e não funcionou?</dt><dd className="font-bold text-white">100% de volta</dd></div>
            <div className="flex justify-between text-white/65"><dt>Não executou?</dt><dd className="font-bold text-red-300">0%</dd></div>
          </dl>
        </article>

        <article className={`${cartao} border-2 border-blue-400`}>
          <p className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-600 px-4 py-1 text-sm font-bold text-white">A mais forte</p>
          <Topo n={3} prazo="Executou tudo" forte />
          <Quadro><span className="relative"><Trophy className="h-16 w-16 text-blue-300" strokeWidth={1.5} /><Crown className="absolute -right-5 -top-3 h-6 w-6 text-blue-200" /></span></Quadro>
          <h3 className="mt-6 text-2xl font-extrabold text-white">Você não fica sozinho</h3>
          <p className="mt-3 flex-1 text-lg leading-snug text-white/80">Cumpriu tudo, executou e <strong className="text-white">não vendeu</strong>? Em vez do dinheiro de volta, você pode ficar com o acesso para sempre:</p>
          <ul className="mt-6 space-y-2.5">
            {[{ I: Infinito, t: "Acesso vitalício", v: "Sem prazo" }].map(({ I, t, v }) => (
              <li key={t} className="flex items-center gap-3 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2.5 text-white"><I className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />{t}<span className="ml-auto whitespace-nowrap font-mono text-sm font-bold text-blue-300">{v}</span></li>
            ))}
          </ul>
        </article>
      </div>

      <div className="mt-6 grid overflow-hidden rounded-[20px] border border-blue-500/30 bg-[#081127] lg:grid-cols-[2fr_1fr]">
        <div className="p-7 sm:p-12">
          <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">Garantia mostra confiança no <span className="text-blue-400">método</span>, não no <span className="text-white/45 line-through">aluno</span>.</h3>
          <p className="mt-5 max-w-2xl text-lg text-white/80">A venda depende da sua oferta, da sua execução e da sua verba. <strong className="text-white">Quem executa tem a garantia.</strong> Quem só quer espiar tem os 7 dias da lei.</p>
          <p className="mt-7 font-semibold text-white">Andrey Geek <span className="ml-2 font-mono text-sm text-blue-300">@andreywestley</span></p>
        </div>
        <ul className="divide-y divide-white/10 border-t border-white/10 bg-[#0b1b32] px-7 sm:px-10 lg:border-l lg:border-t-0">
          {numeros.map(({ Icone, valor, texto }) => (
            <li key={valor} className="flex items-center gap-4 py-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15"><Icone className="h-5 w-5 text-blue-300" aria-hidden="true" /></span>
              <span><strong className="block text-2xl font-extrabold leading-tight text-white">{valor}</strong><span className="text-blue-300">{texto}</span></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default GarantiaSection;
