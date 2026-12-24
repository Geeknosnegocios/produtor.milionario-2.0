import { ReactNode, useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const dois = (n: number) => String(n).padStart(2, "0");

type CartaoProps = { etiqueta?: string; rodape: string; nome: string; texto: string; children: ReactNode; className?: string };

// Cartão da página da Black Friday: arte sangrando no fundo e texto embaixo.
export const CartaoGeek = ({ etiqueta, rodape, nome, texto, children, className }: CartaoProps) => (
  <article className={cn("group relative h-[430px] overflow-hidden rounded-[18px] border border-[#28466f] bg-[#071225] transition-colors duration-300 hover:border-blue-400 sm:h-[470px]", className)}>
    {children}
    <div className="fpm-sombra absolute inset-0" />
    {etiqueta && <p className="absolute left-6 top-6 font-mono text-xs font-bold uppercase tracking-wider text-blue-100">{etiqueta}</p>}
    <div className="absolute inset-x-0 bottom-0 min-h-[178px] border-t border-blue-300/20 p-6">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-blue-300">{rodape}</p>
      <h3 className="mt-2 text-[1.35rem] font-extrabold leading-tight text-white">{nome}</h3>
      <p className="mt-2 leading-snug text-[#c5d3e8]">{texto}</p>
    </div>
  </article>
);

type Props = { rotulo: string; titulo: ReactNode; texto: string; itens: { id: string; conteudo: ReactNode }[]; sentido?: "forward" | "backward" };

// Anda sem parar. Pausa no botão, com o mouse em cima ou ao arrastar.
const CarrosselVertical = ({ rotulo, titulo, texto, itens, sentido = "forward" }: Props) => {
  const [ref, embla] = useEmblaCarousel({ loop: true, align: "start" }, [
    AutoScroll({ playOnInit: false, speed: 1, direction: sentido, startDelay: 0, stopOnInteraction: true, stopOnMouseEnter: false, stopOnFocusIn: false }),
  ]);
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [emUso, setEmUso] = useState(false);
  const andando = !pausado && !emUso;

  useEffect(() => {
    if (!embla) return;
    const marcar = () => setAtual(embla.selectedScrollSnap());
    embla.on("select", marcar);
    return () => { embla.off("select", marcar); };
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    const motor = embla.plugins().autoScroll;
    if (!andando) { motor?.stop(); return; }
    motor?.play(0);
    const voltar = () => motor?.play(1200);
    embla.on("pointerUp", voltar);
    return () => { embla.off("pointerUp", voltar); };
  }, [embla, andando]);

  const ir = useCallback((mover: () => void) => {
    const motor = embla?.plugins().autoScroll;
    motor?.stop();
    mover();
    if (andando) motor?.play(2500);
  }, [embla, andando]);

  const botao = "flex h-12 min-w-12 items-center justify-center rounded-lg border border-[#31537f] bg-[#0b1b32] font-bold text-blue-100 transition-colors hover:border-blue-400 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6" data-pausado={pausado}>
      <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
        <div>
          <h2 className="ty-h2 max-w-4xl">{titulo}</h2>
          <p className="ty-lead mt-5 max-w-xl">{texto}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-auto font-mono font-bold tabular-nums text-blue-100 lg:mr-3">
            {dois(atual + 1)} <span className="text-[#7f97b8]">/</span> {dois(itens.length)}
          </span>
          <button type="button" aria-pressed={pausado} onClick={() => setPausado(!pausado)} className={`${botao} min-w-[92px] px-4 text-sm`}>
            {pausado ? "Retomar" : "Pausar"}
          </button>
          <button type="button" aria-label="Anterior" onClick={() => ir(() => embla?.scrollPrev())} className={botao}>
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" aria-label="Próximo" onClick={() => ir(() => embla?.scrollNext())} className={botao}>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div
        role="region"
        aria-roledescription="carrossel"
        aria-label={rotulo}
        ref={ref}
        className="overflow-hidden"
        onPointerEnter={(e) => e.pointerType === "mouse" && setEmUso(true)}
        onPointerLeave={() => setEmUso(false)}
      >
        <ul className="-ml-[18px] flex touch-pan-y">
          {itens.map(({ id, conteudo }) => (
            <li key={id} className="min-w-0 flex-[0_0_86%] pl-[18px] sm:flex-[0_0_388px]">{conteudo}</li>
          ))}
        </ul>
      </div>
      <div className="mt-5 flex justify-center">
        {itens.map((x, i) => (
          <button key={x.id} type="button" aria-label={`Mostrar ${x.id}`} aria-current={i === atual} onClick={() => ir(() => embla?.scrollTo(i))} className="flex h-8 items-center px-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-300">
            <span className={`h-[9px] rounded-full transition-[width,background-color] duration-300 ${i === atual ? "w-[27px] bg-blue-400" : "w-[9px] bg-[#355173]"}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default CarrosselVertical;
