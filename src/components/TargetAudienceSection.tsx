import { X } from "lucide-react";
import { CartaoGeek } from "@/components/pacote/CarrosselVertical";
import lancar from "@/assets/cenas/lancar.webp";
import parou from "@/assets/cenas/parou.webp";
import equipe from "@/assets/cenas/equipe.webp";
import vende from "@/assets/cenas/vende.webp";

const forYou = [
  { img: lancar, title: "Quer lançar o primeiro produto", text: "Tem a ideia e não sabe a ordem das coisas." },
  { img: parou, title: "Já começou e parou no meio", text: "Quer entrar direto na etapa em que travou." },
  { img: equipe, title: "Não tem equipe", text: "Precisa de ajuda para escrever, programar e medir." },
  { img: vende, title: "Já vende", text: "Quer refazer página, medição e anúncio com IA." },
];

const notForYou = [
  "Procura renda garantida. A venda depende da sua oferta, da sua execução e da sua verba.",
  "Não pretende abrir o computador e seguir as etapas.",
  "Quer que façam tudo por você. Quem confere e aprova é você.",
  "Não quer usar IA na sua conta do ChatGPT ou do Claude.",
];

const TargetAudienceSection = () => (
  <section className="border-t border-white/[0.06] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="ty-h2 max-w-4xl">
        É para você <span className="fpm-2tom">se está em um destes pontos.</span>
      </h2>
      <ul className="-mx-4 mt-12 flex snap-x snap-mandatory gap-[18px] overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
        {forYou.map((p, i) => (
          <li key={p.title} className="w-[82%] shrink-0 snap-center sm:w-auto">
            <CartaoGeek rodape={`Ponto ${i + 1}`} nome={p.title} texto={p.text}>
              <img src={p.img} alt="" width={760} height={760} loading="lazy" className="fpm-some absolute inset-x-0 top-0 aspect-square brightness-[.6] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
            </CartaoGeek>
          </li>
        ))}
      </ul>
      <div className="mt-[18px] rounded-[18px] border border-[#28466f] bg-[#071225] p-6 sm:p-10 lg:grid lg:grid-cols-[1fr_2fr] lg:gap-12">
        <h3 className="text-2xl font-extrabold text-white sm:text-3xl">Melhor não comprar se você</h3>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:mt-0">
          {notForYou.map((t) => (
            <li key={t} className="flex gap-3 leading-snug text-white/80">
              <X className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default TargetAudienceSection;
