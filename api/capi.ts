// Meta Conversions API (CAPI) — server-side event relay
// Página de vendas (/): pixel 1627848199021741, env META_CAPI_TOKEN_1627848199021741 (secreto).
// Outras rotas: pixel 2072830730255789, env FB_CAPI_TOKEN (secreto) e FB_PIXEL_ID (opcional).
// Cliente envia event_id igual ao do pixel → Meta deduplica (1 evento, não 2).

import { createHash } from "node:crypto";

const GRAPH_VERSION = "v26.0";
const PIXEL_VENDAS = "1627848199021741";
const PIXEL_ANTERIOR = "2072830730255789";
// Compra e InitiateCheckout saem do checkout; aqui só os eventos da página.
const EVENTOS = ["PageView", "ViewContent", "Lead", "InitiateCheckout", "CliqueComprar"];

interface CapiBody {
  event_name?: string;
  event_id?: string;
  event_source_url?: string;
  fbp?: string;
  fbc?: string;
  uid?: string;
  pixel?: string;
  custom_data?: Record<string, unknown>;
  test_event_code?: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "method_not_allowed" });
    return;
  }

  let body: CapiBody = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
  } catch {
    res.status(400).json({ error: "invalid_json" });
    return;
  }

  if (!body.event_name) {
    res.status(400).json({ error: "missing_event_name" });
    return;
  }
  if (!EVENTOS.includes(body.event_name)) {
    res.status(400).json({ error: "event_not_allowed" });
    return;
  }

  const vendas = body.pixel === PIXEL_VENDAS;
  const PIXEL = vendas ? PIXEL_VENDAS : process.env.FB_PIXEL_ID || PIXEL_ANTERIOR;
  const TOKEN_ENV = vendas ? `META_CAPI_TOKEN_${PIXEL_VENDAS}` : "FB_CAPI_TOKEN";
  const TOKEN = process.env[TOKEN_ENV];
  if (!TOKEN) {
    res.status(500).json({ error: `missing_${TOKEN_ENV}` });
    return;
  }

  const fwd = (req.headers["x-forwarded-for"] as string) || "";
  const ip = fwd.split(",")[0].trim() || req.socket?.remoteAddress || undefined;
  const ua = (req.headers["user-agent"] as string) || undefined;

  const user_data: Record<string, unknown> = {};
  if (ip) user_data.client_ip_address = ip;
  if (ua) user_data.client_user_agent = ua;
  if (body.fbp) user_data.fbp = body.fbp;
  if (body.fbc) user_data.fbc = body.fbc;
  if (body.uid) user_data.external_id = [createHash("sha256").update(String(body.uid).trim().toLowerCase()).digest("hex")];

  const event = {
    event_name: body.event_name,
    event_time: Math.floor(Date.now() / 1000),
    event_id: body.event_id,
    action_source: "website",
    event_source_url: body.event_source_url,
    user_data,
    custom_data: body.custom_data || {},
  };

  const payload: Record<string, unknown> = { data: [event] };
  if (body.test_event_code) payload.test_event_code = body.test_event_code;

  try {
    const url = `https://graph.facebook.com/${GRAPH_VERSION}/${PIXEL}/events`;
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${TOKEN}` },
      body: JSON.stringify(payload),
    });
    const j = await r.json();
    res.status(r.ok ? 200 : 502).json(j);
  } catch (err) {
    res.status(502).json({ error: "capi_request_failed", detail: String(err) });
  }
}
