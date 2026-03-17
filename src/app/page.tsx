import { Hero } from '@/components/Hero';
import { Solution } from '@/components/Solution';
import { Market } from '@/components/Market';
import { Traction } from '@/components/Traction';
import { Pricing } from '@/components/Pricing';
import { Team } from '@/components/Team';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-accent selection:text-white">
      {/* Navigation - Minimalist */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="font-bold text-xl tracking-tighter">FROMUS</div>
          <div className="hidden md:flex gap-8 font-mono text-[10px] font-bold tracking-widest uppercase">
            <a href="#" className="hover:text-accent">01. Problema</a>
            <a href="#" className="hover:text-accent">02. Solución</a>
            <a href="#" className="hover:text-accent">03. Mercado</a>
            <a href="#" className="hover:text-accent">04. Tracción</a>
            <a href="#" className="hover:text-accent">05. Pricing</a>
            <a href="#" className="hover:text-accent">06. Equipo</a>
          </div>
          <button className="bg-foreground text-background text-[10px] font-bold font-mono tracking-[0.2em] px-5 py-2 uppercase hover:bg-accent transition-colors">
            GET_ACCESS
          </button>
        </div>
      </nav>

      <div className="pt-16">
        <Hero />
        <Solution />
        <Market />
        <Traction />
        <Pricing />
        <Team />
      </div>
    </main>
  );
}
