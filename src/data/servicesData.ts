import { ServiceItem, Testimonial, Brand, GalleryProject } from '../types';

export const COMPANY_INFO = {
  name: 'Seu Nome Refrigeração',
  fullName: 'Seu Nome Refrigeração & Climatização Ltda.',
  phone1: '(21) 98360-6203',
  phone2: '(21) 2580-0807',
  whatsapp: '5521983606203',
  whatsappFormatted: '+55 21 98360-6203',
  email: 'contato@galdinorefrigeracao.com.br',
  address: 'Bangu',
  city: 'Rio de Janeiro - RJ',
  zipCode: '21810-000',
  workingHours: 'Segunda a Sexta: 08:00 às 18:00 | Sábado: 08:00 às 13:00',
  cnpj: '38.492.102/0001-85',
  yearsInBusiness: 'Mais de 12 anos de excelência',
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'instalacao-split',
    title: 'Instalação de Split Hi-Wall & Inverter',
    category: 'instalacao',
    shortDescription: 'Instalação técnica padronizada com tubulação de cobre, teste de vácuo rigoroso e garantia total.',
    fullDescription: 'Instalação profissional seguindo rigorosamente os manuais dos fabricantes (LG, Daikin, Fujitsu, Midea, Samsung). Utilizamos tubulação 100% de cobre, isolamento térmico blindado, furação com copo diamantado sem danificar a estrutura e aplicação de vácuo com bomba especializada para evitar umidade no compressor.',
    benefits: [
      'Garantia oficial do fabricante preservada',
      'Tubulação 100% cobre e fiação antichama',
      'Processo com bomba de vácuo para máxima durabilidade',
      'Suportes de fixação em alumínio / borracha antivibração',
      'Testes finais de superaquecimento e vazão elétrica'
    ],
    priceStartingAt: 350,
    iconName: 'Wrench',
    popular: true,
  },
  {
    id: 'limpeza-higienizacao',
    title: 'Limpeza & Higienização Bacteriológica',
    category: 'limpeza',
    shortDescription: 'Limpeza profunda com bolsa coletora e produto biodegradável bactericida aprovado pela ANVISA.',
    fullDescription: 'Higienização completa sem sujeira no seu ambiente! Utilizamos bolsa coletora impermeável e lavadora pressurizada para remover ácaros, fungos, mofo e poeira acumulada na serpentina e turbina evaporadora. Aplicação de bactericida sanitizante para purificar o ar.',
    benefits: [
      'Redução imediata no consumo de energia elétrica em até 30%',
      'Eliminação de maus odores, ácaros, bactérias e fungos',
      'Serviço limpo e rápido com bolsa coletora sem sujar paredes',
      'Melhoria comprovada na qualidade do ar respirado',
      'Aumento do fluxo de vento e capacidade de refrigeração'
    ],
    priceStartingAt: 160,
    iconName: 'Sparkles',
    popular: true,
  },
  {
    id: 'manutencao-corretiva',
    title: 'Manutenção Corretiva & Carga de Gás',
    category: 'manutencao',
    shortDescription: 'Diagnóstico preciso de falhas, vazamentos, substituição de peças e recarga de fluido refrigerante.',
    fullDescription: 'O seu ar condicionado parou de gelar, está pingando água ou piscando luz de erro? Nossa equipe realiza diagnósticos eletrônicos avançados em aparelhos Inverter e Convencionais, localização de vazamentos com nitrogênio e carga de gás R410A / R32 por balança de precisão.',
    benefits: [
      'Diagnóstico eletrônico para modelos Inverter',
      'Carga de gás pesada por balança digital de precisão',
      'Troca de capacitores, placas, sensores e turbinas',
      'Eliminação de vazamentos com solda Prata/Foscoper',
      'Substituição de válvulas e óleo de compressor'
    ],
    priceStartingAt: 180,
    iconName: 'ShieldCheck',
    popular: false,
  },
  {
    id: 'infraestrutura-split',
    title: 'Infraestrutura & Pré-Instalação de Split',
    category: 'instalacao',
    shortDescription: 'Passagem de tubulação de cobre e elétrica embutida para obras e reformas residenciais e comerciais.',
    fullDescription: 'Preparação técnica completa de infraestrutura para ar condicionado antes do fechamento de paredes, gesso ou pintura. Realizamos passagem de tubulação 100% de cobre, isolamento térmico blindado, cabo de comando, dreno e teste de estanqueidade pressurizado com nitrogênio.',
    benefits: [
      'Tubulação 100% em cobre com isolamento de alta densidade',
      'Infraestrutura embutida sem fios ou tubos aparentes',
      'Pressurização com nitrogênio para garantia de zero vazamento',
      'Adequação total para futuras instalações de aparelhos Split e Inverter'
    ],
    priceStartingAt: 250,
    iconName: 'Building2',
    popular: false,
  },
  {
    id: 'pmoc-empresarial',
    title: 'Contrato de Manutenção PMOC (Lei 13.589/18)',
    category: 'pmoc',
    shortDescription: 'Plano de Manutenção, Operação e Controle para empresas, clínicas, escritórios e órgãos públicos.',
    fullDescription: 'Atendimento corporativo completo para adequação às normas da ANVISA e Lei Federal 13.589/2018. Elaboração de Laudo Técnico com Responsável Técnico (CREA), rotinas periódicas de manutenção preventiva e histórico mensal de atendimentos.',
    benefits: [
      'Conformidade técnica total com exigências de fiscalização',
      'Emissão de ART/CREA e laudo de qualidade do ar',
      'Atendimento prioritário para eventuais chamados emergenciais',
      'Redução de custos operacionais e paradas não programadas',
      'Relatórios mensais detalhados de cada equipamento'
    ],
    priceStartingAt: 450,
    iconName: 'FileText',
    popular: false,
  },
  {
    id: 'instalacao-comercial',
    title: 'Instalação Cassete, Piso Teto & VRF',
    category: 'instalacao',
    shortDescription: 'Projetos de climatização comercial e residencial de alto padrão para grandes ambientes.',
    fullDescription: 'Especializados em sistemas comerciais de médio e grande porte. Instalação de aparelhos Cassete 4 vias, Piso Teto, Duto e VRF/VRV com projeto hidráulico de dreno, comando elétrico e linhas frigorígenas extensas.',
    benefits: [
      'Equipe altamente treinada e com NR-35 (Trabalho em Altura)',
      'Execução rápida para não interromper atividades da sua empresa',
      'Passagem de linhas frigorígenas com tubos de cobre pesados',
      'Drenagem por gravidade ou com bombas de dreno silenciosas'
    ],
    priceStartingAt: 800,
    iconName: 'Building2',
    popular: false,
  }
];

