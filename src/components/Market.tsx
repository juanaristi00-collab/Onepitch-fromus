import React from 'react';

export const Market = () => {
  return (
    <section className="py-24 bg-foreground text-background relative overflow-hidden">
      {/* Background Subtle Donut Chart (SVG) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-10 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="currentColor"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="var(--accent)"
            strokeWidth="8"
            strokeDasharray="180 251"
            className="text-accent"
          />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4 uppercase tracking-tighter text-background/80">
            03. EL MERCADO
          </h2>
          <div className="h-1 w-20 bg-accent mx-auto mb-12" />
          <p className="text-xl max-w-2xl mx-auto leading-relaxed text-background/70">
            Construimos el peaje tecnológico obligatorio para acceder al mayor flujo de caja disponible.
          </p>
        </div>

        <div className="py-20">
          <div className="terminal-text mb-4 text-accent font-bold tracking-widest uppercase">SAM LATINOAMÉRICA</div>
          <h2 className="text-7xl md:text-9xl font-bold tracking-tighter leading-none mb-8">
            $500B<span className="text-accent"> USD</span>
          </h2>
          <p className="text-2xl font-mono opacity-80 uppercase tracking-tight">TRANSADOS ANUALMENTE EN COMPRAS PÚBLICAS</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mt-20 border-t border-background/10 pt-20">
          <div className="text-left">
            <div className="stat-value text-4xl mb-2 text-accent">$13T</div>
            <div className="font-mono text-sm font-bold opacity-60">TAM GLOBAL (ANNUAL)</div>
            <p className="mt-4 text-sm opacity-70">12-15% del PIB mundial transa a través del Estado.</p>
          </div>
          <div className="text-left border-l border-background/10 pl-12">
            <div className="stat-value text-4xl mb-2">15%</div>
            <div className="font-mono text-sm font-bold opacity-60">PIB MUNDIAL</div>
            <p className="mt-4 text-sm opacity-70">El comprador más grande del mundo es el sector público.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
