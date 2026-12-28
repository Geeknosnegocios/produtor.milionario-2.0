import { Star, Users } from "lucide-react";
import { AVALIACAO, ALUNOS } from "@/lib/oferta";
import printMurilo from "@/assets/testimonials/testimonial-1.png?format=webp&quality=80";
import printRaf from "@/assets/testimonials/testimonial-3.png?format=webp&quality=80";

const estrelas = [0, 1, 2, 3, 4];
// Recorte CSS da foto de perfil dentro dos prints de depoimento (centro do avatar no print).
const fotos = [
  { src: printMurilo, x: 6, y: 59 },
  { src: printRaf, x: 6, y: 84 },
  { src: printMurilo, x: 6, y: 89 },
];
const pilula = "flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-[#28466f] bg-[#081127] px-4 py-2 text-sm font-semibold text-white sm:text-base";

// Fotos recortadas dos prints de depoimento da própria página.
const ProvaTopo = () => (
  <ul className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:items-stretch lg:justify-start">
    <li className={pilula}>
      <span className="flex -space-x-2" aria-hidden="true">
        {fotos.map((foto, i) => (
          <span key={i} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#081127] bg-[#12356f]">
            <img src={foto.src} alt="" loading="lazy" className="absolute max-w-none" style={{ width: 470, left: 16 - (foto.x / 100) * 470, top: 16 - (foto.y / 100) * 697 }} />
          </span>
        ))}
      </span>
      <Users className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
      {ALUNOS} alunos
    </li>
    <li className={pilula}>
      <span className="relative flex shrink-0" aria-hidden="true">
        {estrelas.map((i) => <Star key={i} className="h-5 w-5 shrink-0 fill-white/15 text-transparent" />)}
        <span className="absolute inset-y-0 left-0 flex overflow-hidden" style={{ width: `${(AVALIACAO.nota / 5) * 100}%` }}>
          {estrelas.map((i) => <Star key={i} className="h-5 w-5 shrink-0 fill-yellow-400 text-yellow-400" />)}
        </span>
      </span>
      {AVALIACAO.nota.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} em {AVALIACAO.total} avaliações
    </li>
  </ul>
);

export default ProvaTopo;
