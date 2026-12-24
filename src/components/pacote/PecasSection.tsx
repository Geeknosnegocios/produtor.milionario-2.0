import abertura from "@/assets/trilha/abertura.webp";
import chat from "@/assets/icones/chat.webp";
import folder from "@/assets/icones/folder.webp";
import laptop from "@/assets/icones/laptop.webp";
import globe from "@/assets/icones/globe.webp";
import slide from "@/assets/icones/slide.webp";
import clipboard from "@/assets/icones/clipboard.webp";
import data from "@/assets/icones/data.webp";
import { agentes } from "@/lib/agentes";

const PecasSection = () => (
  <section className="border-y border-blue-500/20 bg-[#061029] px-4 py-20 sm:px-6 sm:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="ty-h2 max-w-4xl">
        Não é só aula. <span className="fpm-2tom">Tem material para usar.</span>
      </h2>
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <article className="flex flex-col justify-between overflow-hidden rounded-2xl bg-[#020617] ring-1 ring-white/10 lg:row-span-2">
          <img src={abertura} alt="Mapa da Formação, com uma ilha para cada etapa" loading="lazy" className="w-full object-contain brightness-[.6] lg:my-auto" />
          <div className="p-6 sm:p-10">
            <h3 className="text-3xl font-extrabold text-white">Mapa da Formação</h3>
            <p className="mt-3 max-w-lg text-lg leading-snug text-white/75">10 etapas com checklist, prompts e os 11 agentes para baixar.</p>
          </div>
        </article>
        <article className="grid grid-cols-[1fr_auto] items-end gap-2 overflow-hidden rounded-2xl bg-blue-700">
          <div className="p-6 pr-0 sm:p-8 sm:pr-0">
            <h3 className="text-2xl font-extrabold text-white">Assistente IA</h3>
            <p className="mt-2 text-lg leading-snug text-white">9 especialistas para tirar dúvida, com o histórico das conversas.</p>
          </div>
          <img src={agentes.whatsapp.img} alt="" width={520} height={520} loading="lazy" className="w-36 sm:w-48" />
        </article>
        <article className="overflow-hidden rounded-2xl bg-[#0B1226] ring-1 ring-white/10">
          <div className="flex flex-wrap gap-4 p-6 pb-0 sm:p-8 sm:pb-0" aria-hidden="true">
            {[folder, laptop, globe, slide, clipboard, data, chat].map((i) => (
              <img key={i} src={i} alt="" width={128} height={128} loading="lazy" className="w-12" />
            ))}
          </div>
          <div className="p-6 sm:p-8">
            <h3 className="text-2xl font-extrabold text-white">Biblioteca Geek</h3>
            <p className="mt-2 text-lg leading-snug text-white/75">328 itens: skills, agentes e ferramentas selecionadas para Claude Code.</p>
          </div>
        </article>
      </div>
    </div>
  </section>
);

export default PecasSection;
