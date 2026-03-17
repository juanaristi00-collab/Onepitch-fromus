import React from 'react';
import { Download, Table as TableIcon, FileDigit } from 'lucide-react';

export const Traction = () => {
  return (
    <section className="py-24 bg-white border-b border-border">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 uppercase tracking-tighter">
            04. TRACCIÓN Y VALIDACIÓN
          </h2>
          <div className="h-1 w-20 bg-accent mb-8" />
          <p className="text-xl max-w-2xl leading-relaxed">
            Construido sobre Operación Real. Validamos nuestra arquitectura con analistas líderes del sector real (15+ años de experiencia).
          </p>
        </div>

        <div className="space-y-12">
          {/* Before: Dirty PDF */}
          <div className="relative border border-border bg-[#F2F2F2] p-8">
            <div className="absolute top-4 left-4 font-mono text-[10px] text-muted tracking-widest uppercase">
              FUENTE: PDF_SABANETA_MUNICIPAL.IMG
            </div>
            <div className="mt-8 opacity-40 select-none pointer-events-none">
              <div className="h-4 w-1/3 bg-black/20 mb-6" />
              <div className="space-y-2">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="h-3 w-8 bg-black/10" />
                    <div className="h-3 w-full bg-black/5" />
                    <div className="h-3 w-20 bg-black/10" />
                    <div className="h-3 w-12 bg-black/10" />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/80 px-4 py-2 border border-black font-mono text-xs font-bold text-foreground">
                  NO ESTRUCTURADO - ALTO RIESGO DE ERROR
                </div>
              </div>
            </div>
          </div>

          {/* After: Clean FROMUS Interface */}
          <div className="relative border-2 border-foreground bg-white p-10 shadow-[20px_20px_0px_0px_rgba(0,0,0,0.05)]">
            <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
              <div className="flex items-center gap-3">
                <FileDigit className="text-accent" size={24} />
                <h3 className="font-bold text-lg font-mono tracking-tight uppercase">FROMUS_ENGINE_RESULT</h3>
              </div>
              <button className="flex items-center gap-2 bg-foreground text-background px-4 py-2 text-xs font-bold font-mono tracking-widest uppercase hover:bg-accent transition-colors">
                <Download size={14} /> EXPORT_EXCEL
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead className="bg-[#F8F9FA] text-muted">
                  <tr>
                    <th className="p-3 border border-border">ID_ITEM</th>
                    <th className="p-3 border border-border w-2/3">DESCRIPCIÓN</th>
                    <th className="p-3 border border-border text-right">CANTIDAD</th>
                    <th className="p-3 border border-border text-right">PRECIO_TECHO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {[
                    { id: '001', desc: 'SUMINISTRO DE PAPELERÍA TÉCNICA ESPECIALIZADA', qty: '1.500', price: '$4.250,00' },
                    { id: '002', desc: 'SERVICIO DE LOGÍSTICA DE DISTRIBUCIÓN NACIONAL', qty: '12', price: '$18.500.000,00' },
                    { id: '003', desc: 'MANTENIMIENTO PREVENTIVO DE EQUIPOS DE CÓMPUTO', qty: '45', price: '$125.000,00' },
                    { id: '004', desc: 'CONSULTORÍA EN TRANSFORMACIÓN DIGITAL B2B', qty: '1', price: '$45.000.000,00' }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-accent/5">
                      <td className="p-3 border border-border font-bold">{row.id}</td>
                      <td className="p-3 border border-border">{row.desc}</td>
                      <td className="p-3 border border-border text-right">{row.qty}</td>
                      <td className="p-3 border border-border text-right font-bold text-accent">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 flex gap-6 border-t border-border pt-8">
              <div className="flex-1 p-4 border border-border flex flex-col items-center">
                <div className="stat-value text-2xl mb-1">100%</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#00C853] font-bold">PRECISIÓN OCR</div>
              </div>
              <div className="flex-1 p-4 border border-border flex flex-col items-center">
                <div className="stat-value text-2xl mb-1">15s</div>
                <div className="font-mono text-[9px] uppercase tracking-widest text-[#00C853] font-bold">TIEMPO PROCESO</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
