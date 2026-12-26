// Dados da oferta em um lugar só. Mudou preço, link ou validade? Troque aqui.
export const CHECKOUT_URL = "https://pay.geekacademy.site/c/produtor-milion-rio-2-0-blackfriday?o=black";
export const PRECO = 247;
// Popup de saída: só a Formação.
export const CHECKOUT_POPUP_URL = "https://pay.geekacademy.site/c/produtor-milion-rio-2-0-blackfriday?o=popup";
export const PRECO_POPUP = 197;
export const PARCELA = "12x de R$ 20,67";
export const ACESSO = "1 ano de acesso";
// Último dia do pacote completo, ex.: "10 de janeiro". Vazio = a página não fala em data.
export const PACOTE_ATE = "";

// Micro VSL do topo. Para trocar: o id do YouTube, a duração e o formato ("horizontal" ou "vertical").
export const MICRO_VSL: { id: string; duracao: string; formato: "horizontal" | "vertical" } = {
  id: "W_IUo_4jUhc", // VSL do pacote, 7:04, não listada no Geek nos Negócios (26/12/2026)
  duracao: "7 min",
  formato: "horizontal",
};

export const pecas = [
  { nome: "Formação Produtor Milionário 2.0", resumo: "158 aulas, Mapa, Assistente IA e Biblioteca Geek", preco: 247 },
  { nome: "Infinity Farm", resumo: "Contingência e estrutura de contas", preco: 197 },
  { nome: "Infinity Pixel", resumo: "Distribuição do pixel por API", preco: 127 },
  { nome: "Geek OS", resumo: "Seu negócio organizado no Claude Code", preco: 97 },
  { nome: "Infinity Criativos", resumo: "Imagens, avatares e vídeos com IA", preco: 47 },
  { nome: "Human Factory", resumo: "Workshop de influenciadores virtuais", preco: 47 },
  { nome: "Claude Code e Codex", resumo: "38 aulas para usar os agentes", preco: 247 },
  { nome: "GeekZap por 3 meses", resumo: "Funis agendados no WhatsApp Web", preco: 97 },
];
export const SEPARADO = pecas.reduce((soma, p) => soma + p.preco, 0);
export const reais = (n: number) => `R$ ${n.toLocaleString("pt-BR")}`;

// Tabela reviews da comunidade em 23/12/2026: 14 avaliações, média 4,29.
export const AVALIACAO = { nota: 4.3, total: 14 };
// Número da página atual. No banco da comunidade havia 788 pessoas em 23/12/2026.
export const ALUNOS = "+1.000";
