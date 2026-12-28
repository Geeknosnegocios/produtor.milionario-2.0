import { useEffect, useState } from "react";
import { Play, Sparkles, Volume2, Zap } from "lucide-react";
import { MICRO_VSL } from "@/lib/oferta";
import { agentes } from "@/lib/agentes";
import capa from "@/assets/vsl/capa.webp";
import previa from "@/assets/vsl/previa.mp4";

const vertical = MICRO_VSL.formato === "vertical";

const caixas = [
  { Icone: Zap, valor: "R$ 200k+", texto: "em LowTicket com Claude", lugar: "-top-7 right-2 lg:-right-5 lg:-top-10", atraso: "0s" },
  { Icone: Sparkles, valor: "1 hora", texto: "da ideia ao caixa", lugar: "-bottom-7 left-2 lg:bottom-[14%] lg:-left-8", atraso: "-3s" },
];

// Player do topo. Antes do clique, os primeiros 30 s da VSL rodam sem som atrás do play.
// O YouTube só carrega depois do clique e começa do início, com som.
const MicroVsl = () => {
  const [tocando, setTocando] = useState(false);
  const [previaPronta, setPreviaPronta] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setPreviaPronta(true), 1200);
    return () => clearTimeout(t);
  }, []);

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
            <img src={capa} alt="" width={1280} height={720} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
            {previaPronta && <video src={previa} preload="auto" autoPlay muted loop playsInline aria-hidden="true" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" />}
            <span className="absolute inset-0 bg-black/60 transition-colors duration-300 group-hover:bg-black/45" />
            <span className="absolute left-1/2 top-1/2 h-[116px] w-[116px] -translate-x-1/2 -translate-y-1/2 sm:h-[168px] sm:w-[168px]">
              <span className="fpm-onda absolute inset-0 rounded-2xl bg-red-500/60" />
              <span className="fpm-onda absolute inset-0 rounded-2xl bg-red-500/60" style={{ animationDelay: "-0.8s" }} />
              <span className="fpm-play absolute inset-0 flex overflow-hidden flex-col items-center justify-center gap-1 rounded-2xl border-2 border-red-300/80 bg-gradient-to-br from-red-500 via-red-600 to-orange-500 text-white sm:gap-2">
                <span className="fpm-brilho absolute inset-y-0 left-0 w-1/2" />
                <Play className="fpm-pisca ml-1 h-9 w-9 fill-white sm:h-14 sm:w-14" aria-hidden="true" />
                <span className="text-center text-xs font-black uppercase leading-tight tracking-wide sm:text-base">Dê play<br />agora</span>
                <span className="flex items-center gap-1 whitespace-nowrap text-[10px] font-bold uppercase sm:text-xs">
                  <Volume2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                  {MICRO_VSL.duracao} · com som
                </span>
              </span>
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
          <img src={agentes.minerador.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[43%] left-[2%] hidden w-[27%] lg:block" />
          <img src={agentes.geekmaster.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[48%] left-[36%] hidden w-[29%] lg:block" />
          <img src={agentes.trafego.img} alt="" width={520} height={520} className="pointer-events-none absolute -bottom-[43%] right-[2%] hidden w-[27%] lg:block" />
        </>
      )}
    </div>
  );
};

export default MicroVsl;
