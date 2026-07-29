import React, { useState } from 'react';
import { ShieldCheck, Snowflake, PhoneCall, CheckCircle2, Clock, Sparkles, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';

interface HeroProps {
  onOpenQuoteModal: () => void;
}

const HeroContactForm: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          message,
          source: 'hero-contact-form'
        })
      });
    } catch (err) {
      console.error('Falha ao enviar mensagem para a planilha:', err);
    }
  };

  return (
    <div className="w-full max-w-md bg-white text-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-2xl relative z-10">
      <h3 className="text-xl font-extrabold text-slate-900 mb-1 font-sans">
        Envie uma Mensagem Direta
      </h3>
      <p className="text-xs text-slate-500 mb-5 leading-relaxed">
        Preencha o formulário abaixo para dúvidas, orçamentos ou solicitação de laudo técnico.
      </p>

      {formSent ? (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h4 className="text-lg font-bold">Mensagem Enviada!</h4>
          <p className="text-xs text-slate-600">
            Obrigado, {name}! Recebemos sua mensagem e entraremos em contato rapidamente.
          </p>
          <button
            onClick={() => setFormSent(false)}
            className="text-xs font-bold text-emerald-700 underline pt-2 block mx-auto"
          >
            Enviar outra mensagem
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
              SEU NOME COMPLETO *
            </label>
            <input
              type="text"
              required
              placeholder="Ex: Ana Maria"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
                TELEFONE / WHATSAPP *
              </label>
              <input
                type="tel"
                required
                placeholder="(21) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
                E-MAIL (OPCIONAL)
              </label>
              <input
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50/80 border border-slate-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-800 uppercase tracking-wider mb-1">
              COMO PODEMOS TE AJUDAR? *
            </label>
            <textarea
              rows={3}
              required
              placeholder="Descreva o que você precisa (instalação de split, higienização, vazamento de água, orçamento PMOC...)"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-slate-50/80 border border-slate-200 rounded-xl p-2.5 text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-metallic-btn text-white font-bold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm border border-sky-300/40 hover:brightness-110"
          >
            <Send className="w-4 h-4 text-sky-200" />
            <span>Enviar Solicitação</span>
          </button>
        </form>
      )}
    </div>
  );
};

export const Hero: React.FC<HeroProps> = ({ onOpenQuoteModal }) => {
  return (
    <section id="home" className="relative w-full min-h-[520px] lg:min-h-[600px] flex items-center bg-metallic-navy overflow-hidden">
      {/* Background Image of Technician Servicing Split Air Conditioner */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=85"
          alt="Técnico de ar condicionado limpando e instalando split"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transform hover:scale-100 transition-transform duration-1000"
        />
        {/* Gradient overlay to ensure text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#051120]/95 via-[#0c2440]/90 to-[#07172b]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 py-12 md:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left / Center Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Eyebrow badge matching metallic blue */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/50 text-sky-200 text-xs sm:text-sm font-extrabold tracking-widest uppercase shadow-md backdrop-blur-md">
              <Snowflake className="w-4 h-4 text-sky-400 animate-spin-slow" />
              <span>CHAME A GALDINO REFRIGERAÇÃO ®</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] font-sans">
              Instalação + Higienização + <br className="hidden sm:inline" />
              <span className="text-metallic-shine drop-shadow-[0_2px_10px_rgba(56,189,248,0.2)]">
                Manutenção de Ar Split
              </span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg max-w-2xl font-light leading-relaxed">
              Atendimento técnico especializado em Bangu, Zona Oeste e todo o Rio de Janeiro.
              Instalação padronizada com <strong className="text-white font-semibold">bomba de vácuo, tubulação 100% de cobre</strong> e peças com garantia de fábrica.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-100 pt-1">
              <div className="flex items-center gap-1.5 bg-blue-950/60 px-3.5 py-1.5 rounded-lg border border-sky-400/30 backdrop-blur-md shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                <span>Técnicos Credenciados</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-950/60 px-3.5 py-1.5 rounded-lg border border-sky-400/30 backdrop-blur-md shadow-sm">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                <span>Garantia do Fabricante</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-950/60 px-3.5 py-1.5 rounded-lg border border-sky-400/30 backdrop-blur-md shadow-sm">
                <Clock className="w-4 h-4 text-sky-400" />
                <span>Atendimento Rápido</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenQuoteModal}
                className="w-full sm:w-auto bg-metallic-btn text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-full shadow-2xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 border border-sky-300/40"
              >
                <span>Peça Orçamento</span>
                <PhoneCall className="w-5 h-5 text-sky-200" />
              </button>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Preciso de um orçamento para ar condicionado.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base px-6 py-4 rounded-full transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Atendimento Via WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Right Column: Direct Contact Form (from Image 1) */}
          <div className="lg:col-span-5 flex justify-center">
            <HeroContactForm />
          </div>

        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 h-6 bg-slate-50 [clip-path:polygon(0_100%,100%_100%,100%_0)] pointer-events-none" />
    </section>
  );
};
