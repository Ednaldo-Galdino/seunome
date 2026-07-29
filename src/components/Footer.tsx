import React from 'react';
import { Snowflake, Phone, Mail, MapPin, ChevronRight, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';

interface FooterProps {
  onOpenQuoteModal: () => void;
  setActiveSection: (id: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenQuoteModal, setActiveSection }) => {
  const scrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-metallic-navy text-slate-200 text-xs sm:text-sm border-t border-sky-400/30">
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 rounded-xl text-white shadow-md border border-sky-300/40">
                <Snowflake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black text-white font-sans">
                  Galdino<span className="text-sky-400">Rio</span>
                </span>
                <span className="block text-[10px] uppercase text-sky-200 tracking-wider font-semibold">
                  Refrigeração Ltda.
                </span>
              </div>
            </div>

            <p className="text-slate-300 text-xs leading-relaxed">
              Especialistas em instalação padronizada, higienização bactericida e manutenção corretiva de ar condicionado Split em Bangu e todo o Rio de Janeiro.
            </p>

            <div className="pt-1 text-slate-300 text-[11px] space-y-1">
              <p>CNPJ: {COMPANY_INFO.cnpj}</p>
              <p className="text-sky-300 font-semibold">{COMPANY_INFO.yearsInBusiness}</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide border-b border-sky-400/30 pb-2">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollTo('home')} className="hover:text-sky-300 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-sky-400" />
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('instalacao')} className="hover:text-sky-300 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-sky-400" />
                  <span>Instalação Padronizada</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('equipamentos')} className="hover:text-sky-300 transition-colors flex items-center gap-1 text-sky-300 font-semibold">
                  <ChevronRight className="w-3 h-3 text-sky-400" />
                  <span>Venda de Equipamentos</span>
                </button>
              </li>
              <li>
                <button onClick={() => scrollTo('limpeza')} className="hover:text-sky-300 transition-colors flex items-center gap-1">
                  <ChevronRight className="w-3 h-3 text-sky-400" />
                  <span>Limpeza e Higienização</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide border-b border-sky-400/30 pb-2">
              Atendimento
            </h4>
            <div className="space-y-2.5 text-xs text-slate-200">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.phone1}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.phone2}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span className="truncate">{COMPANY_INFO.email}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}, {COMPANY_INFO.city}</span>
              </p>
            </div>
          </div>

          {/* Guarantee & CTA */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wide border-b border-sky-400/30 pb-2">
              Garantia & Qualidade
            </h4>
            <div className="bg-metallic-blue-card p-4 rounded-xl border border-sky-400/30 space-y-2">
              <div className="flex items-center gap-2 text-sky-300 font-bold text-xs">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Serviço com Garantia Escrita</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-snug">
                Nossas instalações possuem garantia total contra vazamentos de gás e defeitos de mão de obra.
              </p>
            </div>

            <button
              onClick={onOpenQuoteModal}
              className="w-full bg-metallic-btn text-white font-extrabold py-3 rounded-xl transition-all text-xs uppercase tracking-wider border border-sky-300/40 shadow-lg hover:brightness-110"
            >
              Peça Seu Orçamento Grátis
            </button>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#051120] py-4 px-4 text-center text-slate-400 text-[11px] border-t border-sky-400/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} Galdino Refrigeração Ltda. Todos os direitos reservados.</p>
          <p>Instalação e Manutenção de Ar Condicionado Split em Bangu, Rio de Janeiro - RJ</p>
        </div>
      </div>

    </footer>
  );
};
