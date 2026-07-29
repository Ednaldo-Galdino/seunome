import React from 'react';
import { Phone, Facebook, Instagram, MessageCircle, Mail } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';

export const TopBar: React.FC = () => {
  return (
    <div className="bg-metallic-bar text-white text-xs sm:text-sm py-2 px-4 sm:px-8 border-b border-sky-400/30 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
        {/* Left phone numbers */}
        <div className="flex items-center flex-wrap justify-center sm:justify-start gap-4 sm:gap-6 font-medium">
          <a
            href={`tel:${COMPANY_INFO.phone1.replace(/\D/g, '')}`}
            className="flex items-center gap-1.5 text-slate-100 hover:text-sky-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400 fill-current" />
            <span>Tel: {COMPANY_INFO.phone1}</span>
          </a>
          <a
            href={`tel:${COMPANY_INFO.phone2.replace(/\D/g, '')}`}
            className="flex items-center gap-1.5 text-slate-100 hover:text-sky-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-sky-400 fill-current" />
            <span>Tel: {COMPANY_INFO.phone2}</span>
          </a>
        </div>

        {/* Right social media & quick icons */}
        <div className="flex items-center gap-3.5">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Vim pelo site da Galdino Refrigeração e gostaria de um orçamento.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="Facebook"
          >
            <Facebook className="w-4 h-4" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="Instagram"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="E-mail"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={`tel:${COMPANY_INFO.phone1.replace(/\D/g, '')}`}
            className="p-1 rounded hover:bg-white/10 transition-colors"
            title="Ligar Agora"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
