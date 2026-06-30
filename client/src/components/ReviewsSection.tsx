import React from 'react';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';

interface Review {
  id: number;
  author: string;
  rating: number;
  product: string;
  text: string;
  date: string;
}

export default function ReviewsSection() {
  const reviews: Review[] = [
    {
      id: 1,
      author: 'Camila Souza',
      rating: 5,
      product: 'Lattafa Khamrah Eau de Parfum',
      text: 'A fixação desse Khamrah é inexplicável! Fixou por mais de 12 horas na minha pele. Compra super segura pelo link do Mercado Livre, chegou em 2 dias na entrega FULL.',
      date: 'Há 3 dias',
    },
    {
      id: 2,
      author: 'Lucas Lima',
      rating: 5,
      product: 'Armaf Club de Nuit Intense Man',
      text: 'Estava com medo de ser falso, mas o anúncio recomendado pelo site tinha reputação excelente. Veio selado com selo da importadora oficial. Perfume sensacional!',
      date: 'Há 1 semana',
    },
    {
      id: 3,
      author: 'Beatriz Rocha',
      rating: 5,
      product: 'Lattafa Yara Feminino',
      text: 'Minha melhor aquisição de perfumes! O Yara da Lattafa é um doce maravilhoso, parece morango com chantilly. Chegou muito rápido e muito bem embalado.',
      date: 'Há 2 semanas',
    },
    {
      id: 4,
      author: 'Marcelo Goulart',
      rating: 5,
      product: 'Lattafa Asad Masculino',
      text: 'O Asad é o melhor custo-benefício do momento. Idêntico ao Sauvage Elixir por uma fração do preço. Link direto do Mercado Livre oficial com frete grátis e entrega rápida.',
      date: 'Há 5 dias',
    },
    {
      id: 5,
      author: 'Fernanda Costa',
      rating: 5,
      product: 'Al Haramain Amber Oud Gold Edition',
      text: 'Loja muito prática. Os links de afiliados realmente levam para os melhores vendedores do ML. Comprei o Amber Oud e economizei muito em relação a outras lojas.',
      date: 'Há 10 dias',
    },
  ];

  return (
    <section id="avaliacoes" className="py-16 bg-white border-t border-gray-100 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-violet-100/50 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <MessageSquareQuote size={20} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">O que dizem nossos clientes</h2>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Depoimentos reais de quem encontrou a fragrância dos sonhos e comprou com total segurança.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="glass-card flex flex-col justify-between p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm text-gray-600 font-medium leading-relaxed italic mb-4">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-gray-900">{review.author}</span>
                    <CheckCircle2 size={13} className="text-emerald-500 fill-emerald-50" />
                  </div>
                  <span className="text-[11px] font-semibold text-violet-600 block mt-0.5 max-w-[170px] truncate">
                    {review.product}
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-gray-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
