import React, { useState } from 'react';
import { Link } from 'wouter';
import { Product } from '../types';
import { Star, StarHalf, ShoppingCart, Info } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const images = product.images || [];
  const hasMultipleImages = images.length > 1;
  const displayImage = hovered && hasMultipleImages ? images[1] : product.image;

  // Calculate discount percentage if not explicitly provided
  const discountPercent = product.discount || (product.original_price && product.original_price > product.price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0);

  // Render rating stars
  const renderStars = (rating: number = 5) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="fill-amber-400 text-amber-400" />);
      } else if (i === fullStars + 1 && hasHalf) {
        stars.push(<StarHalf key={i} size={14} className="fill-amber-400 text-amber-400" />);
      } else {
        stars.push(<Star key={i} size={14} className="text-gray-300" />);
      }
    }
    return stars;
  };

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-violet-100 hover:shadow-lg hover:shadow-violet-100/30"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top Media Area */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        <img
          src={displayImage}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />

        {/* Dots indicator for multiple images */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 bg-black/35 px-2 py-0.5 rounded-full backdrop-blur-xs">
            {images.slice(0, 5).map((_, idx) => (
              <span
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  (hovered ? idx === 1 : idx === 0) ? 'w-3 bg-white' : 'w-1.5 bg-white/60'
                }`}
              />
            ))}
          </div>
        )}

        {/* Top Left Badge (Discount, Best Seller, New) */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discountPercent > 0 ? (
            <span className="rounded-lg bg-red-500 px-2 py-1 text-[10px] font-extrabold uppercase text-white shadow-sm">
              -{discountPercent}% OFF
            </span>
          ) : product.is_best_seller ? (
            <span className="rounded-lg bg-amber-500 px-2 py-1 text-[10px] font-extrabold uppercase text-white shadow-sm">
              🔥 Mais Vendido
            </span>
          ) : product.is_new ? (
            <span className="rounded-lg bg-emerald-500 px-2 py-1 text-[10px] font-extrabold uppercase text-white shadow-sm">
              ✨ Novidade
            </span>
          ) : null}
        </div>

        {/* Top Right Badge (Origin) */}
        <div className="absolute top-3 right-3">
          {product.origin === 'internacional' ? (
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 backdrop-blur-xs border border-gray-100 px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm">
              🌎 Intl
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-lg bg-white/90 backdrop-blur-xs border border-gray-100 px-2 py-1 text-[10px] font-bold text-gray-800 shadow-sm">
              🇧🇷 BR
            </span>
          )}
        </div>
      </div>

      {/* Info Area */}
      <div className="flex flex-1 flex-col p-4">
        {/* Brand & Gender */}
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider truncate">
            {product.brand}
          </span>
          {product.gender === 'feminino' ? (
            <span className="rounded-full bg-pink-50 border border-pink-100 px-2 py-0.5 text-[9px] font-bold text-pink-600 uppercase">
              ♀ Fem
            </span>
          ) : product.gender === 'masculino' ? (
            <span className="rounded-full bg-blue-50 border border-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-600 uppercase">
              ♂ Masc
            </span>
          ) : (
            <span className="rounded-full bg-purple-50 border border-purple-100 px-2 py-0.5 text-[9px] font-bold text-purple-600 uppercase">
              ⚧ Unissex
            </span>
          )}
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-bold text-gray-800 line-clamp-2 min-h-[40px] mb-2 group-hover:text-violet-600 transition-colors">
          {product.name}
        </h3>

        {/* Rating & Sold count */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center">{renderStars(product.rating)}</div>
          {product.sold_count && (
            <span className="text-[10px] font-semibold text-gray-400">
              ({product.sold_count})
            </span>
          )}
        </div>

        {/* Logistics Badges (FULL, Shipping, Stock) */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.frete === 'full' && (
            <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-black text-gray-900 flex items-center gap-0.5">
              ⚡ FULL
            </span>
          )}
          {product.free_shipping && (
            <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-700 border border-emerald-100">
              ✈️ Frete Grátis
            </span>
          )}
          {product.stock_status === 'ultima_unidade' && (
            <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[9px] font-bold text-rose-700 border border-rose-100">
              🔴 Última Unidade
            </span>
          )}
          {product.stock_status === 'poucas_unidades' && (
            <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-700 border border-amber-100">
              ⚠️ Poucas Unidades
            </span>
          )}
        </div>

        {/* Price area */}
        <div className="mt-auto pt-2 flex flex-col">
          {product.original_price && product.original_price > product.price && (
            <span className="text-xs text-gray-400 line-through">
              R$ {product.original_price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          )}
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-bold text-gray-900">R$</span>
            <span className="text-lg font-extrabold text-gray-900">
              {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Action Buttons (Exactly Two) */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {/* Details */}
          <Link
            href={`/produto/${product.id}`}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-gray-200 bg-white px-2.5 py-2 text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Info size={13} />
            Detalhes
          </Link>

          {/* Comprar */}
          {product.in_stock !== false ? (
            <a
              href={product.affiliate_link || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl btn-gradient px-2.5 py-2 text-xs font-bold text-white shadow-sm"
            >
              <ShoppingCart size={13} />
              Comprar
            </a>
          ) : (
            <button
              disabled
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-gray-200 px-2.5 py-2 text-xs font-bold text-gray-400 cursor-not-allowed"
            >
              Esgotado
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
