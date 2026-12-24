import quiz from "@/assets/bonus/quiz.webp";
import edicao from "@/assets/bonus/edicao.webp";
import paginas from "@/assets/bonus/paginas.webp";
import comunidade from "@/assets/bonus/comunidade.webp";
import comandos from "@/assets/bonus/comandos.webp";
import auditoria from "@/assets/bonus/auditoria.webp";
import funis from "@/assets/bonus/funis.webp";
import saas from "@/assets/bonus/saas.webp";
import { cursos } from "@/lib/capas";
import { pecas } from "@/lib/oferta";

export type Bonus = { capa: string; nome: string; preco: number; texto: string; novo: boolean };

// Os 8 bônus da página original, com os valores de lá.
export const bonusDaFormacao: Bonus[] = [
  { capa: quiz, nome: "Quiz Interativo Pago/Free", preco: 297, texto: "Captura o lead e entrega um resultado personalizado. Versão paga e free, para qualquer nicho." },
  { capa: edicao, nome: "Kit de Edição para Criativos", preco: 197, texto: "Templates prontos de CapCut, com hooks visuais e transições." },
  { capa: paginas, nome: "50 Templates de Página", preco: 197, texto: "50 páginas de venda para modelar: troque o produto e publique." },
  { capa: comunidade, nome: "Comunidade Geek Produtores, 30 dias", preco: 97, texto: "Tire dúvidas, mostre seu produto e receba retorno." },
  { capa: comandos, nome: "100 Comandos Master Claude", preco: 197, texto: "Pesquisa, copy, tráfego e design no Claude e no ChatGPT. Cole e execute." },
  { capa: auditoria, nome: "Auditoria Gravada da Sua Página", preco: 497, texto: "Você manda a página e eu gravo 15 minutos apontando ajustes de copy, design e gatilhos." },
  { capa: funis, nome: "Templates Cakto Prontos pra Clonar", preco: 297, texto: "3 funis completos, com front, 5 order bumps e 2 upsells, para adaptar ao seu produto." },
  { capa: saas, nome: "Geek SAAS", preco: 1997, texto: "A base do seu produto digital com IA: telas, banco, login e publicação." },
].map((b) => ({ ...b, novo: false }));

const capaDe = (nome: string) =>
  cursos.find((c) => c.nome === nome || (nome === "Claude Code e Codex" && c.curto === "Claude Code") || (nome.startsWith("GeekZap") && c.curto === "GeekZap"))!.capa;

// Tudo que o pacote soma à Formação também entra como bônus.
export const bonusNovos: Bonus[] = pecas.slice(1).map((p) => ({ capa: capaDe(p.nome), nome: p.nome, preco: p.preco, texto: `${p.resumo}.`, novo: true }));

export const bonus = [...bonusNovos, ...bonusDaFormacao];
export const VALOR_BONUS = bonus.reduce((s, b) => s + b.preco, 0);
