import React from 'react';
import { Check } from 'lucide-react';

export const Pricing = () => {
  const tiers = [
    {
      name: 'OPERATIVO',
      price: '$450',
      description: 'Optimización de flujo para analistas junior.',
      features: ['Hasta 10 pliegos/mes', 'Extracción OCR ilimitada', 'Exportación a Excel', 'Soporte vía Terminal']
    },
    {
      name: 'CORPORATIVO',
      price: '$1.200',
      description: 'Infraestructura completa para departamentos de licitación.',
      features: ['Pliegos ilimitados', 'Validación financiera automática', 'Múltiples perfiles de empresa', 'API Access', 'Prioridad de procesamiento'],
      featured: true
    },
    {
      name: 'ENTERPRISE',
      price: 'Custom',
      description: 'Soluciones a medida para grandes consorcios.',
      features: ['Implementación On-premise', 'White-labeling', 'Soporte 24/7 Dedicado', 'Integración ERP', 'Análisis histórico de SECOP']
    }
  ];

  return (
    <section className="py-24 bg-[#F8F9FA]">
      <div className="container mx-auto px-6">
        <div className="mb-20 text-center">
          <h2 className="text-3xl font-bold mb-4 uppercase tracking-tighter">
            05. MODELO DE NEGOCIO
          </h2>
          <div className="h-1 w-20 bg-accent mx-auto mb-8" />
          <p className="text-xl max-w-2xl mx-auto leading-relaxed text-muted">
            Software empresarial puro. Sin horas de consultoría. Costo marginal cercano a cero.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-0 border border-border bg-white shadow-[10px_10px_0px_0px_rgba(0,0,0,0.05)]">
          {tiers.map((tier, i) => (
            <div 
              key={i} 
              className={`p-10 flex flex-col ${i !== tiers.length - 1 ? 'border-b lg:border-b-0 lg:border-r border-border' : ''} ${tier.featured ? 'bg-[#FFFFFF] relative' : 'bg-white'}`}
            >
              {tier.featured && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
              )}
              <div className="font-mono text-[10px] font-bold tracking-widest text-accent mb-6 uppercase">
                TIER_{tier.name}
              </div>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-bold tracking-tighter">{tier.price}</span>
                {tier.price !== 'Custom' && <span className="text-muted font-mono text-xs">/MO</span>}
              </div>
              <p className="text-sm text-foreground/80 mb-8 h-10">{tier.description}</p>
              
              <div className="space-y-4 mb-12 flex-grow">
                {tier.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check size={14} className="text-accent mt-0.5 shrink-0" />
                    <span className="text-xs font-mono font-medium leading-relaxed uppercase">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-4 text-xs font-bold font-mono tracking-widest uppercase border-2 transition-all ${tier.featured ? 'bg-accent border-accent text-white hover:bg-foreground hover:border-foreground' : 'bg-transparent border-foreground text-foreground hover:bg-foreground hover:text-white'}`}>
                DELEGATE_ACCES_{tier.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
