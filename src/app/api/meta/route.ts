import { after, NextResponse, type NextRequest } from "next/server";
import { META_WHATSAPP_EVENT, metaLeadEventFor } from "@/lib/meta";
import { products } from "@/lib/products";

const GRAPH_VERSION = "v24.0";
const ALLOWED_EVENTS = new Set<string>([
  "PageView",
  META_WHATSAPP_EVENT,
  ...products.map(metaLeadEventFor),
]);

// API de Conversões da Meta. O token fica só aqui no servidor
// (META_CAPI_TOKEN na Vercel), nunca vai para o navegador.
export async function POST(request: NextRequest) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const token = process.env.META_CAPI_TOKEN;
  if (!pixelId || !token) return new NextResponse(null, { status: 204 });

  // Aceita só chamadas feitas pelo próprio site
  const host = request.headers.get("host");
  let body: {
    name?: unknown;
    eventId?: unknown;
    url?: unknown;
    customData?: { content_ids?: unknown };
  };
  let url: URL;
  try {
    if (new URL(request.headers.get("origin") ?? "").host !== host) {
      return new NextResponse(null, { status: 403 });
    }
    body = await request.json();
    url = new URL(String(body.url));
  } catch {
    return new NextResponse(null, { status: 400 });
  }

  const { name, eventId } = body;
  if (
    typeof name !== "string" ||
    !ALLOWED_EVENTS.has(name) ||
    typeof eventId !== "string" ||
    !eventId ||
    eventId.length > 100 ||
    url.host !== host
  ) {
    return new NextResponse(null, { status: 400 });
  }

  // Preço e nome saem do catálogo, não do que o navegador mandou
  const ids = body.customData?.content_ids;
  const slug = Array.isArray(ids) ? ids[0] : undefined;
  const product = products.find((p) => p.slug === slug);

  const now = Date.now();
  const fbclid = url.searchParams.get("fbclid");
  const fbc =
    request.cookies.get("_fbc")?.value ??
    (fbclid ? `fb.1.${now}.${fbclid}` : undefined);
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    undefined;

  const payload = {
    data: [
      {
        event_name: name,
        event_time: Math.floor(now / 1000),
        event_id: eventId,
        event_source_url: url.href,
        action_source: "website",
        user_data: {
          client_ip_address: ip,
          client_user_agent: request.headers.get("user-agent") ?? undefined,
          fbp: request.cookies.get("_fbp")?.value,
          fbc,
        },
        custom_data: product && {
          content_name: product.name,
          content_ids: [product.slug],
          content_type: "product",
          value: product.price,
          currency: "BRL",
        },
      },
    ],
    // Só para a aba "Testar eventos"; remover da Vercel depois do teste
    test_event_code: process.env.META_TEST_EVENT_CODE || undefined,
  };

  after(async () => {
    try {
      const res = await fetch(
        `https://graph.facebook.com/${GRAPH_VERSION}/${pixelId}/events`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
          signal: AbortSignal.timeout(8000),
        },
      );
      if (!res.ok) console.error("Meta CAPI", res.status, await res.text());
    } catch (error) {
      console.error("Meta CAPI", error);
    }
  });

  return new NextResponse(null, { status: 204 });
}