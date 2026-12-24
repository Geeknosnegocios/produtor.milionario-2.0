import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "Preciso saber programar?",
    answer: "Não. O Geek Dev escreve o código e você acompanha pelo passo a passo. Precisa ter um computador e disposição para seguir as etapas."
  },
  {
    question: "Em quanto tempo meu produto fica no ar?",
    answer: "Depende do produto e do tempo que você tem. No seu primeiro, conte também com a abertura das contas e a aprovação da plataforma de pagamento, que pode demorar."
  },
  {
    question: "Vou gastar com mais alguma coisa?",
    answer: "Sim. Os agentes usam a sua conta do ChatGPT ou do Claude, e você confere no site oficial qual plano atende. O domínio e a verba dos anúncios também são à parte. A primeira etapa mostra o que dá para deixar para depois."
  },
  {
    question: "Serve para qualquer nicho?",
    answer: "O método começa testando isso. Na etapa 3 você procura ofertas que já estão rodando e decide se segue ou descarta, antes de produzir."
  },
  {
    question: "Já tenho um produto. Vale a pena?",
    answer: "Vale se o seu problema está na oferta, na página, na medição ou no tráfego. Você pode ir direto para a etapa em que travou."
  },
  {
    question: "Dá para parcelar?",
    answer: "Sim, em até 12x de R$ 20,67 no cartão. No Pix, R$ 247 à vista. O checkout soma R$ 0,99 de taxa de serviço."
  },
  {
    question: "Por quanto tempo eu tenho acesso?",
    answer: "1 ano de acesso aos cursos, com as atualizações do período. O GeekZap vale por 3 meses."
  },
  {
    question: "Como recebo o acesso?",
    answer: "Por e-mail, depois que o pagamento é aprovado. Você entra em comunidade.geekacademy.site com o mesmo e-mail da compra."
  },
  {
    question: "E se eu desistir?",
    answer: "Nos primeiros 7 dias você recebe tudo de volta, por qualquer motivo. Até 30 dias, devolvemos 100% se você executou e não funcionou: basta mostrar a instalação feita, o link da página e o registro da tentativa de venda."
  },
  {
    question: "Vocês garantem que eu vou vender?",
    answer: "Não. A venda depende da sua oferta, da sua execução e da sua verba. O que garantimos está nas três camadas desta página: 7 dias por lei, 30 dias com execução comprovada e, se você preferir, o acesso vitalício no lugar da devolução."
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 md:py-32 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-blue-500/30 mb-6">
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-semibold text-blue-300">Perguntas Frequentes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            Antes de comprar, <span className="gradient-text">tire suas dúvidas</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground">
            Prazo, custos, acesso e garantia
          </p>
        </div>

        <div className="relative animate-slide-up" style={{ animationDelay: "100ms" }}>
          <div className="absolute -inset-[1px] bg-gradient-to-br from-blue-500/30 via-blue-500/30 to-blue-500/30 rounded-3xl" />

          <div className="relative glass-card rounded-3xl p-6 md:p-10">
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border border-white/5 rounded-xl px-6 data-[state=open]:border-blue-500/30 data-[state=open]:bg-white/[0.02] transition-all duration-300"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-semibold hover:text-blue-400 hover:no-underline py-5">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
