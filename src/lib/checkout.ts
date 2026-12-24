// Ida ao checkout: marca o clique e leva UTMs e IDs de clique junto.
// O InitiateCheckout da Meta sai do próprio checkout, quando ele abre. Um evento, um dono.
import { CHECKOUT_POPUP_URL, CHECKOUT_URL, PRECO, PRECO_POPUP } from "@/lib/oferta";
import { trackCheckoutClick } from "@/lib/tracking";

const CLICK_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "src", "sck", "fbclid", "gclid", "gbraid", "wbraid", "ttclid"];
const GUARDADO = "fpm2_origem";

// A última visita com parâmetros vale para a sessão, mesmo se a pessoa navegar e eles saírem da URL.
export function guardarOrigem() {
  try {
    const atual = new URLSearchParams(location.search);
    const origem = Object.fromEntries(CLICK_KEYS.flatMap((k) => (atual.get(k) ? [[k, atual.get(k)]] : [])));
    if (Object.keys(origem).length) sessionStorage.setItem(GUARDADO, JSON.stringify(origem));
  } catch { /* sem sessionStorage, seguem os parâmetros da URL */ }
}

export function comOrigem(url: string): string {
  const destino = new URL(url);
  let origem: Record<string, string> = {};
  try { origem = JSON.parse(sessionStorage.getItem(GUARDADO) || "{}"); } catch { /* noop */ }
  const atual = new URLSearchParams(location.search);
  for (const k of CLICK_KEYS) {
    const v = atual.get(k) || origem[k];
    if (v) destino.searchParams.set(k, v);
  }
  return destino.toString();
}

export function irParaCheckout(origem: string, { popup = false, novaAba = false } = {}) {
  trackCheckoutClick({ source: origem, value: popup ? PRECO_POPUP : PRECO, offer: popup ? "popup" : "black" });
  const url = comOrigem(popup ? CHECKOUT_POPUP_URL : CHECKOUT_URL);
  if (novaAba) window.open(url, "_blank");
  else window.location.href = url;
}
