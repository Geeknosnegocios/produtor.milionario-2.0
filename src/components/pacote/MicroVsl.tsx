import { useState } from "react";
import { Play, Sparkles, Zap } from "lucide-react";
import { MICRO_VSL } from "@/lib/oferta";
import { agentes } from "@/lib/agentes";
import andrey from "@/assets/andrey-hero.webp";

const vertical = MICRO_VSL.formato === "vertical";

const caixas = [
  { Icone: Zap, valor: "R$ 200k+", texto: "em LowTicket com Claude", lugar: "-top-7 right-2 lg:-right-5 lg:-top-10", atraso: "0s" },
  { Icone: Sparkles, valor: "1 hora", texto: "da ideia ao caixa", lugar: "-bottom-7 left-2 lg:bottom-[14%] lg:-left-8", atraso: "-3s" },
];

// Player do topo. O YouTube só carrega depois do clique.
const MicroVsl = () => {
  const [tocando, setTocando] = useState(false);

  return (
    <div className={`relative mx-auto w-full ${vertical ? "max-w-[340px]" : "max-w-[720px]"}`}>
      <div className="fpm-palco absolute -inset-[18%]" aria-hidden="true" />
      <div className={`relative overflow-hidden rounded-2xl bg-[#020617] ring-2 ring-blue-400/60 ${vertical ? "aspect-[9/16]" : "aspect-video"}`}>
        {tocando ? (
          <iframe
            src={`https://www.youtube.com/embed/${MICRO_VSL.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="Vídeo de apresentação do Produtor Milionário 2.0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setTocando(true)}
            aria-label={`Assistir ao vídeo, ${MICRO_VSL.duracao}`}
            className="group absolute inset-0 h-full w-full overflow-hidden focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-blue-300"
          >
            <span className="fpm-palco absolute inset-0" />
            <img src={andrey} alt="" width={850} height={1000} fetchPriority="high" className={`absolute bottom-0 max-w-none ${vertical ? "left-1/2 h-[72%] w-auto -translate-x-1/2" : "left-[-3%] h-[96%] w-auto"}`} />
            <span className={`absolute flex flex-col items-center gap-3 ${vertical ? "inset-x-0 bottom-[8%]" : "right-[13%] top-1/2 -translate-y-1/2"}`}>
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-red-600 shadow-[0_14px_30px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-110 sm:h-28 sm:w-28">
                <Play className="ml-1 h-9 w-9 fill-white text-white sm:h-12 sm:w-12" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold leading-tight text-white sm:text-2xl">Dê o play</span>
              <span className="-mt-2 text-sm text-white/85 sm:text-base">{MICRO_VSL.duracao}, com som</span>
            </span>
          </button>
        )}
      </div>
      {!tocando && (
        <>
          {caixas.map(({ Icone, valor, texto, lugar, atraso }) => (
            <div key={valor} className={`fpm-caixa pointer-events-none absolute z-20 flex items-center gap-2.5 rounded-xl border border-blue-400/50 bg-[#081127] px-3 py-2 shadow-[0_14px_30px_rgba(0,0,0,0.5)] lg:px-4 lg:py-3 ${lugar}`} style={{ animationDelay: atraso }}>
              <Icone className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
              <div>
                <p className="text-lg font-extrabold leading-tight text-blue-400 lg:text-2xl">{valor}</p>
                <p className="text-xs text-white/75 lg:text-sm">{texto}</p>
              </div>
            </div>
          ))}
          <img src={agentes.minerador.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[34%] left-[2%] hidden w-[27%] lg:block" />
          <img src={agentes.geekmaster.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[40%] left-[36%] hidden w-[29%] lg:block" />
          <img src={agentes.trafego.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[34%] right-[2%] hidden w-[27%] lg:block" />
        </>
      )}
    </div>
  );
};

export default MicroVsl;
