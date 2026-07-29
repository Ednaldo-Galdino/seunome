import React from 'react';
import { GALLERY_PROJECTS } from '../data/servicesData';
import { Sparkles, MapPin } from 'lucide-react';

export const BeforeAfterGallery: React.FC = () => {
  return (
    <section id="galeria" className="py-16 md:py-24 bg-metallic-navy text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 text-sky-200 border border-sky-400/40 text-xs font-bold uppercase tracking-wider mb-3 shadow-md backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>Nossos Trabalhos & Resultados</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight">
            Transparência e Capricho em Cada Serviço
          </h2>
          <p className="text-slate-200 text-sm sm:text-base mt-2">
            Veja fotos reais das nossas instalações padronizadas e limpezas profundas com bolsa coletora sem sujeira no ambiente.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GALLERY_PROJECTS.map((project) => (
            <div
              key={project.id}
              className="bg-metallic-blue-card rounded-2xl border border-sky-400/30 overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-metallic-glow transition-all duration-300"
            >
              <div>
                {/* Images comparison container */}
                <div className="grid grid-cols-2 gap-0.5 relative bg-slate-950 h-52">
                  <div className="relative overflow-hidden group-hover:opacity-90">
                    <img
                      src={project.beforeImg}
                      alt={`${project.title} - Antes`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-rose-600/90 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow">
                      Antes
                    </span>
                  </div>

                  <div className="relative overflow-hidden">
                    <img
                      src={project.afterImg}
                      alt={`${project.title} - Depois`}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute bottom-2 right-2 bg-emerald-600/90 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow">
                      Depois Galdino
                    </span>
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-6 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-sky-400 font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <span className="inline-block bg-blue-950/80 text-sky-200 text-[11px] font-bold px-3 py-1 rounded-full border border-sky-400/30">
                  {project.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