export const BRANDS_LIST: Brand[] = [
  { name: 'LG', logoText: 'LG Dual Inverter', description: 'Até 70% de economia de energia e refrigeração super rápida.', badge: 'Mais Recomendado' },
  { name: 'Daikin', logoText: 'Daikin Inverter', description: 'Tecnologia japonesa de altíssima eficiência e durabilidade imbatível.', badge: 'Premium' },
  { name: 'Fujitsu', logoText: 'Fujitsu General', description: 'Referência mundial em silêncio e filtragem de ar superior.' },
  { name: 'Samsung', logoText: 'Samsung WindFree', description: 'Refrigeração suave sem fluxo de ar direto incômodo.' },
  { name: 'Midea', logoText: 'Springer Midea', description: 'Excelente custo-benefício, robustez e conectividade Wi-Fi.' },
  { name: 'Gree', logoText: 'Gree Electric', description: 'Maior fabricante do mundo de compressores e climatizadores.' },
  { name: 'Carrier', logoText: 'Carrier', description: 'A criadora do ar condicionado moderno com alta potência.' },
  { name: 'Elgin', logoText: 'Elgin Eco', description: 'Tradição brasileira com fluidos ecológicos e grande durabilidade.' },
];

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: 't1',
    name: 'Carlos Eduardo Santos',
    location: 'Tijuca - Rio de Janeiro',
    rating: 5,
    comment: 'Contratei a Galdino Refrigeração para instalar dois splits Inverter na minha residência. Fiquei muito impressionado com o capricho: usaram bomba de vácuo, não deixaram poeira e deram todas as orientações. Nota 10!',
    date: 'Há 2 semanas',
    serviceRendered: 'Instalação de Split LG Dual Inverter'
  },
  {
    id: 't2',
    name: 'Dra. Patricia Lima',
    location: 'São Cristóvão - Rio de Janeiro',
    rating: 5,
    comment: 'Fazem a higienização periódica dos aparelhos da nossa clínica odontológica com contrato PMOC. Pontuais, educados e o serviço com bolsa coletora não suja nada. O ar condicionado volta a gelar como novo.',
    date: 'Há 1 mês',
    serviceRendered: 'Higienização Química e Contrato PMOC'
  },
  {
    id: 't3',
    name: 'Marcelo Ribeiro',
    location: 'Barra da Tijuca - RJ',
    rating: 5,
    comment: 'Meu Split parou de gelar no pico do verão carioca. Chamei a Galdino e em poucas horas o técnico estava aqui. Identificou um pequeno vazamento no flange, fez a solda e a carga de gás por balança. Resolveu perfeitamente!',
    date: 'Há 3 semanas',
    serviceRendered: 'Manutenção Corretiva + Carga de Gás R410A'
  },
  {
    id: 't4',
    name: 'Juliana e Renato',
    location: 'Botafogo - RJ',
    rating: 5,
    comment: 'Contratamos a instalação do nosso Split Daikin. O preço cobrado foi justo, entregaram no prazo combinado e o acabamento com a canaleta externa ficou super discreto. Recomendo de olhos fechados!',
    date: 'Há 1 mês',
    serviceRendered: 'Instalação de Split Daikin'
  }
];

