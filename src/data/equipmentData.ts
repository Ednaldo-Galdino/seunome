import lgDualInverterImg from '../assets/images/lg_dual_inverter_1785282175209.jpg';
import mideaAirvolutionImg from '../assets/images/midea_airvolution_1785282189357.jpg';
import samsungWindfreeImg from '../assets/images/samsung_windfree_1785282200666.jpg';
import daikinEcoswingImg from '../assets/images/daikin_ecoswing_1785282209855.jpg';
import greeGtopImg from '../assets/images/gree_gtop_1785282218746.jpg';
import multiSplitLgImg from '../assets/images/multi_split_lg_1785282231013.jpg';
import casseteMideaImg from '../assets/images/cassete_midea_1785282243470.jpg';
import janelaSpringerMideaImg from '../assets/images/janela_springer_midea_1785282437124.jpg';
import janelaConsulImg from '../assets/images/janela_consul_acj_1785282449972.jpg';

export interface EquipmentItem {
  id: string;
  name: string;
  brand: string;
  category: 'split-inverter' | 'multi-split' | 'cassete' | 'piso-teto' | 'janela';
  btu: number;
  idealArea: string; // e.g. "Até 15 m²"
  voltage: string; // "220V"
  energyClass: string; // "Selo Procel A"
  gasType: string; // "Gás R32 Ecológico"
  coilType: string; // "Serpentina de Cobre"
  pricePix: number;
  priceInstallments: string; // "10x de R$ 249,00"
  originalPrice?: number;
  badge?: string; // "Mais Vendido", "Oferta Especial", "Super Econômico"
  imageUrl: string;
  description: string;
  keyFeatures: string[];
  inStock: boolean;
}

