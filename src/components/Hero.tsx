import React from 'react';
import { Clock, FileText, AlertCircle } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="py-20 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
              FROMUS
            </h1>
            <p className="text-xl font-medium mb-12 text-muted max-w-xl">
              Infraestructura de datos para dominar la contratación estatal.
            </p>
            
            <div className="space-y-6">
              <div className="p-6 bg-white border-l-4 border-foreground shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <AlertCircle size={20} /> EL PROBLEMA
                </h3>
                <p className="text-sm leading-relaxed">
                  Las empresas privadas evitan licitar con el Estado porque el costo de análisis es altísimo y el riesgo de error es del 100%.
                </p>
              </div>
              
              <ul className="space-y-3 terminal-text text-muted">
                <li>• Analizar un pliego toma entre 4 y 6 horas manuales.</li>
                <li>• Las analistas transcriben fichas técnicas a mano (hasta 110 ítems).</li>
                <li>• Riesgo fatal: Fallar por un centavo significa rechazo automático.</li>
              </ul>
            </div>
          </div>

          <div className="relative aspect-square bg-[#F8F9FA] border border-border flex items-center justify-center overflow-hidden">
            {/* Chaotic PDF background layer */}
            <div className="absolute inset-0 opacity-10 grid grid-cols-3 gap-2 p-4 scale-110">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="border border-black p-2 h-32 bg-white">
                  <div className="h-2 w-full bg-black/20 mb-1" />
                  <div className="h-2 w-3/4 bg-black/20 mb-1" />
                  <div className="h-2 w-5/6 bg-black/20" />
                </div>
              ))}
            </div>

            {/* Central Clock Component */}
            <div className="relative z-10 bg-white border-2 border-foreground p-10 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col items-center">
              <Clock size={64} className="mb-4 text-accent" />
              <div className="stat-value text-6xl mb-2 text-[#FF0000]">06:00:00</div>
              <div className="font-mono text-xs uppercase tracking-widest font-bold">HORAS PERDIDAS / PLIEGO</div>
              
              <div className="mt-8 pt-8 border-t border-border w-full text-center">
                <div className="flex justify-center gap-4">
                  <FileText className="text-muted" size={24} />
                  <div className="h-6 w-px bg-border" />
                  <span className="font-mono text-sm font-bold">CAOS MANUAL</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
