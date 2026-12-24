// Meta Pixel (client) + Conversions API (server, dedup) + GTM event tracking
// Pixel: 1627848199021741 na página de vendas (/), 2072830730255789 nas outras rotas.
// Carregado no index.html, só no domínio de produção.
// GTM ID: GTM-N393KNX3 (GA4)
// Client dispara fbq com {eventID}. Server (/api/capi) recebe o mesmo event_id → Meta deduplica.

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    __fpmTrack?: { pixel: string; uid: string; fbp: string; fbc?: string; pageViewId: string };
    dataLayer?: unknown[];
  }
}

type Currency = 'BRL';

interface CheckoutEventParams {
  value: number;
  currency?: Currency;
  content_name?: string;
  content_ids?: string[];
  source?: string; // hero | header | fixed-cta | exit-modal | cta-section | value-section
}

function safeCall(fn?: (...args: unknown[]) => void, ...args: unknown[]) {
  try {
    fn?.(...args);
  } catch (err) {
    console.warn('[tracking] error firing event', err);
  }
}

function getCookie(name: string): string | undefined {
  try {
    const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : undefined;
  } catch {
    return undefined;
  }
}

function newEventId(): string {
  try {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  } catch { /* noop */ }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function testEventCode(): string | undefined {
  try {
    return localStorage.getItem('fb_test_event_code') || undefined;
  } catch {
    return undefined;
  }
}

// Só existe em produção: em prévia e teste nenhum evento vai para a Meta.
const visitante = () => (typeof window !== 'undefined' ? window.__fpmTrack : undefined);

// Envia o mesmo evento server-side (CAPI) com event_id idêntico ao do pixel → dedup.
function sendServerEvent(event_name: string, custom_data: Record<string, unknown>, event_id: string) {
  const v = visitante();
  // /blackfriday não carrega o pixel daqui, mas a oferta dela continua mandando pelo servidor.
  if (!v && !(location.hostname === 'produtor.geekacademy.site' && location.pathname.startsWith('/blackfriday'))) return;
  try {
    const body = {
      event_name,
      event_id,
      event_source_url: typeof location !== 'undefined' ? location.href : undefined,
      fbp: getCookie('_fbp') || v?.fbp,
      fbc: getCookie('_fbc') || v?.fbc,
      uid: v?.uid,
      pixel: v?.pixel,
      custom_data,
      test_event_code: testEventCode(),
    };
    fetch('/api/capi', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      keepalive: true,
    }).catch(() => { /* silencioso: não bloqueia UX */ });
  } catch { /* noop */ }
}

// Dispara pixel (com eventID) + dataLayer + CAPI, compartilhando o mesmo event_id.
function fireEvent(event_name: string, data: Record<string, unknown>, dataLayerEvent: string) {
  const event_id = newEventId();
  safeCall(window.fbq, 'track', event_name, data, { eventID: event_id });
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: dataLayerEvent, ...data });
  sendServerEvent(event_name, data, event_id);
}

// PageView do navegador sai no index.html; aqui vai o par do servidor, com o mesmo event_id.
export function trackPageViewServer() {
  const v = visitante();
  if (v) sendServerEvent('PageView', {}, v.pageViewId);
}

// Eventos do GA4 pela tag que o GTM já publica: não precisam de tag nova no GTM.
const GA4_ID = 'G-7M9K48M7DF';
function ga4(..._args: [command: 'event', name: string, params: Record<string, unknown>]) {
  window.dataLayer = window.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params -- o GTM exige o objeto arguments, não um array
  window.dataLayer.push(arguments);
}

const itemGa4 = (value: number, offer?: string) => ({
  currency: 'BRL',
  value,
  items: [{ item_id: 'produtor-milion-rio-2-0-blackfriday', item_name: 'Produtor Milionário 2.0', price: value, quantity: 1, ...(offer ? { item_variant: offer } : {}) }],
});

// O checkout da oferta tem o mesmo pixel desta página: o InitiateCheckout sai de lá
// e o clique aqui é CliqueComprar, para não contar duas vezes. Sem pixel no checkout, use false.
const CHECKOUT_TEM_PIXEL = true;

// Clique em comprar: clique_comprar no GA4 (o begin_checkout sai do checkout) e, na Meta, o evento acima.
export function trackCheckoutClick({ source, value, offer }: { source: string; value: number; offer: string }) {
  const event_id = newEventId();
  const data = {
    source, value, currency: 'BRL', offer,
    content_name: 'Produtor Milionário 2.0',
    content_ids: ['produtor-milion-rio-2-0-blackfriday'],
    content_type: 'product',
  };
  const evento = CHECKOUT_TEM_PIXEL ? 'CliqueComprar' : 'InitiateCheckout';
  safeCall(window.fbq, CHECKOUT_TEM_PIXEL ? 'trackCustom' : 'track', evento, data, { eventID: event_id });
  ga4('event', 'clique_comprar', { cta_source: source, ...itemGa4(value, offer), send_to: GA4_ID });
  sendServerEvent(evento, data, event_id);
}

// Oferta vista: ViewContent na Meta e view_item no GA4.
export function trackOfertaVista(value: number) {
  const data = {
    content_name: 'Produtor Milionário 2.0',
    content_ids: ['produtor-milion-rio-2-0-blackfriday'], // mesmo id do checkout
    content_type: 'product',
    value,
    currency: 'BRL',
  };
  ga4('event', 'view_item', { ...itemGa4(value), send_to: GA4_ID });
  fireEvent('ViewContent', data, 'view_content');
}

export function trackInitiateCheckout(params: CheckoutEventParams) {
  const data = {
    value: params.value,
    currency: params.currency ?? 'BRL',
    content_name: params.content_name ?? 'Produtor Milionário 2.0',
    content_ids: params.content_ids ?? ['produtor-milionario-2'],
    content_type: 'product',
    source: params.source ?? 'unknown',
  };
  fireEvent('InitiateCheckout', data, 'initiate_checkout');
}

export function trackLead(source: string, value = 247) {
  const data = { value, currency: 'BRL', content_name: 'Produtor Milionário 2.0', source };
  fireEvent('Lead', data, 'lead');
}

export function trackViewContent(contentName = "Produtor Milionário 2.0") {
  const data = {
    content_name: contentName,
    content_ids: ['produtor-milionario-2'],
    content_type: 'product',
    value: 247,
    currency: 'BRL',
  };
  fireEvent('ViewContent', data, 'view_content');
}

export function trackScrollDepth(percent: number) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'scroll_depth', percent });
}

export function trackCustomEvent(name: string, payload: Record<string, unknown> = {}) {
  safeCall(window.fbq, 'trackCustom', name, payload);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...payload });
}
