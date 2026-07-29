import React from 'react';
import { BRANDS_LIST } from '../data/servicesData';
import { ShieldCheck } from 'lucide-react';

export const BrandsSection: React.FC = () => {
  return (
    <section id="marcas" className="py-16 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-sky-100 border border-sky-300 px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Principais Marcas Do Mercado
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-sans">
            Técnicos Treinados para Todas as Marcas
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Instalação e manutenção corretiva respeitando os manuais técnicos e garantias de cada fabricante.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {BRANDS_LIST.map((brand, idx) => (
            <div
              key={idx}
              className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-sky-400 transition-all text-center flex flex-col items-center justify-center space-y-1.5 group"
            >
              <div className="w-10 h-10 rounded-full bg-sky-50 group-hover:bg-metallic-navy group-hover:text-sky-300 text-blue-900 font-black text-sm flex items-center justify-center border border-sky-200 transition-colors">
                {brand.name.substring(0, 2)}
              </div>
              <p className="font-extrabold text-slate-900 text-xs sm:text-sm group-hover:text-blue-800 transition-colors">{brand.name}</p>
              <p className="text-[10px] text-slate-500 truncate w-full">{brand.logoText}</p>
              {brand.badge && (
                <span className="bg-sky-100 text-blue-900 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-sky-200">
                  {brand.badge}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Note about credentials */}
        <div className="mt-8 text-center flex items-center justify-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Utilizamos peças originais e fluídos refrigerantes ecológicos homologados pelos fabricantes.</span>
        </div>

      </div>
    </section>
  );
};
