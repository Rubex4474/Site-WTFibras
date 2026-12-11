import type { Product } from "./products";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export type MetaEventName = "PageView" | "Contact";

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
  window.fbq?.("track", name, customData ?? {}, { eventID: eventId });

  // O cookie _fbp só existe depois que o pixel carrega; no PageView,
  // espera um pouco por ele para a Meta reconhecer melhor o visitante.
  if (name === "PageView" && !document.cookie.includes("_fbp=")) {
    setTimeout(() => sendToServer(name, eventId, customData), 1500);
  } else {
    sendToServer(name, eventId, customData);
  }
}

export function trackWhatsappContact(product?: Product) {
  trackMeta(
    "Contact",
    product && {
      content_name: product.name,
      content_ids: [product.slug],
      content_type: "product",
      value: product.price,
      currency: "BRL",
    },
  );
}