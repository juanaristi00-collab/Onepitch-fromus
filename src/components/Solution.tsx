import React from 'react';
import { FileSearch, Calculator, CheckCircle2, XCircle } from 'lucide-react';

export const Solution = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 uppercase tracking-tighter">
            02. LA SOLUCIÓN
          </h2>
          <div className="h-1 w-20 bg-accent mb-8" />
          <p className="text-xl max-w-2xl leading-relaxed">
            Validación Determinista en 15 Segundos. No somos un ChatGPT para abogados. Somos un motor de ejecución matemática y legal.
          </p>
        </div>

        <div className="relative flex flex-col md:flex-row items-stretch justify-between gap-8 md:gap-4 lg:gap-8">
          {/* Intake */}
          <div className="flex-1 p-8 border border-border bg-[#F8F9FA] relative">
            <div className="font-mono text-[10px] mb-4 text-muted">INPUT_STREAM v1.0</div>
            <FileSearch className="mb-6 text-foreground" size={32} />
            <h3 className="font-bold text-lg mb-4">Extracción</h3>
            <p className="text-sm text-muted mb-6">Lectura de RUPs y anexos mediante OCR (GPT-4o Vision).</p>
            <div className="space-y-2">
              <div className="h-1 bg-border w-full" />
              <div className="h-1 bg-border w-3/4" />
            </div>
          </div>

          {/* Connector */}
          <div className="hidden md:flex items-center justify-center p-2 text-accent">
            <div className="h-[2px] w-8 bg-accent" />
          </div>

          {/* Engine */}
          <div className="flex-1 p-8 border-2 border-accent bg-white shadow-[12px_12px_0px_0px_var(--accent)] relative">
            <div className="font-mono text-[10px] mb-4 text-accent font-bold">MOTOR_FROMUS.EXE</div>
            <Calculator className="mb-6 text-accent" size={32} />
            <h3 className="font-bold text-lg mb-4">Validación Dura</h3>
            <p className="text-sm text-foreground/80 mb-6">Cruce de 7 índices financieros exigidos por el Estado contra datos de la empresa.</p>
            <div className="h-1 bg-accent w-full" />
          </div>

          {/* Connector */}
          <div className="hidden md:flex items-center justify-center p-2 text-accent">
            <div className="h-[2px] w-8 bg-accent" />
          </div>

          {/* Output */}
          <div className="flex-1 p-8 border border-border bg-[#F8F9FA] relative">
            <div className="font-mono text-[10px] mb-4 text-muted">OUTPUT_PANEL</div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white border border-border">
                <span className="text-xs font-bold font-mono">ÍNDICES FINANCIEROS</span>
                <CheckCircle2 size={16} className="text-[#00C853]" />
              </div>
              <div className="flex items-center justify-between p-3 bg-white border border-border">
                <span className="text-xs font-bold font-mono">EXPERIENCIA</span>
                <CheckCircle2 size={16} className="text-[#00C853]" />
              </div>
              <div className="flex items-center justify-between p-3 bg-white border border-border">
                <span className="text-xs font-bold font-mono">PRECIO TECHO</span>
                <XCircle size={16} className="text-[#FF0000]" />
              </div>
            </div>
            <p className="text-[11px] mt-6 text-muted font-mono leading-tight">
              AUTOMATIZACIÓN: FICHA TÉCNICA -&gt; EXCEL EDITABLE
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
