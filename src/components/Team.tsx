import React from 'react';
import { Linkedin } from 'lucide-react';

export const Team = () => {
  const members = [
    {
      name: 'MIGUEL',
      role: 'CEO',
      focus: 'Derecho (EAFIT). Lógica jurídica del Estado, arquitectura de producto y visión B2B.',
    },
    {
      name: 'JUAN PABLO',
      role: 'COO / CTO',
      focus: 'Ingeniería Administrativa (UPB). Automatización corporativa, datos y pipeline técnico.',
    },
    {
      name: 'TOMÁS',
      role: 'CMO',
      focus: 'Adm. de Empresas. Motor de crecimiento, distribución B2B y traducción técnica.',
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-3xl font-bold mb-4 uppercase tracking-tighter">
            06. EQUIPO EJECUTOR
          </h2>
          <div className="h-1 w-20 bg-accent mb-8" />
          <p className="text-xl max-w-xl leading-relaxed opacity-60">
            Fusión de lógica jurídica e ingeniería para resolver infraestructuras complejas.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {members.map((member, i) => (
            <div key={i} className="group border-l-2 border-border pl-8 py-4 hover:border-accent transition-colors">
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold tracking-tighter mb-1 uppercase">{member.name}</h3>
                  <div className="font-mono text-[10px] font-bold text-accent tracking-widest uppercase">{member.role}</div>
                </div>
                <Linkedin size={18} className="text-border group-hover:text-accent transition-colors cursor-pointer" />
              </div>
              <p className="text-sm leading-relaxed text-muted mb-6">
                {member.focus}
              </p>
              <div className="h-px w-full bg-border" />
            </div>
          ))}
        </div>

        {/* Minimalist Footer */}
        <div className="mt-32 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-bold text-2xl tracking-tighter">FROMUS</div>
          <div className="flex gap-8 terminal-text text-[10px] font-bold tracking-widest opacity-40">
            <span>TERMINAL_ID: 104-55-22</span>
            <span>BUILD_V_0.8.2</span>
            <span>© 2024 FROMUS_TECH</span>
          </div>
        </div>
      </div>
    </section>
  );
};