export const EQUIPMENT_CATALOG: EquipmentItem[] = [
  {
    id: 'lg-dual-inverter-9000',
    name: 'Ar Condicionado Split LG Dual Inverter Voice 9.000 BTU Frio',
    brand: 'LG',
    category: 'split-inverter',
    btu: 9000,
    idealArea: 'Até 12 a 15 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A+++',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre Gold Fin',
    pricePix: 2190.00,
    priceInstallments: '10x de R$ 239,90 sem juros',
    originalPrice: 2490.00,
    badge: 'Mais Vendido',
    imageUrl: lgDualInverterImg,
    description: 'Até 70% de economia de energia, refrigeração 40% mais rápida e controle por voz via ThinQ e Google Assistente. Extremamente silencioso.',
    keyFeatures: [
      'Economia de até 70% na conta de luz',
      'Wi-Fi Integrado com Comando de Voz',
      'Serpentina de Cobre com proteção Gold Fin',
      'Super Silencioso (a partir de 19dB)'
    ],
    inStock: true
  },
  {
    id: 'midea-airvolution-12000',
    name: 'Ar Condicionado Split Midea AirVolution Inverter 12.000 BTU Frio',
    brand: 'Midea',
    category: 'split-inverter',
    btu: 12000,
    idealArea: 'Até 16 a 20 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre PrimeGuard',
    pricePix: 2390.00,
    priceInstallments: '10x de R$ 259,90 sem juros',
    originalPrice: 2690.00,
    badge: 'Melhor Custo-Benefício',
    imageUrl: mideaAirvolutionImg,
    description: 'Alta eficiência energética, compressor de frequência Inverter e filtro ionizador contra bactérias e fungos.',
    keyFeatures: [
      'Tecnologia Inverter de alta eficiência',
      'Filtro Íon com Ação Bactericida',
      'Serpentina de Cobre anticorrosão',
      'Modo Eco e Função Siga-me'
    ],
    inStock: true
  },
  {
    id: 'samsung-windfree-12000',
    name: 'Ar Condicionado Split Samsung WindFree Inverter 12.000 BTU Frio',
    brand: 'Samsung',
    category: 'split-inverter',
    btu: 12000,
    idealArea: 'Até 16 a 20 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A+++',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre Durafin',
    pricePix: 2690.00,
    priceInstallments: '10x de R$ 289,90 sem juros',
    originalPrice: 2990.00,
    badge: 'Sem Vento Direto',
    imageUrl: samsungWindfreeImg,
    description: 'Refrigeração suave através de 23.000 microfuros que dispersam o ar suavemente, sem sensação de vento gelado incidindo diretamente no corpo.',
    keyFeatures: [
      'Tecnologia WindFree - Conforto sem vento direto',
      'Economia de até 77% de energia',
      'Conectividade SmartThings Wi-Fi',
      'Filtro Antibacteriano lavável'
    ],
    inStock: true
  },
  {
    id: 'daikin-eco-18000',
    name: 'Ar Condicionado Split Daikin EcoSwing Inverter 18.000 BTU Frio',
    brand: 'Daikin',
    category: 'split-inverter',
    btu: 18000,
    idealArea: 'Até 25 a 30 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A+++',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre com Aletas de Alumínio Náutico',
    pricePix: 3890.00,
    priceInstallments: '10x de R$ 419,00 sem juros',
    originalPrice: 4290.00,
    badge: 'Durabilidade Premium',
    imageUrl: daikinEcoswingImg,
    description: 'Compressor Neodymium com tecnologia japonesa número 1 do mundo em climatização. Durabilidade extrema e altíssima economia.',
    keyFeatures: [
      'Compressor Neodymium de tecnologia Japonesa',
      'Fluido Refrigerante R-32 de altíssimo desempenho',
      'Proteção anticorrosiva Gold Fin na condensadora',
      'Silêncio absoluto durante o funcionamento'
    ],
    inStock: true
  },
  {
    id: 'gree-g-top-24000',
    name: 'Ar Condicionado Split Gree G-Top Inverter 24.000 BTU Frio',
    brand: 'Gree',
    category: 'split-inverter',
    btu: 24000,
    idealArea: 'Até 35 a 40 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre com Camada de Proteção Blue Fin',
    pricePix: 4590.00,
    priceInstallments: '10x de R$ 489,00 sem juros',
    originalPrice: 4990.00,
    badge: 'Alta Potência',
    imageUrl: greeGtopImg,
    description: 'Ideal para salas amplas e ambientes comerciais. Desempenho robusto com serpentina reforçada para regiões litorâneas do Rio.',
    keyFeatures: [
      'Potência elevada para grandes ambientes',
      'Especialmente projetado contra maresia e umidade',
      'Display LED invisível e design moderno',
      'Função Turbo de resfriamento ultra rápido'
    ],
    inStock: true
  },
  {
    id: 'multi-split-lg-18000',
    name: 'Multi Split LG Inverter 18.000 BTU (1 Evaporadora 9k + 1 Evaporadora 9k)',
    brand: 'LG',
    category: 'multi-split',
    btu: 18000,
    idealArea: '2 Ambientes de até 15 m²',
    voltage: '220V',
    energyClass: 'Selo Procel A',
    gasType: 'Gás R410A / R32',
    coilType: 'Serpentina de Cobre',
    pricePix: 5990.00,
    priceInstallments: '10x de R$ 639,00 sem juros',
    originalPrice: 6490.00,
    badge: '1 Condensadora Externa',
    imageUrl: multiSplitLgImg,
    description: 'Climatize 2 quartos com apenas 1 unidade condensadora externa. Ideal para varandas técnicas com espaço reduzido no condomínio.',
    keyFeatures: [
      'Apenas 1 unidade externa para 2 ambientes',
      'Controle de temperatura independente por quarto',
      'Economia de espaço na fachada ou varanda',
      'Tecnologia LG Dual Inverter'
    ],
    inStock: true
  },
  {
    id: 'cassete-midea-36000',
    name: 'Ar Condicionado Cassete Midea Inverter 36.000 BTU Trifásico 220V',
    brand: 'Midea',
    category: 'cassete',
    btu: 36000,
    idealArea: 'Até 50 a 60 m²',
    voltage: '220V / 380V',
    energyClass: 'Selo Procel A',
    gasType: 'Gás R410A Ecológico',
    coilType: 'Serpentina de Cobre',
    pricePix: 8490.00,
    priceInstallments: '10x de R$ 899,00 sem juros',
    originalPrice: 8990.00,
    badge: 'Comercial & Rebaixado',
    imageUrl: casseteMideaImg,
    description: 'Instalação embutida no gesso com distribuição de ar em 360°. Perfeito para escritórios, clínicas e lojas comerciais no Rio.',
    keyFeatures: [
      'Insuflamento 360° sem pontos cegos',
      'Bomba de dreno integrada de fábrica',
      'Design discreto alinhado ao teto de gesso',
      'Painel de fácil limpeza e manutenção'
    ],
    inStock: true
  },
  {
    id: 'janela-springer-midea-inverter-10000',
    name: 'Ar Condicionado de Janela Springer Midea Inverter 10.000 BTU Frio',
    brand: 'Midea',
    category: 'janela',
    btu: 9000,
    idealArea: 'Até 12 a 15 m²',
    voltage: '220V ou 127V',
    energyClass: 'Selo Procel A+++',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre',
    pricePix: 1890.00,
    priceInstallments: '10x de R$ 199,00 sem juros',
    originalPrice: 2190.00,
    badge: 'Janela Inverter Ultra Econômico',
    imageUrl: janelaSpringerMideaImg,
    description: 'Primeiro ar de janela Inverter do mercado brasileiro. Economia de até 70% de energia e baixíssimo nível de ruído mantendo a praticidade da caixa de janela existente.',
    keyFeatures: [
      'Tecnologia Inverter no formato Janela (ACJ)',
      'Economia de até 70% de energia',
      'Compatível com caixas de madeira ou concreto existentes',
      'Controle remoto e display digital'
    ],
    inStock: true
  },
  {
    id: 'janela-consul-7500',
    name: 'Ar Condicionado de Janela Consul 7.500 BTU Frio Eletrônico',
    brand: 'Consul',
    category: 'janela',
    btu: 9000,
    idealArea: 'Até 10 a 12 m²',
    voltage: '127V / 220V',
    energyClass: 'Selo Procel A',
    gasType: 'Gás R32 Ecológico',
    coilType: 'Serpentina de Cobre',
    pricePix: 1540.00,
    priceInstallments: '10x de R$ 165,00 sem juros',
    originalPrice: 1790.00,
    badge: 'Compacto & Tradicional',
    imageUrl: janelaConsulImg,
    description: 'O clássico ar condicionado de janela Consul com painel de fácil limpeza e controle remoto total. Instalação rápida e perfeita para quartos pequenos.',
    keyFeatures: [
      'Painel limpa-fácil e filtro anti-poeira',
      'Controle remoto com função Sono Bom',
      'Tamanho compacto para vãos padrão',
      'Baixo custo de manutenção'
    ],
    inStock: true
  }
];
