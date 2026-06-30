import React from 'react';
import { ArrowDown, Flame, ShieldCheck, Sparkles, Truck } from 'lucide-react';

export default function HeroSection() {
  const scrollToProducts = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const element = document.getElementById('produtos');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fff159]/20 via-white to-gray-50/50 py-20 lg:py-28">
      {/* Decorative colored blobs */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-blue-100/40 blur-3xl" />
      <div className="absolute top-1/2 -left-60 h-[500px] w-[500px] rounded-full bg-yellow-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Badge */}
        <div className="mx-auto mb-6 inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700 backdrop-blur-sm border border-blue-200/50">
          <Sparkles size={12} className="animate-spin text-blue-600" />
          <span>Curadoria Oficial de Perfumes Árabes</span>
        </div>

        {/* Main Title */}
        <h1 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:leading-tight">
          Perfumes Árabes Originais <br className="hidden sm:inline" />
          <span className="text-blue-600">
            via Mercado Livre
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-600 font-semibold leading-relaxed">
          Descubra a sofisticação e fixação eterna dos perfumes árabes mais cobiçados do mundo. 
          Garantia de originalidade, parcelamento e entrega expressa via Mercado Livre.
        </p>

        {/* Action Button */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 px-4">
          <button
            onClick={scrollToProducts}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 text-base font-bold shadow-lg shadow-blue-500/10 hover:scale-[1.02] transition-all cursor-pointer"
          >
            Explorar Perfumes
            <ArrowDown size={18} className="animate-bounce" />
          </button>
          
          <a
            href="#avaliacoes"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-8 py-4 text-base font-bold text-gray-700 hover:bg-gray-50 hover:text-blue-600 shadow-sm transition-all hover:scale-[1.02]"
          >
            Ver Avaliações
          </a>
        </div>

        {/* Grid feature metrics */}
        <div className="mx-auto mt-16 max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">100% Originais</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Produtos lacrados dos melhores distribuidores do Brasil.</p>
          </div>
          
          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 mb-4">
              <Flame size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">Mais Vendidos</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Os perfumes árabes virais do TikTok com preços exclusivos.</p>
          </div>

          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-4">
              <Truck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">Envio FULL</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Estoque nacional com entrega rápida e frete grátis.</p>
          </div>
        </div>

      </div>
    </section>
  );
}