export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    id: 'g1',
    title: 'Higienização de Evaporadora com Bolsa Coletora',
    location: 'Copacabana - RJ',
    category: 'Limpeza & Saúde',
    beforeImg: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80',
    description: 'Remoção de mofo denso e ácaros acumulados na turbina sem derramar uma única gota no chão ou na pintura.'
  },
  {
    id: 'g2',
    title: 'Instalação de Split com Acabamento Embutido',
    location: 'Tijuca - RJ',
    category: 'Instalação Padronizada',
    beforeImg: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80',
    description: 'Passagem de linha frigorígena de cobre e elétrica embutida na alvenaria com vácuo absoluto.'
  },
  {
    id: 'g3',
    title: 'Infraestrutura e Suportes para Condensadoras',
    location: 'Recreio dos Bandeirantes - RJ',
    category: 'Instalação Externa',
    beforeImg: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80',
    afterImg: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    description: 'Suportes de alumínio naval resistentes à maresia com coxins de borracha para redução de ruído.'
  }
];

export const FAQS = [
  {
    question: 'Por que é obrigatório fazer o vácuo durante a instalação do Split?',
    answer: 'O vácuo com bomba especializada retira toda a umidade e o ar de dentro da tubulação antes de liberar o gás refrigerante. Se o vácuo não for feito, a umidade reage com o óleo do compressor, criando ácidos que queimam o motor Inverter e reduzem a vida útil em até 80%.'
  },
  {
    question: 'De quanto em quanto tempo devo fazer a limpeza do meu ar condicionado?',
    answer: 'Para residências, a higienização técnica profunda com produto bactericida é recomendada de 6 em 6 meses. Em ambientes com pets ou alérgicos, a cada 4 meses. Para empresas e comércios, a higienização e manutenção preventiva deve ser mensal conforme o PMOC da ANVISA.'
  },
  {
    question: 'Como sei quantos BTUs preciso para o meu ambiente?',
    answer: 'A regra básica considera 600 BTUs por metro quadrado para ambientes sem incidência direta de sol da tarde, mais 600 BTUs por pessoa extra e por aparelho eletroeletrônico. Caso pegue sol forte à tarde, utiliza-se 800 BTUs/m². Nossa equipe técnica também orienta no dimensionamento ideal durante a visita!'
  },
  {
    question: 'O que está incluído na Instalação Padrão da Galdino Refrigeração?',
    answer: 'Nossa instalação padrão inclui: até 3 metros de tubulação 100% de cobre flexível, isolamento térmico individualizado blindado, cabo PP de interligação elétrica, dreno de água até 3m, par de suportes de fixação da unidade externa com coxins antivibração, perfuração de parede, processo de vácuo, teste de estanqueidade e testes finais de temperatura.'
  },
  {
    question: 'Vocês aceitam cartão e emitem Nota Fiscal?',
    answer: 'Sim! Emitimos Nota Fiscal para pessoas físicas e jurídicas (CNPJ). Aceitamos pagamentos via PIX (com desconto especial), dinheiro e cartões de crédito em até 12x.'
  }
];

export const COVERAGE_AREAS = [
  'Bangu e Zona Oeste (Realengo, Padre Miguel, Campo Grande, Sulacap, Bangu, etc.)',
  'Barra da Tijuca, Recreio dos Bandeirantes e Jacarepaguá',
  'Zona Norte (Tijuca, Vila Isabel, Grajaú, Méier, São Cristóvão, etc.)',
  'Zona Sul (Copacabana, Ipanema, Botafogo, Flamengo, Leblon, etc.)',
  'Centro do Rio de Janeiro e Região Metropolitana'
];
