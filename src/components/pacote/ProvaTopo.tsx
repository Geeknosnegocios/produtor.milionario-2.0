import { Star, Users } from "lucide-react";
import { AVALIACAO, ALUNOS } from "@/lib/oferta";

const estrelas = [0, 1, 2, 3, 4];
const pilula = "flex min-h-12 items-center gap-2.5 rounded-full border border-[#28466f] bg-[#081127] px-4 py-2 text-sm font-semibold text-white sm:text-base";

// Números vêm de src/lib/oferta.ts. Iniciais de quem aparece nos depoimentos da página.
const ProvaTopo = () => (
  <ul className="mt-7 flex flex-wrap gap-3">
    <li className={pilula}>
      <span className="flex -space-x-2" aria-hidden="true">
        {[["M", "bg-blue-600"], ["R", "bg-[#12356f]"], ["A", "bg-blue-800"]].map(([letra, cor]) => (
          <span key={letra} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#081127] text-xs font-bold ${cor}`}>{letra}</span>
        ))}
      </span>
      <Users className="h-4 w-4 text-blue-400" aria-hidden="true" />
      {ALUNOS} alunos
    </li>
    <li className={pilula}>
      <span className="relative flex" aria-hidden="true">
        {estrelas.map((i) => <Star key={i} className="h-5 w-5 shrink-0 fill-white/15 text-transparent" />)}
        <span className="fpm-estrelas absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(AVALIACAO.nota / 5) * 100}%` }}>
          {estrelas.map((i) => <Star key={i} className="h-5 w-5 shrink-0 fill-yellow-400 text-yellow-400" />)}
        </span>
      </span>
      {AVALIACAO.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} em {AVALIACAO.total} avaliações
    </li>
  </ul>
);

export default ProvaTopo;
