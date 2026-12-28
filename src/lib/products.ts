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
  return product.jets ? [jetsLabel(product), ...items] : items;
}

export function jetsLabel(product: Product) {
  return product.jetsText ?? `${product.jets} ${product.jetType ?? "jatos"}`;
}

// Nome curto usado no card, no botão e no evento da Meta (ex.: "Copacabana")
export function capacityLabel(capacity: number) {
  return capacity === 1 ? "1 pessoa" : `${capacity} pessoas`;
}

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
  // Tipo de jato quando não é o comum, ex.: "micro jatos"
  jetType?: string;
  // Texto livre quando há jatos de tipos diferentes
  jetsText?: string;
  // Itens inclusos; sem este campo, vale INCLUDED_ITEMS (padrão dos spas)
  included?: string[];
  // Configuração completa (lista da WT Fibras) e brindes, mostrados na ficha
  equipment?: string[];
  gifts?: string[];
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
    equipment: [
      "10 jatos de hidromassagem",
      "Sistema de aquecimento",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "4 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Instalação inclusa",
    ],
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
    equipment: [
      "8 jatos de hidromassagem",
      "Sistema de aquecimento",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "4 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Instalação inclusa",
    ],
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
    equipment: [
      "10 jatos de hidromassagem",
      "Sistema de aquecimento",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "4 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Instalação inclusa",
    ],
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
  // Spa Crystal entrou no lugar do Itaparica em 2026-12-22
  {
    slug: "crystal",
    name: "Spa Crystal",
    category: "spa",
    capacity: 6,
    liters: 900,
    dimensions: "1,90 x 1,90 x 0,90m",
    jets: 12,
    jetsText: "4 jatos + 8 micro jatos",
    included: ["Aquecedor digital", "Cromoterapia", "Instalação"],
    equipment: [
      "4 jatos de hidromassagem",
      "8 micro jatos",
      "Sistema de aquecimento digital premium",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "Motor de alta performance",
      "4 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Infraestrutura integrada (pré-instalação dos maquinários)",
      "Instalação inclusa",
    ],
    gifts: ["6 travesseiros anatômicos"],
    price: 10699,
    cashPrice: 9899,
    installments: 10,
    tagline: "Água cristalina, todo dia",
    description:
      "Spa para até 6 pessoas, com 900 litros, 4 jatos e 8 micro jatos. Acompanha 6 travesseiros anatômicos.",
    image: "/images/spa-crystal.png",
    hasRealPhoto: true,
    video: "/videos/spa-crystal.mp4",
    videoPoster: "/images/spa-crystal-poster.jpg",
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
    capacity: 2,
    liters: 300,
    dimensions: "1,80 x 1,20 x 0,45m",
    jets: 6,
    // instalação não inclusa na banheira (confirmado pelo cliente)
    included: ["Aquecedor", "Cromoterapia"],
    equipment: [
      "6 jatos de hidromassagem",
      "Sistema de aquecimento",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "Motor de alta performance",
      "2 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
    ],
    gifts: ["2 travesseiros anatômicos"],
    price: 4999,
    cashPrice: 4690,
    installments: 10,
    tagline: "Hidromassagem para dois",
    description:
      "Banheira de hidromassagem dupla, com dois encostos lado a lado e 300 litros de capacidade. Acompanha travesseiros anatômicos e alças de apoio.",
    image: "/images/banheira-grecia-dupla.png",
    hasRealPhoto: true,
    video: "/videos/banheira-grecia-dupla.mp4",
    videoPoster: "/images/banheira-grecia-dupla-poster.jpg",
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
    capacity: 1,
    liters: 360,
    // três comprimentos disponíveis, mesma largura e altura
    dimensions: "1,60, 1,80 ou 1,90 x 1,08 x 0,55m",
    jets: 6,
    equipment: [
      "6 jatos de hidromassagem",
      "Sistema de aquecimento",
      "Iluminação sensorial terapêutica em LED (cromoterapia)",
      "Motor de alta performance",
      "2 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Instalação inclusa",
    ],
    gifts: ["2 travesseiros anatômicos"],
    price: 6999.9,
    cashPrice: 6697,
    installments: 10,
    tagline: "Imersão individual",
    description:
      "Ofurô individual em formato oval, disponível em três comprimentos: 1,60, 1,80 ou 1,90m. Acompanha travesseiros anatômicos e alças de apoio.",
    image: "/images/ofuro-florida.png",
    hasRealPhoto: true,
    video: "/videos/ofuro-florida.mp4",
    videoPoster: "/images/ofuro-florida-poster.jpg",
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
    capacity: 2,
    liters: 350,
    dimensions: "1,50 x 0,80 x 0,80m",
    jets: 10,
    jetType: "micro jatos",
    included: ["Aquecedor digital", "Cromoterapia", "Instalação"],
    equipment: [
      "10 micro jatos",
      "Sistema de aquecimento digital premium",
      "Iluminação sensorial terapêutica em LED (2 pontos)",
      "Motor de alta performance",
      "2 arejadores para amplificação dos jatos",
      "Válvula integrada de abastecimento e nível",
      "Válvula de escoamento por gravidade",
      "Ponto de sucção de fluxo contínuo",
      "2 alças de apoio ergonômicas",
      "Deck de madeira ao redor com escadinha",
      "Instalação inclusa",
    ],
    gifts: ["2 travesseiros anatômicos"],
    price: 8100,
    cashPrice: 7399,
    installments: 10,
    tagline: "O charme da madeira",
    description:
      "Ofurô para duas pessoas com deck de madeira ao redor e escadinha de acesso. São 350 litros e 10 micro jatos.",
    image: "/images/ofuro-star-duplo.png",
    hasRealPhoto: true,
    video: "/videos/ofuro-star-duplo.mp4",
    videoPoster: "/images/ofuro-star-duplo-poster.jpg",
    color: "#9A6A2F",
    colorSoft: "#EBCB97",
    colorDeep: "#3A240C",
  },
];
