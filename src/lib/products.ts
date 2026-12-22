export const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=5511961425394";

// Frete grátis garantido para Minas Gerais, com as mesmas condições
// estendidas para estes outros estados — válido para toda a linha.
export const FREE_SHIPPING_HIGHLIGHT = "Minas Gerais";
export const FREE_SHIPPING_STATES = ["SP", "RJ", "PR", "MT", "SC"];
export const FREE_SHIPPING_STATES_LABEL = "MG, SP, RJ, PR, MT e SC";

// Itens inclusos no valor — iguais em toda a linha; só o número de jatos
// muda por modelo, então ele vem do próprio produto.
export const INCLUDED_ITEMS = ["Aquecedor", "Cromoterapia", "Instalação"];

export function includedItemsFor(product: Product) {
  const items = product.included ?? INCLUDED_ITEMS;
  return product.jets ? [`${product.jets} jatos`, ...items] : items;
}

// Nome curto usado no card, no botão e no evento da Meta (ex.: "Copacabana")
export function shortNameFor(product: Product) {
  return product.shortName ?? product.name.replace("Spa ", "");
}

export function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

export function whatsappUrlFor(product: Product) {
  const text = encodeURIComponent(
    `Olá! Quero falar sobre ${product.article ?? "o"} ${product.name}.`,
  );
  return `${WHATSAPP_URL}&text=${text}`;
}

// Subdivisões do site, nesta ordem, na apresentação e no catálogo
export const CATEGORIES = [
  { id: "spa", label: "Spas de hidromassagem" },
  { id: "banheira", label: "Banheiras" },
  { id: "ofuro", label: "Ofurôs" },
] as const;

// Campos opcionais ficam escondidos no site até a WT Fibras confirmar o dado
// (ofurôs e banheira entraram em dez/2026 ainda sem ficha técnica).
export type Product = {
  slug: string;
  name: string;
  shortName?: string;
  article?: "o" | "a";
  category: "spa" | "banheira" | "ofuro";
  capacity?: number;
  liters?: number;
  dimensions?: string;
  line?: string;
  jets?: number;
  // Itens inclusos; sem este campo, vale INCLUDED_ITEMS (padrão dos spas)
  included?: string[];
  price: number;
  originalPrice?: number;
  // Preço à vista, quando a WT Fibras informou um (ex.: criativo da campanha).
  // Não mostramos valor de parcela: não sabemos se o parcelamento tem juros.
  cashPrice?: number;
  installments: number;
  tagline: string;
  description: string;
  image: string;
  hasRealPhoto: boolean;
  video?: string;
  videoPoster?: string;
  color: string;
  colorSoft: string;
  colorDeep: string;
};

