import { useEffect, useRef, useState } from "react";
import ilha01 from "@/assets/trilha/ilha-01.webp";
import ilha03 from "@/assets/trilha/ilha-03.webp";
import ilha04 from "@/assets/trilha/ilha-04.webp";
import ilha05 from "@/assets/trilha/ilha-05.webp";
import ilha06 from "@/assets/trilha/ilha-06.webp";
import ilha07 from "@/assets/trilha/ilha-07.webp";
import ilha08 from "@/assets/trilha/ilha-08.webp";
import { agentes } from "@/lib/agentes";

const modulos = [
  { img: ilha01, nome: "Fundação", aulas: 4 },
  { img: ilha03, nome: "Pesquisa de nicho e produto", aulas: 1 },
  { img: ilha04, nome: "Funil e estrutura", aulas: 7 },
  { img: ilha05, nome: "Produto e entrega", aulas: 3 },
  { img: ilha06, nome: "Página e checkout", aulas: 2 },
  { img: ilha07, nome: "Medição", aulas: 3 },
  { img: ilha08, nome: "Tráfego", aulas: 4 },
];

type Ponto = { x: number; y: number };
// Deitada no computador, em pé no celular.
const deitada = { w: 1200, h: 590, pontos: modulos.map((_, i): Ponto => ({ x: 95 + i * 168, y: i % 2 ? 225 : 375 })) };
const emPe = { w: 360, h: 1310, pontos: modulos.map((_, i): Ponto => ({ x: i % 2 ? 268 : 92, y: 130 + i * 180 })) };

const curva = (p: Ponto[], vertical: boolean) =>
  p.slice(1).reduce((d, b, i) => {
    const a = p[i];
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    return d + (vertical ? ` C${a.x} ${my} ${b.x} ${my} ${b.x} ${b.y}` : ` C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`);
  }, `M${p[0].x} ${p[0].y}`);

const TRECHO = 1300;
const PARADA = 1100;
const suave = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const TrilhaAnimada = () => {
  const [vertical, setVertical] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches);
  const [ativo, setAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const parado = useRef(false);
  parado.current = pausado;
  const caixa = useRef<HTMLDivElement>(null);
  const luz = useRef<SVGPathElement>(null);
  const guia = useRef<HTMLDivElement>(null);
  const plano = vertical ? emPe : deitada;
  const d = curva(plano.pontos, vertical);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const mudar = () => setVertical(mq.matches);
    mq.addEventListener("change", mudar);
    return () => mq.removeEventListener("change", mudar);
  }, []);

  useEffect(() => {
    const linha = luz.current;
    const robo = guia.current;
    const alvo = caixa.current;
    if (!linha || !robo || !alvo) return;
    const total = linha.getTotalLength();
    const parcial = plano.pontos.map((_, i) => {
      if (!i) return 0;
      const t = document.createElementNS("http://www.w3.org/2000/svg", "path");
      t.setAttribute("d", curva(plano.pontos.slice(0, i + 1), vertical));
      return t.getTotalLength();
    });
    const pintar = (comp: number) => {
      const p = linha.getPointAtLength(comp);
      robo.style.left = `${(p.x / plano.w) * 100}%`;
      robo.style.top = `${(p.y / plano.h) * 100}%`;
      linha.style.strokeDasharray = `${comp} ${total + 10}`;
    };
    pintar(0);
    setAtivo(0);
    let quadro = 0;
    let antes = 0;
    let tempo = 0;
    let ultimo = 0;
    const ciclo = (TRECHO + PARADA) * modulos.length + 1200;
    const andar = (agora: number) => {
      if (!parado.current) tempo = (tempo + Math.min(agora - (antes || agora), 60)) % ciclo;
      antes = agora;
      const i = Math.min(Math.floor(tempo / (TRECHO + PARADA)), modulos.length - 1);
      const f = i === modulos.length - 1 ? 0 : suave(Math.min(Math.max((tempo - i * (TRECHO + PARADA) - PARADA) / TRECHO, 0), 1));
      pintar(parcial[i] + ((parcial[i + 1] ?? total) - parcial[i]) * f);
      const perto = f > 0.85 ? i + 1 : i;
      if (perto !== ultimo) setAtivo((ultimo = perto));
      quadro = requestAnimationFrame(andar);
    };
    const obs = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(quadro);
      antes = 0;
      if (e.isIntersecting) quadro = requestAnimationFrame(andar);
    });
    obs.observe(alvo);
    return () => { obs.disconnect(); cancelAnimationFrame(quadro); };
  }, [vertical, plano]);

  return (
    <div className="fpm-noite mt-14 overflow-hidden rounded-[18px] border border-[#28466f] px-4 py-8 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-2xl font-extrabold text-white sm:text-3xl">A trilha nova, em 7 módulos</h3>
        <button type="button" aria-pressed={pausado} onClick={() => setPausado(!pausado)} className="h-12 min-w-[92px] shrink-0 rounded-lg border border-[#31537f] bg-[#0b1b32] px-4 text-sm font-bold text-blue-100 transition-colors hover:border-blue-400 hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300">
          {pausado ? "Retomar" : "Pausar"}
        </button>
      </div>
      <div ref={caixa} className="relative mx-auto mt-4 w-full max-w-[420px] lg:max-w-none" style={{ aspectRatio: `${plano.w} / ${plano.h}` }}>
        <svg viewBox={`0 0 ${plano.w} ${plano.h}`} className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
          <path d={d} stroke="#1d3a66" strokeWidth="10" strokeLinecap="round" strokeDasharray="2 20" />
          <path ref={luz} d={d} stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" />
        </svg>
        <ol>
          {modulos.map((m, i) => {
            const p = plano.pontos[i];
            const aceso = i <= ativo;
            const lado = i % 2 ? "right-[52%] text-right" : "left-[52%]";
            return (
              <li key={m.nome}>
                <img
                  src={m.img}
                  alt=""
                  width={400}
                  height={400}
                  loading="lazy"
                  className={`absolute w-[42%] -translate-x-1/2 -translate-y-1/2 transition-[filter,scale] duration-500 ease-out lg:w-[14%] ${i === ativo ? "scale-110" : ""} ${aceso ? "brightness-[.6]" : "brightness-[.3] saturate-0"}`}
                  style={{ left: `${(p.x / plano.w) * 100}%`, top: `${(p.y / plano.h) * 100}%` }}
                />
                <div
                  className={`absolute ${vertical ? `${lado} w-[46%] -translate-y-1/2` : "w-[13%] -translate-x-1/2 text-center"}`}
                  style={vertical ? { top: `${(p.y / plano.h) * 100}%` } : { left: `${(p.x / plano.w) * 100}%`, top: `${((p.y + 100) / plano.h) * 100}%` }}
                >
                  <h4 className="text-lg font-bold leading-tight text-white">{i + 1}. {m.nome}</h4>
                  <p className="mt-1 font-semibold text-blue-300">{m.aulas} {m.aulas === 1 ? "aula" : "aulas"}</p>
                </div>
              </li>
            );
          })}
        </ol>
        <div ref={guia} className="pointer-events-none absolute z-10 w-[27%] -translate-x-1/2 -translate-y-[122%] lg:w-[12.5%]">
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#3b82f6_0%,rgba(37,99,235,.55)_38%,transparent_70%)]" />
          <img src={agentes.geekmaster.img} alt="" width={520} height={520} className="relative w-full brightness-[.75]" />
        </div>
      </div>
    </div>
  );
};

export default TrilhaAnimada;
