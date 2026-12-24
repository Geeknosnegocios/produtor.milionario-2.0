import geekmaster from "@/assets/agentes/geekmaster.webp";
import minerador from "@/assets/agentes/minerador.webp";
import copy from "@/assets/agentes/copy.webp";
import dev from "@/assets/agentes/dev.webp";
import criativos from "@/assets/agentes/criativos.webp";
import tracking from "@/assets/agentes/tracking.webp";
import trafego from "@/assets/agentes/trafego.webp";
import publicador from "@/assets/agentes/publicador.webp";
import whatsapp from "@/assets/agentes/whatsapp.webp";
import sucesso from "@/assets/agentes/sucesso.webp";
import financeiro from "@/assets/agentes/financeiro.webp";

export const agentes = {
  geekmaster: { img: geekmaster, nome: "GeekMaster", faz: "Coordena tudo e diz o próximo passo", fase: "Coordena" },
  minerador: { img: minerador, nome: "Geek Minerador", faz: "Acha ofertas que já estão rodando e traz os links", fase: "Para criar" },
  copy: { img: copy, nome: "Geek Copy", faz: "Escreve a página de vendas", fase: "Para criar" },
  dev: { img: dev, nome: "Geek Dev", faz: "Cria o produto, o banco e a página", fase: "Para criar" },
  criativos: { img: criativos, nome: "Geek Criativos", faz: "Monta as peças do anúncio", fase: "Para vender" },
  tracking: { img: tracking, nome: "Geek Tracking", faz: "Confere eventos, UTMs e compra", fase: "Para vender" },
  trafego: { img: trafego, nome: "Geek Tráfego", faz: "Monta a campanha pausada e lê o funil", fase: "Para vender" },
  publicador: { img: publicador, nome: "Geek Publicador", faz: "Prepara conteúdo para você aprovar", fase: "Para vender" },
  whatsapp: { img: whatsapp, nome: "Geek WhatsApp", faz: "Responde dúvidas e passa o caso para você", fase: "Para cuidar" },
  sucesso: { img: sucesso, nome: "Geek Sucesso", faz: "Cuida de boas-vindas, uso e recompra", fase: "Para cuidar" },
  financeiro: { img: financeiro, nome: "Geek Financeiro", faz: "Mostra o que sobrou de verdade", fase: "Para cuidar" },
} as const;
export type AgenteId = keyof typeof agentes;