export const products: Product[] = [
  // Copacabana em primeiro: é o spa principal do anúncio (dez/2026)
  {
    slug: "copacabana",
    name: "Spa Copacabana",
    category: "spa",
    capacity: 7,
    liters: 1750,
    dimensions: "2,20 x 2,40 x 0,90m",
    line: "Linha Basic",
    // 10 jatos, à vista e 10x: conferidos no criativo da pronta entrega (dez/2026)
    jets: 10,
    price: 10897,
    cashPrice: 10500,
    installments: 10,
    tagline: "Clima de praia, todo dia",
    description:
      "Inspirado no verão carioca. Espaço de sobra para reunir os amigos, jatos distribuídos em toda a extensão e a sensação de estar em um resort particular — sem sair de casa.",
    image: "/images/spa-copacabana.png",
    hasRealPhoto: true,
    video: "/videos/spa-copacabana.mp4",
    videoPoster: "/images/spa-copacabana-poster.jpg",
    color: "#0E8F6B",
    colorSoft: "#8FE8C4",
    colorDeep: "#053B2E",
  },
  {
    slug: "barcelona",
    name: "Spa Barcelona",
    category: "spa",
    capacity: 4,
    liters: 700,
    dimensions: "1,70 x 1,60 x 0,80m",
    line: "Linha Basic",
    jets: 8,
    // preços passados pelo cliente para a pronta entrega (dez/2026)
    price: 8997,
    cashPrice: 8250,
    installments: 10,
    tagline: "O clássico compacto",
    description:
      "O ponto de partida ideal para casais ou famílias pequenas. Formato enxuto que cabe em varandas e áreas compactas, sem abrir mão da potência de hidromassagem WT Fibras.",
    image: "/images/spa-barcelona.png",
    hasRealPhoto: true,
    video: "/videos/spa-barcelona.mp4",
    videoPoster: "/images/spa-barcelona-poster.jpg",
    color: "#1B4F72",
    colorSoft: "#8EC6E8",
    colorDeep: "#0A2540",
  },
  // Spa Redondo removido em 2026-12-09: não entra na promoção de pronta
  // entrega. Fotos/vídeo continuam em public/ caso ele volte.
  {
    slug: "quadrado",
    name: "Spa Quadrado",
    category: "spa",
    capacity: 5,
    liters: 1050,
    dimensions: "2,00 x 2,00 x 0,90m",
    line: "Linha Basic",
    jets: 10,
    // preços do criativo da pronta entrega (dez/2026)
    price: 9467,
    cashPrice: 8850,
    installments: 10,
    tagline: "Equilíbrio em cada ângulo",
    description:
      "Linhas retas, proporções generosas e a versatilidade de encaixar em qualquer projeto. O modelo mais equilibrado da linha WT Fibras, entre espaço e praticidade.",
    image: "/images/spa-quadrado.png",
    hasRealPhoto: true,
    video: "/videos/spa-quadrado.mp4",
    videoPoster: "/images/spa-quadrado-poster.jpg",
    color: "#004D7C",
    colorSoft: "#8FCBEA",
    colorDeep: "#022A42",
  },
  // Spa Crystal entrou no lugar do Itaparica em 2026-12-22. Ainda sem foto
  // própria: usa a do Itaparica marcada como "Imagem ilustrativa".
  {
    slug: "crystal",
    name: "Spa Crystal",
    category: "spa",
    price: 10699,
    cashPrice: 9899,
    installments: 10,
    tagline: "Água cristalina, todo dia",
    description:
      "Spa de hidromassagem WT Fibras à pronta entrega. Chame no WhatsApp para receber fotos, medidas e a ficha técnica completa.",
    image: "/images/spa-itaparica.png",
    hasRealPhoto: false,
    color: "#2E7FA8",
    colorSoft: "#A9E1F5",
    colorDeep: "#0B2F45",
  },
  {
    slug: "grecia-dupla",
    name: "Banheira Grécia Dupla",
    shortName: "Grécia Dupla",
    article: "a",
    category: "banheira",
    line: "Banheira de hidromassagem",
    included: [],
    price: 4990,
    cashPrice: 4690,
    installments: 10,
    tagline: "Hidromassagem para dois",
    description:
      "Banheira de hidromassagem dupla, com dois encostos lado a lado. Chame no WhatsApp para receber medidas e a ficha técnica completa.",
    image: "/images/banheira-grecia-dupla.png",
    hasRealPhoto: true,
    color: "#4A5F8C",
    colorSoft: "#BFCBEB",
    colorDeep: "#1A2340",
  },
  {
    slug: "ofuro-florida",
    name: "Ofurô Florida",
    shortName: "Ofurô Florida",
    category: "ofuro",
    line: "Ofurô",
    included: [],
    price: 6999,
    cashPrice: 6697,
    installments: 10,
    tagline: "Frente a frente",
    description:
      "Formato oval com encosto nas duas pontas, para relaxar frente a frente. Chame no WhatsApp para receber medidas e a ficha técnica completa.",
    image: "/images/ofuro-florida.png",
    hasRealPhoto: true,
    color: "#B0564A",
    colorSoft: "#F2C1B4",
    colorDeep: "#431B16",
  },
  {
    slug: "ofuro-star-duplo",
    name: "Ofurô Star Duplo",
    shortName: "Ofurô Star Duplo",
    category: "ofuro",
    line: "Ofurô",
    included: [],
    price: 8100,
    cashPrice: 7399,
    installments: 10,
    tagline: "O charme da madeira",
    description:
      "Ofurô duplo com revestimento em madeira e escada de acesso. Chame no WhatsApp para receber medidas e a ficha técnica completa.",
    image: "/images/ofuro-star-duplo.png",
    hasRealPhoto: true,
    color: "#9A6A2F",
    colorSoft: "#EBCB97",
    colorDeep: "#3A240C",
  },
];
