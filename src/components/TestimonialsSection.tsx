import testimonial1 from "@/assets/testimonials/testimonial-1.png?format=webp&quality=80";
import testimonial3 from "@/assets/testimonials/testimonial-3.png?format=webp&quality=80";
import testimonial4 from "@/assets/testimonials/testimonial-4.png?format=webp&quality=80";
import testimonial5 from "@/assets/testimonials/testimonial-5.png?format=webp&quality=80";

const testimonials = [
  {
    image: testimonial4,
    quote: "Vocês acertaram na oferta, e quem está rodando que nem eu, está faturando. Agora só preciso escalar.",
    name: "Mensagem no WhatsApp",
  },
  {
    image: testimonial1,
    quote: "Você tá disparado como um dos melhores mentores do digital.",
    name: "Murilo Costa",
  },
  {
    image: testimonial5,
    quote: "Valeu demais, Geek. Me ajudou a destravar no digital.",
    name: "Marcos, sobre a mentoria",
  },
  {
    image: testimonial3,
    quote: "Eu concordo e assino embaixo!",
    name: "Raf Rodrigues",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="overflow-hidden bg-[#080A0F] pt-32 pb-32 relative" id="reviews">
      {/* Giant Background Text */}
      <div className="absolute top-[8%] left-0 right-0 w-full text-center pointer-events-none select-none z-0">
        <h2 className="text-[18vw] font-bold tracking-tighter text-white/[0.03] leading-none whitespace-nowrap">
          Mensagens
        </h2>
      </div>

      <div className="md:px-12 z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto px-6 relative items-end">

        {/* Left Controls/Info */}
        <div className="lg:col-span-4 flex flex-col h-full justify-start">
          <div className="mt-4 mb-8">
            <h2 className="ty-h2 mb-6">
              Quem já colocou<br />
              <span className="text-blue-400">para rodar.</span>
            </h2>
            <p className="ty-lead max-w-md">
              Conversas de WhatsApp. Os resultados são individuais e dependem da oferta, da execução e da verba.
            </p>

          </div>
        </div>

        {/* Right Carousel */}
        <div
          className="lg:col-span-8 relative overflow-hidden"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          }}
        >
          <div className="testimonial-track flex pb-4 gap-x-6">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="group testimonial-card w-[280px] md:w-[320px] bg-[#0E0F11] border border-white/[0.08] hover:border-blue-500/30 transition-colors duration-500 rounded-xl overflow-hidden flex-shrink-0 flex flex-col"
              >
                {/* Image · full print preserved */}
                <div className="relative w-full overflow-hidden bg-gradient-to-br from-blue-950/30 to-[#0B0C0E] flex items-center justify-center">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-full h-auto max-h-[480px] object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Content */}
                <div className="p-4 border-t border-white/[0.06]">
                  <p className="text-xs text-white/65 leading-relaxed mb-5 line-clamp-3">
                    "{t.quote}"
                  </p>
                  <div className="flex justify-between items-end border-t border-white/[0.06] pt-3">
                    <span className="text-xs font-bold text-white">{t.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .testimonial-track {
          width: max-content;
          animation: testimonial-scroll 45s linear infinite;
        }
        .testimonial-track:hover {
          animation-play-state: paused;
        }
        @keyframes testimonial-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
