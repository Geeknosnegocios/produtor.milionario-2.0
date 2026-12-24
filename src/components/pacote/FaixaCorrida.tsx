import { Bot, GraduationCap, Map, MessageCircle, PlayCircle, ShieldCheck } from "lucide-react";

const frases = [
  [GraduationCap, "8 cursos"],
  [Map, "Mapa de 10 etapas"],
  [Bot, "11 agentes de IA"],
  [MessageCircle, "GeekZap por 3 meses"],
  [ShieldCheck, "7 dias para desistir"],
  [PlayCircle, "287 aulas"],
] as const;

// Mesma faixa vinho da página da Black Friday.
const FaixaCorrida = () => (
  <div className="fpm-faixa relative z-10 overflow-hidden border-y border-red-400/40 py-4">
    <p className="sr-only">{frases.map(([, t]) => t).join(", ")}</p>
    <div className="fpm-faixa-trilho flex w-max" aria-hidden="true">
      {[0, 1, 2, 3].map((n) => (
        <div key={n} className="flex shrink-0">
          {frases.map(([Icone, texto]) => (
            <span key={texto} className="flex items-center gap-3 whitespace-nowrap px-7 text-sm font-bold uppercase text-white">
              <Icone className="h-4 w-4 text-red-200" />
              {texto}
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default FaixaCorrida;
