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
  return [`${product.jets} jatos`, ...INCLUDED_ITEMS];
}

export function formatPrice(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 2,
  });
}

export function whatsappUrlFor(product: Product) {
  const text = encodeURIComponent(`Olá! Quero falar sobre o ${product.name}.`);
  return `${WHATSAPP_URL}&text=${text}`;
}

export type Product = {
  slug: string;
  name: string;
  capacity: number;
  liters: number;
  dimensions: string;
  line: string;
  jets: number;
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
  {
    slug: "itaparica",
    name: "Spa Itaparica",
    capacity: 8,
    liters: 1690,
    dimensions: "2,11 x 2,11 x 0,90m",
    line: "Linha Relax",
    jets: 10,
    // preços do criativo da pronta entrega (dez/2026)
    price: 10897,
    cashPrice: 10500,
    installments: 10,
    tagline: "A ilha particular",
    description:
      "Nosso topo de linha. Formato exclusivo pensado para cantos e áreas de destaque, com a profundidade e o acabamento da Linha Relax — para o grupo inteiro, sem pressa nenhuma.",
    image: "/images/spa-itaparica.png",
    hasRealPhoto: true,
    video: "/videos/spa-itaparica.mp4",
    videoPoster: "/images/spa-itaparica-poster.jpg",
    color: "#3B3178",
    colorSoft: "#B8AEEA",
    colorDeep: "#191540",
  },
];
