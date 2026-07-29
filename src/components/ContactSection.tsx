import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  Building,
  Snowflake,
  PhoneCall
} from 'lucide-react';
import { COMPANY_INFO, COVERAGE_AREAS } from '../data/servicesData';

export const ContactSection: React.FC = () => {
  return (
    <section id="sobre" className="py-16 md:py-24 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-900 bg-sky-100 border border-sky-300 px-3.5 py-1.5 rounded-full inline-block mb-3 shadow-sm">
            Fale com Nossos Especialistas
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
            Atendimento Rápido e Agendamento Técnico
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Estamos prontos para atender sua residência ou empresa em Bangu, Zona Oeste e todo o Rio de Janeiro. Escolha a forma de contato mais conveniente para você.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Company Contact Info & Coverage */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6">
              <h3 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                Galdino Refrigeração Ltda.
              </h3>

              <div className="space-y-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-sky-50 text-blue-900 rounded-xl shrink-0 border border-sky-200">
                    <MapPin className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Endereço Técnico</p>
                    <p className="text-xs text-slate-600">{COMPANY_INFO.address}</p>
                    <p className="text-xs text-slate-600">{COMPANY_INFO.city} - CEP: {COMPANY_INFO.zipCode}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-sky-50 text-blue-900 rounded-xl shrink-0 border border-sky-200">
                    <Phone className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Telefones para Contato</p>
                    <p className="text-xs text-slate-600 font-semibold">{COMPANY_INFO.phone1}</p>
                    <p className="text-xs text-slate-600 font-semibold">{COMPANY_INFO.phone2}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-sky-50 text-blue-900 rounded-xl shrink-0 border border-sky-200">
                    <Mail className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">E-mail Comercial</p>
                    <p className="text-xs text-blue-900 font-semibold">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-sky-50 text-blue-900 rounded-xl shrink-0 border border-sky-200">
                    <Clock className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Horário de Funcionamento</p>
                    <p className="text-xs text-slate-600">{COMPANY_INFO.workingHours}</p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Call Button */}
              <a
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar uma visita técnica.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 text-sm"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chamar no WhatsApp Agora</span>
              </a>
            </div>

            {/* Coverage Areas Card */}
            <div className="bg-metallic-navy text-white rounded-2xl p-6 border border-sky-400/40 shadow-xl space-y-3">
              <h4 className="font-bold text-base text-sky-300 flex items-center gap-2">
                <Building className="w-4 h-4 text-sky-400" />
                <span>Regiões Atendidas no Rio de Janeiro</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-200">
                {COVERAGE_AREAS.map((area, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Metallic Business Card (from Image 2) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="relative w-full bg-metallic-blue-card rounded-2xl p-6 sm:p-8 border-2 border-metallic-glow shadow-2xl backdrop-blur-md">
              {/* Decorative wave background accent */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-sky-400/15 rounded-full blur-2xl pointer-events-none" />
              
              {/* Card Header with Logo */}
              <div className="flex flex-wrap items-center justify-between border-b border-sky-400/30 pb-5 mb-6 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-700 rounded-xl text-white shadow-md border border-sky-300/40">
                    <Snowflake className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white leading-none">
                      Seu<span className="text-sky-400">Nome</span>
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-sky-200 font-semibold mt-1">
                      Refrigeração Ltda.
                    </p>
                  </div>
                </div>

                <div className="bg-sky-500/20 text-sky-200 border border-sky-400/40 px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider shadow-inner">
                  CREDENCIADO
                </div>
              </div>

              {/* Card Body - Contacts */}
              <div className="space-y-4 text-slate-200 text-sm sm:text-base mb-6">
                <div className="flex items-center gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-sky-400/20">
                  <PhoneCall className="w-5 h-5 text-sky-400 shrink-0" />
                  <span className="font-bold text-white tracking-wide">
                    {COMPANY_INFO.phone1} | {COMPANY_INFO.phone2}
                  </span>
                </div>
                <div className="flex items-center gap-3 bg-slate-950/60 p-3.5 rounded-xl border border-sky-400/20">
                  <span className="text-sky-400 font-bold text-lg">🌐</span>
                  <span className="text-slate-200 font-semibold truncate">
                    www.GaldinoRefrigeracao.com.br
                  </span>
                </div>
              </div>

              {/* Guarantee Footer inside Card */}
              <div className="bg-slate-950/80 border border-sky-400/30 rounded-xl p-4 flex items-center gap-4">
                <ShieldCheck className="w-9 h-9 text-sky-400 shrink-0" />
                <div>
                  <p className="text-sm font-bold text-white">Garantia & Procedência</p>
                  <p className="text-xs text-sky-200/80 leading-relaxed">
                    Equipe treinada, higienização ANVISA e peças 100% originais.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
