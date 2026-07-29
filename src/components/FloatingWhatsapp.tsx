import React, { useState } from 'react';
import { MessageCircle, X, Send, Sparkles, PhoneCall } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';

export const FloatingWhatsapp: React.FC = () => {
  const [popoverOpen, setPopoverOpen] = useState(false);

  const sendQuickMessage = (text: string) => {
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encoded}`, '_blank');
    setPopoverOpen(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end space-y-2">
      
      {/* Popover options box */}
      {popoverOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 w-72 sm:w-80 text-slate-900 animate-slideUp">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold shadow">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-extrabold text-xs text-slate-900">Atendimento WhatsApp</p>
                <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Galdino Refrigeração - Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setPopoverOpen(false)}
              className="text-slate-400 hover:text-slate-600 p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-slate-600 mb-3">
            Olá! Como a equipe da Galdino Refrigeração pode te ajudar hoje?
          </p>

          <div className="space-y-2">
            <button
              onClick={() => sendQuickMessage('Olá! Preciso de um orçamento para Instalação de Ar Condicionado Split.')}
              className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors text-xs font-semibold text-slate-800 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Instalação de Split Padronizada</span>
            </button>

            <button
              onClick={() => sendQuickMessage('Olá! Gostaria de agendar uma Limpeza e Higienização Bacteriológica.')}
              className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 transition-colors text-xs font-semibold text-slate-800 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Higienização / Limpeza Química</span>
            </button>

            <button
              onClick={() => sendQuickMessage('SOCORRO! Meu ar condicionado parou de gelar / está pingando água.')}
              className="w-full text-left p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors text-xs font-bold text-rose-800 flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-rose-600 shrink-0" />
              <span>Socorro Técnico / Ar sem Gelar</span>
            </button>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        onClick={() => setPopoverOpen(!popoverOpen)}
        className="relative bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
        aria-label="Abrir WhatsApp"
      >
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white animate-ping" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-rose-500 rounded-full border-2 border-white" />
        <MessageCircle className="w-7 h-7 fill-current" />
      </button>

    </div>
  );
};
