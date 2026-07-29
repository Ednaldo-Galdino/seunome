import React, { useState } from 'react';
import {
  Wrench,
  Sparkles,
  ShieldCheck,
  ShoppingBag,
  FileText,
  Building2,
  CheckCircle2,
  ArrowRight,
  PhoneCall
} from 'lucide-react';
import { SERVICES_LIST } from '../data/servicesData';
import { ServiceCategory, ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('todos');

  const filteredServices = SERVICES_LIST.filter(
    (s) => activeCategory === 'todos' || s.category === activeCategory
  );

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6 text-cyan-600" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-cyan-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-cyan-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-6 h-6 text-cyan-600" />;
      case 'FileText': return <FileText className="w-6 h-6 text-cyan-600" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-cyan-600" />;
      default: return <Wrench className="w-6 h-6 text-cyan-600" />;
    }
  };

  return (
    <section id="instalacao" className="py-16 md:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-sky-100 border border-sky-300 px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Nossos Serviços Especializados
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
            Soluções Completas em Ar Condicionado
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Da instalação padronizada de equipamentos Inverter à higienização técnica e manutenção corretiva com ferramentas de alta precisão.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setActiveCategory('todos')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'todos'
                ? 'bg-metallic-navy text-white shadow-md border border-sky-400/40'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            Todos os Serviços
          </button>
          <button
            onClick={() => setActiveCategory('instalacao')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'instalacao'
                ? 'bg-metallic-navy text-white shadow-md border border-sky-400/40'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            Instalação de Split
          </button>
          <button
            onClick={() => setActiveCategory('limpeza')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'limpeza'
                ? 'bg-metallic-navy text-white shadow-md border border-sky-400/40'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            Limpeza & Higienização
          </button>
          <button
            onClick={() => setActiveCategory('manutencao')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeCategory === 'manutencao'
                ? 'bg-metallic-navy text-white shadow-md border border-sky-400/40'
                : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
            }`}
          >
            Manutenção Corretiva & Gás
          </button>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service: ServiceItem) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl hover:border-sky-400/60 transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div>
                {/* Header card banner */}
                <div className="p-6 border-b border-slate-100 bg-gradient-to-r from-slate-50 via-sky-50/30 to-white flex items-start justify-between gap-4">
                  <div className="p-3 bg-sky-50 border border-sky-200 rounded-2xl group-hover:bg-metallic-navy group-hover:text-sky-300 transition-colors duration-300">
                    {getServiceIcon(service.iconName)}
                  </div>
                  {service.popular && (
                    <span className="bg-amber-100 text-amber-900 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full border border-amber-200 shadow-sm">
                      Mais Solicitado
                    </span>
                  )}
                </div>

                {/* Card Title & Description */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {service.fullDescription}
                  </p>

                  {/* Key Benefits Checklist */}
                  <div className="pt-2 space-y-2">
                    {service.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer & Price */}
              <div className="p-6 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase text-slate-400 font-semibold block">A partir de</span>
                  <span className="text-xl font-black text-slate-900">
                    R$ {service.priceStartingAt}
                  </span>
                </div>

                <button
                  onClick={() => onSelectService(service.id)}
                  className="bg-metallic-navy hover:bg-sky-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow transition-all flex items-center gap-1.5 border border-sky-400/30"
                >
                  <span>Orçamento</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Extra Banner for Quick Support */}
        <div className="mt-16 bg-metallic-navy text-white rounded-2xl p-8 sm:p-10 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border-2 border-metallic-glow">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black font-sans text-metallic-shine">Precisa de Socorro Técnico Urgente no seu Ar?</h3>
            <p className="text-slate-200 text-sm max-w-xl">
              Equipe de plantão em Bangu e região para vazamento de água, barulhos estranhos ou ar condicionado que parou de gelar no pico de calor.
            </p>
          </div>

          <button
            onClick={() => onSelectService('manutencao-corretiva')}
            className="bg-metallic-btn text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-all flex items-center gap-2 whitespace-nowrap border border-sky-300/40"
          >
            <PhoneCall className="w-5 h-5 text-sky-200" />
            <span>Atendimento Prioritário</span>
          </button>
        </div>

      </div>
    </section>
  );
};
