import React, { useState } from 'react';
import {
  ShoppingBag,
  Snowflake,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Calculator,
  PhoneCall,
  Sparkles,
  Filter,
  Truck,
  Info,
  X,
  ChevronRight,
  Tag
} from 'lucide-react';
import { EQUIPMENT_CATALOG, EquipmentItem } from '../data/equipmentData';
import { COMPANY_INFO } from '../data/servicesData';

interface EquipmentSectionProps {
  onOpenQuoteModal: (serviceId?: string) => void;
}

export const EquipmentSection: React.FC<EquipmentSectionProps> = ({ onOpenQuoteModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedBtu, setSelectedBtu] = useState<number | 'all'>('all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [includeInstallation, setIncludeInstallation] = useState<boolean>(true);

  // BTU Calculator Modal State
  const [showBtuCalcModal, setShowBtuCalcModal] = useState<boolean>(false);
  const [calcWidth, setCalcWidth] = useState<number>(4);
  const [calcLength, setCalcLength] = useState<number>(4);
  const [calcSunExposure, setCalcSunExposure] = useState<'morning' | 'afternoon'>('afternoon');
  const [calcPeopleCount, setCalcPeopleCount] = useState<number>(2);
  const [calcElectronicsCount, setCalcElectronicsCount] = useState<number>(1);

  // Calculate calculated BTUs
  const calculateBtu = () => {
    const area = calcWidth * calcLength;
    const baseFactor = calcSunExposure === 'afternoon' ? 800 : 600;
    let totalBtu = area * baseFactor;
    // Extra people (first 2 included, additional +600)
    if (calcPeopleCount > 2) {
      totalBtu += (calcPeopleCount - 2) * 600;
    }
    // Extra electronics (+600 each)
    totalBtu += calcElectronicsCount * 600;

    if (totalBtu <= 9000) return 9000;
    if (totalBtu <= 12000) return 12000;
    if (totalBtu <= 18000) return 18000;
    if (totalBtu <= 24000) return 24000;
    return 30000;
  };

  const calculatedBtuResult = calculateBtu();

  // Filter products
  const filteredProducts = EQUIPMENT_CATALOG.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (selectedBtu !== 'all' && item.btu !== selectedBtu) return false;
    if (selectedBrand !== 'all' && item.brand !== selectedBrand) return false;
    return true;
  });

  const handleWhatsAppBuy = (item: EquipmentItem) => {
    const installMsg = includeInstallation
      ? ` + COM INSTALAÇÃO TÉCNICA PADRONIZADA ${COMPANY_INFO.name.toUpperCase()}`
      : ' (apenas equipamento)';
    const text = encodeURIComponent(
      `Olá! Tenho interesse em comprar o equipamento: *${item.name}* (R$ ${item.pricePix.toLocaleString('pt-BR')}${installMsg}). Por favor, informe prazo de entrega para meu CEP.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${text}`, '_blank');
  };

  return (
    <section id="equipamentos" className="py-16 md:py-24 bg-slate-900 text-white relative border-y border-sky-500/20">
      {/* Background glow effects */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/40 text-xs font-bold uppercase tracking-wider mb-3 shadow-md backdrop-blur-md">
            <ShoppingBag className="w-4 h-4 text-sky-400" />
            <span>Venda de Equipamentos Novos & Selo Procel A</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-sans tracking-tight">
            Ar Condicionado Split com Entrega & Instalação Credenciada
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-2 leading-relaxed">
            Compre seu aparelho diretamente com a <strong className="text-sky-300">{COMPANY_INFO.name}</strong> e garanta <strong className="text-sky-300">1 ano de garantia unificada</strong> (equipamento + instalação padronizada sem perda da garantia do fabricante).
          </p>
        </div>

        {/* Combined Installation Offer Banner */}
        <div className="bg-metallic-blue-card rounded-2xl p-4 sm:p-6 border border-sky-400/40 shadow-2xl mb-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-sky-400 to-blue-600 rounded-xl text-white shadow-lg shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                <span>Vantagem Exclusiva: Combo Equipamento + Instalação</span>
                <span className="bg-sky-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full uppercase">
                  Garantia Unificada
                </span>
              </h4>
              <p className="text-xs text-slate-300 mt-1">
                Ao comprar o aparelho com nosso serviço de instalação, você não corre risco de o fabricante culpar o instalador ou vice-versa em caso de problema. Nós cobrimos tudo!
              </p>
            </div>
          </div>

          <button
            onClick={() => setShowBtuCalcModal(true)}
            className="w-full md:w-auto shrink-0 bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/50 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center justify-center gap-2 transition-all"
          >
            <Calculator className="w-4 h-4 text-sky-300" />
            <span>Não sabe a potência? Calculadora de BTU</span>
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-950/80 p-4 sm:p-5 rounded-2xl border border-sky-400/30 mb-8 space-y-4 shadow-xl">
          <div className="flex items-center justify-between border-b border-sky-400/20 pb-3">
            <span className="text-xs font-bold text-sky-300 uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-sky-400" />
              <span>Filtrar Equipamentos</span>
            </span>
            <span className="text-xs text-slate-400">
              Exibindo <strong className="text-white">{filteredProducts.length}</strong> modelos disponíveis
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* Category Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                Tipo de Aparelho
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full bg-slate-900 border border-sky-400/30 rounded-xl p-2.5 text-xs text-white focus:ring-2 focus:ring-sky-400 focus:outline-none"
              >
                <option value="all">Todos os Tipos</option>
                <option value="split-inverter">Split Hi-Wall Inverter</option>
                <option value="janela">Janela (ACJ Inverter e Tradicional)</option>
                <option value="multi-split">Multi-Split (2+ quartos)</option>
                <option value="cassete">Cassete (Embutir Teto)</option>
              </select>
            </div>

            {/* BTU Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                Capacidade (BTU)
              </label>
              <select
                value={selectedBtu.toString()}
                onChange={(e) => setSelectedBtu(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="w-full bg-slate-900 border border-sky-400/30 rounded-xl p-2.5 text-xs text-white focus:ring-2 focus:ring-sky-400 focus:outline-none"
              >
                <option value="all">Todas as Potências</option>
                <option value="9000">9.000 BTU (Até 15m²)</option>
                <option value="12000">12.000 BTU (Até 20m²)</option>
                <option value="18000">18.000 BTU (Até 30m²)</option>
                <option value="24000">24.000 BTU (Até 40m²)</option>
                <option value="36000">36.000 BTU (Acima de 50m²)</option>
              </select>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">
                Marca Preferida
              </label>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full bg-slate-900 border border-sky-400/30 rounded-xl p-2.5 text-xs text-white focus:ring-2 focus:ring-sky-400 focus:outline-none"
              >
                <option value="all">Todas as Marcas Credenciadas</option>
                <option value="LG">LG Dual Inverter</option>
                <option value="Midea">Midea Carrier / Springer</option>
                <option value="Consul">Consul</option>
                <option value="Samsung">Samsung WindFree</option>
                <option value="Daikin">Daikin Japanese Tech</option>
                <option value="Gree">Gree Heavy Duty</option>
              </select>
            </div>
          </div>
        </div>

        {/* Installation Bundle Switch */}
        <div className="flex items-center justify-between bg-slate-950/60 p-3.5 rounded-xl border border-sky-400/20 mb-8">
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-300 font-semibold">
              Incluir Orçamento de Instalação Padronizada nos pedidos?
            </span>
          </div>
          <button
            onClick={() => setIncludeInstallation(!includeInstallation)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border flex items-center gap-1.5 ${
              includeInstallation
                ? 'bg-sky-500 text-slate-950 border-sky-300 shadow-md'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{includeInstallation ? 'Sim (+ Instalação Com Garantia)' : 'Apenas Equipamento'}</span>
          </button>
        </div>

        {/* Equipment Catalog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((item) => (
            <div
              key={item.id}
              className="bg-metallic-blue-card rounded-2xl border border-sky-400/30 overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-metallic-glow transition-all duration-300"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    {item.badge && (
                      <span className="bg-sky-500 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-md uppercase tracking-wider shadow-md">
                        {item.badge}
                      </span>
                    )}
                    <span className="bg-slate-900/90 text-sky-300 border border-sky-400/40 text-[10px] font-bold px-2 py-0.5 rounded-md backdrop-blur-md">
                      {item.energyClass}
                    </span>
                  </div>

                  <div className="absolute bottom-3 right-3 bg-slate-900/90 text-slate-200 border border-slate-700 text-[11px] font-bold px-2.5 py-1 rounded-lg backdrop-blur-md">
                    {item.btu.toLocaleString('pt-BR')} BTU
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-sky-400 font-semibold">
                    <span>{item.brand}</span>
                    <span className="text-slate-400 font-normal">{item.idealArea}</span>
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-sky-300 transition-colors leading-snug">
                    {item.name}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>

                  {/* Feature Pills */}
                  <div className="space-y-1.5 pt-2 border-t border-sky-400/20">
                    {item.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="p-5 sm:p-6 pt-0 space-y-3">
                <div className="bg-slate-950/70 p-3.5 rounded-xl border border-sky-400/20 space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-sky-300">
                      R$ {item.pricePix.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase">
                      à vista no Pix
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    ou {item.priceInstallments}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleWhatsAppBuy(item)}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors shadow-md"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>

                  <button
                    onClick={() => onOpenQuoteModal()}
                    className="w-full bg-metallic-btn hover:brightness-110 text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-1 transition-all border border-sky-300/40 shadow-md"
                  >
                    <span>Simular Combo</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* BTU Calculator Modal */}
      {showBtuCalcModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-lg bg-slate-900 border border-sky-400/40 rounded-2xl p-6 shadow-2xl text-white space-y-5">
            <div className="flex items-center justify-between border-b border-sky-400/20 pb-3">
              <div className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold">Calculadora de BTU do Ambiente</h3>
              </div>
              <button
                onClick={() => setShowBtuCalcModal(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">Largura (metros)</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={calcWidth}
                    onChange={(e) => setCalcWidth(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">Comprimento (metros)</label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={calcLength}
                    onChange={(e) => setCalcLength(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-slate-300">Incidência de Sol</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalcSunExposure('morning')}
                    className={`py-2 px-3 rounded-xl font-bold transition-all border ${
                      calcSunExposure === 'morning'
                        ? 'bg-sky-500 text-slate-950 border-sky-300'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    Sol da Manhã (Suave)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcSunExposure('afternoon')}
                    className={`py-2 px-3 rounded-xl font-bold transition-all border ${
                      calcSunExposure === 'afternoon'
                        ? 'bg-sky-500 text-slate-950 border-sky-300'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    Sol da Tarde (Forte)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">Quantidade de Pessoas</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={calcPeopleCount}
                    onChange={(e) => setCalcPeopleCount(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1 text-slate-300">Eletrônicos (TV/PC)</label>
                  <input
                    type="number"
                    min="0"
                    max="10"
                    value={calcElectronicsCount}
                    onChange={(e) => setCalcElectronicsCount(Number(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-2.5 text-sm text-white"
                  />
                </div>
              </div>

              {/* Result Box */}
              <div className="bg-sky-500/20 border border-sky-400/40 rounded-xl p-4 text-center space-y-1">
                <p className="text-slate-300 font-semibold">Potência Recomendada:</p>
                <p className="text-2xl font-black text-sky-300">
                  {calculatedBtuResult.toLocaleString('pt-BR')} BTU
                </p>
                <p className="text-[11px] text-slate-400">
                  Ideal para área estimada de {calcWidth * calcLength} m²
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedBtu(calculatedBtuResult);
                setShowBtuCalcModal(false);
              }}
              className="w-full bg-metallic-btn text-white font-bold py-3 rounded-xl border border-sky-300/40 shadow-lg"
            >
              Aplicar Filtro para {calculatedBtuResult.toLocaleString('pt-BR')} BTU
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
