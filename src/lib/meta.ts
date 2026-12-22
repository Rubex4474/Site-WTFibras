import { shortNameFor, type Product } from "./products";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

// Evento próprio em vez do padrão "Contact": a Meta só libera Contact em
// campanhas de Leads/Engajamento, e o cliente anuncia com objetivo Vendas.
export const META_WHATSAPP_EVENT = "Clique WhatsApp";

export type MetaEventName =
  | "PageView"
  | typeof META_WHATSAPP_EVENT
  | `Lead ${string}`;

// Um evento por spa (ex.: "Lead Copacabana"), para comparar na Meta qual
// modelo chama mais atenção.
export function metaLeadEventFor(product: Product): MetaEventName {
  return `Lead ${shortNameFor(product)}`;
}

function sendToServer(
  name: MetaEventName,
  eventId: string,
  customData?: Record<string, unknown>,
) {
  // keepalive: o envio termina mesmo se o clique tirar a pessoa da página
  fetch("/api/meta", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, eventId, url: window.location.href, customData }),
    keepalive: true,
  }).catch(() => {});
}

// Envia o mesmo evento pelo pixel e pela API de Conversões. O event_id
// igual nos dois faz a Meta contar uma vez só.
export function trackMeta(
  name: MetaEventName,
  customData?: Record<string, unknown>,
) {
  if (!META_PIXEL_ID) return;
  const eventId = `${Date.now()}.${Math.random().toString(36).slice(2)}`;
  // Nomes que não são padrão da Meta precisam ir por trackCustom
  const method = name === "PageView" ? "track" : "trackCustom";
  window.fbq?.(method, name, customData ?? {}, { eventID: eventId });

  // O cookie _fbp só existe depois que o pixel carrega; no PageView,
  // espera um pouco por ele para a Meta reconhecer melhor o visitante.
  if (name === "PageView" && !document.cookie.includes("_fbp=")) {
    setTimeout(() => sendToServer(name, eventId, customData), 1500);
  } else {
    sendToServer(name, eventId, customData);
  }
}

// "Clique WhatsApp" soma todos os cliques no WhatsApp; "Lead <spa>" separa por modelo
export function trackWhatsappContact(product?: Product) {
  const customData = product && {
    content_name: product.name,
    content_ids: [product.slug],
    content_type: "product",
    value: product.price,
    currency: "BRL",
  };
  trackMeta(META_WHATSAPP_EVENT, customData);
  if (product) trackMeta(metaLeadEventFor(product), customData);
}