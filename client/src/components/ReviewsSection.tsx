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
      text: 'A fixação deste Khamrah é surpreendente, projetando de forma marcante por mais de 10 horas na pele. O processo de compra pelo link indicado foi extremamente ágil, com entrega FULL em apenas dois dias.',
      date: 'Há 3 dias',
    },
    {
      id: 2,
      author: 'Lucas Lima',
      rating: 5,
      product: 'Armaf Club de Nuit Intense Man',
      text: 'Comprar perfumes importados online exige cuidado, mas a curadoria me direcionou a um anúncio de excelente reputação e com selo da importadora oficial. Fragrância fantástica e original.',
      date: 'Há 1 semana',
    },
    {
      id: 3,
      author: 'Beatriz Rocha',
      rating: 5,
      product: 'Lattafa Yara Feminino',
      text: 'O Yara de Lattafa é simplesmente magnífico, uma fragrância gourmand ultra sofisticada com notas cremosas e envolventes. Entrega impecável, produto extremamente bem embalado e lacrado.',
      date: 'Há 2 semanas',
    },
    {
      id: 4,
      author: 'Marcelo Goulart',
      rating: 5,
      product: 'Lattafa Asad Masculino',
      text: 'O Asad oferece uma das melhores propostas olfativas da atualidade. Trata-se de uma fragrância especiada riquíssima. Link direto para vendedor Platinum com frete grátis e envio imediato.',
      date: 'Há 5 dias',
    },
    {
      id: 5,
      author: 'Fernanda Costa',
      rating: 5,
      product: 'Al Haramain Amber Oud Gold Edition',
      text: 'A proposta de curadoria facilita muito o processo. Os links nos guiam diretamente a vendedores com reputação impecável e ótimos preços. Adquiri o Amber Oud com excelente custo-benefício.',
      date: 'Há 10 dias',
    },
  ];

  return (
    <section id="avaliacoes" className="py-16 bg-white border-t border-slate-100 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-violet-100/30 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <MessageSquareQuote size={18} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Avaliações da Comunidade</h2>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Relatos espontâneos de clientes que adquiriram suas fragrâncias por meio de nossa curadoria de vendedores homologados.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="glass-card flex flex-col justify-between p-6 rounded-2xl shadow-xs border border-slate-100 hover:shadow-md transition-shadow"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-0.5 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={13} className="fill-purple-500 text-purple-500" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm text-slate-650 font-medium leading-relaxed italic mb-4">
                  "{review.text}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t border-slate-100 pt-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-sm font-bold text-slate-900">{review.author}</span>
                    <CheckCircle2 size={13} className="text-emerald-500 fill-emerald-50" />
                  </div>
                  <span className="text-[10px] font-extrabold text-violet-600 block mt-0.5 max-w-[170px] truncate uppercase tracking-widest">
                    {review.product}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-slate-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

