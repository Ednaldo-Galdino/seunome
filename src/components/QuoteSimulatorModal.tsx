import React, { useState } from 'react';
import { X, Send, Calculator, CheckCircle2, PhoneCall, Sparkles, AlertCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/servicesData';
import { QuoteFormData } from '../types';

interface QuoteSimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export const QuoteSimulatorModal: React.FC<QuoteSimulatorModalProps> = ({
  isOpen,
  onClose,
  initialServiceId
}) => {
  const [formData, setFormData] = useState<QuoteFormData>({
    name: '',
    phone: '',
    neighborhood: '',
    serviceType: initialServiceId || 'instalacao-split',
    equipmentType: 'split-inverter',
    btuCapacity: '12000',
    quantity: 1,
    notes: '',
    preferredPeriod: 'qualquer'
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  // Calculate estimated price range for immediate transparency
  const calculateEstimate = () => {
    let basePrice = 250;
    if (formData.serviceType === 'instalacao-split') basePrice = 350;
    else if (formData.serviceType === 'limpeza-higienizacao') basePrice = 160;
    else if (formData.serviceType === 'manutencao-corretiva') basePrice = 180;
    else if (formData.serviceType === 'infraestrutura-split') basePrice = 250;
    else if (formData.serviceType === 'pmoc-empresarial') basePrice = 450;
    else if (formData.serviceType === 'instalacao-comercial') basePrice = 800;

    // BTU multiplier
    let btuFactor = 1;
    if (formData.btuCapacity === '18000') btuFactor = 1.25;
    else if (formData.btuCapacity === '24000') btuFactor = 1.5;
    else if (formData.btuCapacity === '30000+') btuFactor = 1.8;

    const totalEstimate = Math.round(basePrice * btuFactor * formData.quantity);
    return {
      min: Math.round(totalEstimate * 0.9),
      max: Math.round(totalEstimate * 1.15)
    };
  };

  const estimate = calculateEstimate();

  const handleWhatsAppSend = () => {
    const serviceNameMap: Record<string, string> = {
      'instalacao-split': 'Instalação de Split Padronizada',
      'limpeza-higienizacao': 'Limpeza & Higienização Bacteriológica',
      'manutencao-corretiva': 'Manutenção Corretiva / Carga de Gás',
      'infraestrutura-split': 'Infraestrutura & Pré-Instalação',
      'pmoc-empresarial': 'Contrato PMOC para Empresa',
      'instalacao-comercial': 'Instalação Cassete / Piso Teto'
    };

    const serviceName = serviceNameMap[formData.serviceType] || formData.serviceType;

    const message = `*SOLICITAÇÃO DE ORÇAMENTO - ${COMPANY_INFO.name.toUpperCase()}*\n----------------------------------------\n*Cliente:* ${formData.name || 'Cliente'}\n*Telefone:* ${formData.phone || 'Não informado'}\n*Bairro/Local:* ${formData.neighborhood || 'Rio de Janeiro'}\n*Serviço Desejado:* ${serviceName}\n*Quantidade de Aparelhos:* ${formData.quantity}\n*Período Preferencial:* ${formData.preferredPeriod}\n*Observações:* ${formData.notes || 'Nenhuma'}\n\n_Estimativa gerada pelo site: R$ ${estimate.min} a R$ ${estimate.max}_`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodedMessage}`, '_blank');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const serviceNameMap: Record<string, string> = {
      'instalacao-split': 'Instalação de Split Padronizada',
      'limpeza-higienizacao': 'Limpeza & Higienização Bacteriológica',
      'manutencao-corretiva': 'Manutenção Corretiva / Carga de Gás',
      'infraestrutura-split': 'Infraestrutura & Pré-Instalação',
      'instalacao-comercial': 'Instalação Cassete / Piso Teto'
    };

    const equipmentNameMap: Record<string, string> = {
      'split-inverter': 'Split Hi-Wall Inverter',
      'split-convencional': 'Split Hi-Wall Convencional',
      'multi-split': 'Multi Split / Dual Inverter',
      'cassete': 'Ar Condicionado Cassete',
      'piso-teto': 'Ar Condicionado Piso Teto',
      'ar-janela': 'Ar Condicionado de Janela'
    };

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          serviceTypeName: serviceNameMap[formData.serviceType] || formData.serviceType,
          equipmentTypeName: equipmentNameMap[formData.equipmentType] || formData.equipmentType,
          estimatedPrice: `R$ ${estimate.min} a R$ ${estimate.max}`,
          source: 'simulator'
        })
      });
    } catch (err) {
      console.error('Falha ao enviar dados para a planilha:', err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-metallic-navy text-white p-5 sm:p-6 flex items-center justify-between border-b border-sky-400/30">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-sky-500/20 border border-sky-400/40 rounded-xl shadow-inner">
              <Calculator className="w-6 h-6 text-sky-300" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-sans">Simulador de Orçamento Instantâneo</h3>
              <p className="text-xs text-sky-200">
                {COMPANY_INFO.name} - Atendimento rápido e garantido
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-slate-900">Solicitação Enviada com Sucesso!</h4>
              <p className="text-slate-600 max-w-md mx-auto text-sm">
                Agradecemos seu contato. Nossa equipe técnica analisará seus dados e entrará em contato em até <strong className="text-slate-900">15 minutos</strong>!
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-left text-xs text-slate-700 max-w-md mx-auto space-y-1">
                <p><strong>Cliente:</strong> {formData.name}</p>
                <p><strong>Bairro:</strong> {formData.neighborhood}</p>
                <p><strong>Estimativa aproximada:</strong> <span className="text-emerald-700 font-bold">R$ {estimate.min} a R$ {estimate.max}</span></p>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={handleWhatsAppSend}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Agora no WhatsApp</span>
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 px-6 rounded-xl"
                >
                  Fechar
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Service & Quantity Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Tipo de Serviço *
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                    required
                  >
                    <option value="instalacao-split">Instalação de Split (R$ 350+)</option>
                    <option value="limpeza-higienizacao">Limpeza e Higienização Química (R$ 160+)</option>
                    <option value="manutencao-corretiva">Manutenção Corretiva & Carga de Gás (R$ 180+)</option>
                    <option value="infraestrutura-split">Infraestrutura & Pré-Instalação (R$ 250+)</option>
                    <option value="pmoc-empresarial">Contrato PMOC para Empresa</option>
                    <option value="instalacao-comercial">Instalação Cassete / Piso Teto</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Quantidade de Aparelhos
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="20"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) || 1 })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* User personal details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Seu Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Roberto Silva"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="(21) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Bairro / Localidade *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Bangu, Campo Grande, Tijuca, Copacabana..."
                    value={formData.neighborhood}
                    onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Preferência de Horário
                  </label>
                  <select
                    value={formData.preferredPeriod}
                    onChange={(e) => setFormData({ ...formData, preferredPeriod: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                  >
                    <option value="qualquer">Qualquer horário</option>
                    <option value="manha">Manhã (08h às 12h)</option>
                    <option value="tarde">Tarde (13h às 18h)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Observações Adicionais (Opcional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Ex: O ar parou de gelar repentinamente / Instalação em apartamento 5º andar com ponto elétrico pronto..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-cyan-500 focus:outline-none"
                />
              </div>

              {/* Instant price range display */}
              <div className="bg-sky-50 border border-sky-300 rounded-xl p-4 flex items-center justify-between shadow-sm">
                <div>
                  <p className="text-xs text-blue-900 font-semibold">Estimativa aproximada de investimento:</p>
                  <p className="text-2xl font-black text-blue-950">
                    R$ {estimate.min} <span className="text-slate-500 font-normal text-sm">a</span> R$ {estimate.max}
                  </p>
                </div>
                <div className="text-right text-[11px] text-blue-900">
                  <p className="font-bold">Sempre sem compromisso!</p>
                  <p className="text-slate-600">Incluso material & mão de obra</p>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Direto no WhatsApp</span>
                </button>

                <button
                  type="submit"
                  className="flex-1 bg-metallic-btn text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-all border border-sky-300/40"
                >
                  <PhoneCall className="w-4 h-4 text-sky-200" />
                  <span>Solicitar Retorno do Técnico</span>
                </button>
              </div>

            </form>
          )}
        </div>

      </div>
    </div>
  );
};
