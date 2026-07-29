import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Snowflake,
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  Sparkles,
  ShieldCheck,
  FileText,
  ShoppingBag
} from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';

interface HeaderProps {
  onOpenQuoteModal: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenQuoteModal,
  activeSection,
  setActiveSection
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [limpezaDropdownOpen, setLimpezaDropdownOpen] = useState(false);
  const [saibaMaisDropdownOpen, setSaibaMaisDropdownOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    setLimpezaDropdownOpen(false);
    setSaibaMaisDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-40">
      {/* Upper header section with Logo badge & company contact info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
        {/* Left: Logo inside slanted dark polygon container matching reference image */}
        <div className="flex items-center">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="group relative bg-metallic-navy text-white py-2.5 px-6 sm:px-8 rounded-r-3xl md:rounded-r-[2.5rem] flex items-center gap-3 shadow-lg border-l-4 border-sky-400 border-y border-r border-sky-400/30 -ml-4 sm:-ml-8 transition-all duration-300 hover:brightness-110"
          >
            <div className="relative flex items-center justify-center bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 p-2 rounded-xl text-white shadow-md border border-sky-300/40">
              <Snowflake className="w-6 h-6 sm:w-7 sm:h-7 animate-spin-slow" />
              <Sparkles className="w-3 h-3 text-sky-200 absolute -top-1 -right-1" />
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white font-sans">
                  Seu
                </span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-sky-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.3)]">
                  Nome
                </span>
              </div>
              <span className="text-[10px] sm:text-xs tracking-wider uppercase text-sky-200/90 font-semibold block -mt-1">
                Refrigeração Ltda.
              </span>
            </div>
          </a>
        </div>

        {/* Right: Contact & Address Info (hidden on mobile, visible on md+) */}
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-700">
          {/* Address */}
          <div className="flex items-center gap-3 group">
            <div className="p-2.5 rounded-full bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100 transition-colors">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <p className="font-semibold text-slate-900">{COMPANY_INFO.address}</p>
              <p className="text-xs text-slate-500">{COMPANY_INFO.city}</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 group">
            <div className="p-2.5 rounded-full bg-cyan-50 text-cyan-600 group-hover:bg-cyan-100 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <p className="text-xs text-slate-500 font-medium">Fale conosco</p>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="font-semibold text-cyan-700 hover:underline text-xs sm:text-sm"
              >
                {COMPANY_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Mobile menu toggle button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-slate-700 hover:text-cyan-600 focus:outline-none"
          aria-label="Alternar Menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Main Navigation Bar matching metallic blue */}
      <nav className="bg-metallic-navy text-white shadow-inner border-t border-sky-400/20 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-1 text-sm font-medium">
            {/* Home */}
            <button
              onClick={() => scrollToSection('home')}
              className={`py-3.5 px-4 transition-colors relative ${
                activeSection === 'home'
                  ? 'text-sky-300 font-semibold bg-white/10'
                  : 'hover:text-sky-200 hover:bg-white/5'
              }`}
            >
              Home
            </button>

            {/* Instalação de Split */}
            <button
              onClick={() => scrollToSection('instalacao')}
              className={`py-3.5 px-4 transition-colors ${
                activeSection === 'instalacao'
                  ? 'text-sky-300 font-semibold bg-white/10'
                  : 'hover:text-sky-200 hover:bg-white/5'
              }`}
            >
              Instalação de Split
            </button>

            {/* Venda de Equipamentos */}
            <button
              onClick={() => scrollToSection('equipamentos')}
              className={`py-3.5 px-4 transition-colors relative flex items-center gap-1.5 ${
                activeSection === 'equipamentos'
                  ? 'text-sky-300 font-semibold bg-white/10'
                  : 'hover:text-sky-200 hover:bg-white/5'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              <span>Venda de Equipamentos</span>
              <span className="bg-sky-500 text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider ml-1 animate-pulse">
                Loja
              </span>
            </button>

            {/* Limpeza / Manutenção Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setLimpezaDropdownOpen(!limpezaDropdownOpen)}
                onMouseEnter={() => setLimpezaDropdownOpen(true)}
                className={`py-3.5 px-4 flex items-center gap-1.5 transition-colors ${
                  activeSection === 'limpeza' || activeSection === 'manutencao'
                    ? 'text-sky-300 font-semibold bg-white/10'
                    : 'hover:text-sky-200 hover:bg-white/5'
                }`}
              >
                <span>Limpeza / Manutenção</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              {/* Dropdown Menu */}
              <div
                onMouseLeave={() => setLimpezaDropdownOpen(false)}
                className={`absolute left-0 top-full w-64 bg-metallic-blue-card shadow-2xl border border-sky-400/40 rounded-b-xl py-2 z-50 transition-all duration-200 ${
                  limpezaDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
              >
                <button
                  onClick={() => scrollToSection('limpeza')}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>Higienização Bacteriológica</span>
                </button>
                <button
                  onClick={() => scrollToSection('manutencao')}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200 flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4 text-sky-400" />
                  <span>Manutenção Preventiva & Corretiva</span>
                </button>
                <button
                  onClick={() => scrollToSection('manutencao')}
                  className="w-full text-left px-4 py-2.5 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200 flex items-center gap-2"
                >
                  <Snowflake className="w-4 h-4 text-sky-400" />
                  <span>Carga de Gás (R410A / R32)</span>
                </button>
              </div>
            </div>

            {/* Saiba + Dropdown */}
            <div className="relative group">
              <button
                onClick={() => setSaibaMaisDropdownOpen(!saibaMaisDropdownOpen)}
                onMouseEnter={() => setSaibaMaisDropdownOpen(true)}
                className="py-3.5 px-4 flex items-center gap-1.5 hover:text-sky-200 hover:bg-white/5 transition-colors"
              >
                <span>Saiba +</span>
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              <div
                onMouseLeave={() => setSaibaMaisDropdownOpen(false)}
                className={`absolute left-0 top-full w-56 bg-metallic-blue-card shadow-2xl border border-sky-400/40 rounded-b-xl py-2 z-50 transition-all duration-200 ${
                  saibaMaisDropdownOpen
                    ? 'opacity-100 visible translate-y-0'
                    : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
              >
                <button
                  onClick={() => scrollToSection('sobre')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200"
                >
                  Sobre Nós
                </button>
                <button
                  onClick={() => scrollToSection('galeria')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200"
                >
                  Nossos Trabalhos (Fotos)
                </button>
                <button
                  onClick={() => scrollToSection('depoimentos')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200"
                >
                  Depoimentos de Clientes
                </button>
                <button
                  onClick={() => scrollToSection('marcas')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200"
                >
                  Marcas Atendidas
                </button>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="w-full text-left px-4 py-2 text-xs text-slate-200 hover:bg-sky-500/20 hover:text-sky-200"
                >
                  Dúvidas Frequentes (FAQ)
                </button>
              </div>
            </div>

            {/* A Galdino Refrigeração® */}
            <button
              onClick={() => scrollToSection('sobre')}
              className="py-3.5 px-4 hover:text-sky-200 hover:bg-white/5 transition-colors"
            >
              A Galdino Refrigeração®
            </button>
          </div>

          {/* Right Highlighted "Orçamento" CTA Button */}
          <button
            onClick={onOpenQuoteModal}
            className="bg-metallic-btn text-white px-6 py-3.5 font-bold tracking-wide transition-all shadow-md flex items-center gap-2 hover:brightness-110"
          >
            <PhoneCall className="w-4 h-4 text-sky-200" />
            <span>Orçamento</span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d233a] text-white border-t border-cyan-800/50 py-4 px-6 space-y-3 animate-fadeIn">
          <button
            onClick={() => scrollToSection('home')}
            className="block w-full text-left py-2 font-medium hover:text-cyan-300 border-b border-white/10"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('instalacao')}
            className="block w-full text-left py-2 font-medium hover:text-cyan-300 border-b border-white/10"
          >
            Instalação de Split
          </button>
          <button
            onClick={() => scrollToSection('equipamentos')}
            className="flex items-center justify-between w-full text-left py-2 font-bold text-sky-300 hover:text-white border-b border-white/10"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              <span>Venda de Equipamentos</span>
            </span>
            <span className="bg-sky-500 text-slate-950 text-[9px] font-black px-2 py-0.5 rounded uppercase">
              Loja
            </span>
          </button>
          <button
            onClick={() => scrollToSection('limpeza')}
            className="block w-full text-left py-2 font-medium hover:text-cyan-300 border-b border-white/10"
          >
            Limpeza / Higienização
          </button>
          <button
            onClick={() => scrollToSection('manutencao')}
            className="block w-full text-left py-2 font-medium hover:text-cyan-300 border-b border-white/10"
          >
            Manutenção Corretiva & Gás
          </button>
          <button
            onClick={() => scrollToSection('sobre')}
            className="block w-full text-left py-2 font-medium hover:text-cyan-300 border-b border-white/10"
          >
            A Galdino Refrigeração®
          </button>
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenQuoteModal();
            }}
            className="w-full mt-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 shadow-lg"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Peça seu Orçamento Grátis</span>
          </button>
        </div>
      )}
    </header>
  );
};
