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
    <section className="relative overflow-hidden bg-gradient-to-b from-violet-50/60 via-purple-50/20 to-slate-50 py-20 lg:py-28">
      {/* Decorative colored blobs */}
      <div className="absolute -top-40 -right-40 h-[600px] w-[600px] rounded-full bg-violet-100/30 blur-3xl" />
      <div className="absolute top-1/2 -left-60 h-[500px] w-[500px] rounded-full bg-purple-100/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Top Badge */}
        <div className="mx-auto mb-6 inline-flex items-center gap-1.5 rounded-full bg-violet-50 border border-violet-100 px-3.5 py-1.5 text-xs font-bold text-violet-700 backdrop-blur-sm">
          <Sparkles size={12} className="animate-spin text-violet-600" />
          <span>Curadoria Oficial de Perfumaria Premium</span>
        </div>

        {/* Main Title */}
        <h1 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:leading-tight">
          A Alta Perfumaria Importada, <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
            Selecionada por Especialistas
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg text-gray-500 font-medium leading-relaxed">
          Descubra a sofisticação e fixação lendária das fragrâncias árabes e importadas mais cobiçadas do mundo.
          Filtramos e recomendamos apenas vendedores homologados no Mercado Livre com entrega rápida e procedência 100% garantida.
        </p>

        {/* Action Button */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 px-4">
          <button
            onClick={scrollToProducts}
            className="inline-flex items-center justify-center gap-2 rounded-2xl btn-gradient text-white px-8 py-4 text-base font-bold shadow-lg shadow-violet-200/50 hover:scale-[1.02] transition-all cursor-pointer"
          >
            Explorar Vitrine
            <ArrowDown size={18} className="animate-bounce" />
          </button>
          
          <a
            href="#avaliacoes"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-8 py-4 text-base font-bold text-gray-700 hover:bg-gray-50 hover:text-violet-600 hover:border-violet-200 shadow-xs transition-all hover:scale-[1.02]"
          >
            Ver Depoimentos
          </a>
        </div>

        {/* Grid feature metrics */}
        <div className="mx-auto mt-16 max-w-4xl grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs border border-violet-100/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-50 text-violet-600 mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">Autenticidade Certificada</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Recomendamos apenas distribuidores autorizados com produtos lacrados de fábrica.</p>
          </div>
          
          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs border border-violet-100/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-600 mb-4">
              <Flame size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">Tendências Globais</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Acesso direto às fragrâncias mais virais do TikTok e aclamadas pela crítica.</p>
          </div>

          <div className="glass-card flex flex-col items-center p-6 rounded-2xl shadow-xs border border-violet-100/30">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 mb-4">
              <Truck size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-800">Logística Acelerada</h3>
            <p className="text-xs text-gray-500 text-center mt-1">Foco em anúncios com envio FULL para entrega expressa e frete grátis.</p>
          </div>
        </div>

      </div>
    </section>
  );
}

