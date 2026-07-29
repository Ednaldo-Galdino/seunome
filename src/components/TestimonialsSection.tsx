import React from 'react';
import { Star, Quote, MapPin, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS_LIST } from '../data/servicesData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-16 md:py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>Avaliações 5 Estrelas no Google</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-sans tracking-tight">
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Compromisso com pontualidade, honestidade no diagnóstico e limpeza impecável no final do serviço.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS_LIST.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-slate-50 rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-sky-300 transition-all relative"
            >
              <Quote className="w-8 h-8 text-sky-200 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-3 relative z-10">
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{testimonial.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200 mt-4 space-y-1">
                <p className="font-extrabold text-slate-900 text-sm">{testimonial.name}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1 text-blue-900 font-semibold">
                    <MapPin className="w-3 h-3 text-sky-600" />
                    {testimonial.location}
                  </span>
                  <span>{testimonial.date}</span>
                </div>
                <p className="text-[10px] text-emerald-700 font-bold flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{testimonial.serviceRendered}</span>
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
