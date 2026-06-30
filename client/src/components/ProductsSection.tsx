import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Product } from '../types';
import ProductCard from './ProductCard';
import { Filter, SlidersHorizontal, HelpCircle, ArrowRight } from 'lucide-react';

interface ProductsSectionProps {
  products: Product[];
  loading: boolean;
}

type FilterType =
  | 'all'
  | 'feminino'
  | 'masculino'
  | 'unissex'
  | 'frete_gratis'
  | 'brasil'
  | 'internacional'
  | 'novidades'
  | 'mais_vendidos'
  | 'ate_200';

type SortType = 'destaque' | 'menor_preco' | 'maior_preco' | 'maior_desconto';

export default function ProductsSection({ products, loading }: ProductsSectionProps) {
  const [, setLocation] = useLocation();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeSort, setActiveSort] = useState<SortType>('destaque');
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // Apply filters and sorting
  useEffect(() => {
    let result = [...products];

    // Apply Filter
    if (activeFilter === 'feminino') {
      result = result.filter((p) => p.gender === 'feminino');
    } else if (activeFilter === 'masculino') {
      result = result.filter((p) => p.gender === 'masculino');
    } else if (activeFilter === 'unissex') {
      result = result.filter((p) => p.gender === 'unissex');
    } else if (activeFilter === 'frete_gratis') {
      result = result.filter((p) => p.free_shipping === true);
    } else if (activeFilter === 'brasil') {
      result = result.filter((p) => p.origin === 'brasil');
    } else if (activeFilter === 'internacional') {
      result = result.filter((p) => p.origin === 'internacional');
    } else if (activeFilter === 'novidades') {
      result = result.filter((p) => p.is_new === true);
    } else if (activeFilter === 'mais_vendidos') {
      result = result.filter((p) => p.is_best_seller === true);
    } else if (activeFilter === 'ate_200') {
      result = result.filter((p) => p.price <= 200);
    }

    // Apply Sort
    if (activeSort === 'menor_preco') {
      result.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'maior_preco') {
      result.sort((a, b) => b.price - a.price);
    } else if (activeSort === 'maior_desconto') {
      result.sort((a, b) => {
        const discA = a.discount || (a.original_price ? ((a.original_price - a.price) / a.original_price) * 100 : 0);
        const discB = b.discount || (b.original_price ? ((b.original_price - b.price) / b.original_price) * 100 : 0);
        return discB - discA;
      });
    } else {
      // 'destaque' - default sorting by database (already ordered by created_at)
      // or we can sort by id or created_at desc if we want stability
    }

    setFilteredProducts(result);
  }, [products, activeFilter, activeSort]);

  // List of filters with display labels
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'Todos' },
    { value: 'feminino', label: '♀ Femininos' },
    { value: 'masculino', label: '♂ Masculinos' },
    { value: 'unissex', label: 'Unissex' },
    { value: 'frete_gratis', label: '✈️ Frete Grátis' },
    { value: 'brasil', label: '🇧🇷 Brasil' },
    { value: 'internacional', label: '🌎 Internacional' },
    { value: 'novidades', label: '✨ Novidades' },
    { value: 'mais_vendidos', label: '🔥 Mais Vendidos' },
    { value: 'ate_200', label: 'Até R$200' },
  ];

  const handleGoToAdmin = () => {
    setLocation('/admin');
  };

  return (
    <section id="produtos" className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Coleção Exclusiva</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Navegue pelas fragrâncias mais aclamadas da perfumaria internacional, selecionadas rigorosamente.</p>
          </div>
          
          {/* Sorting Dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={16} className="text-slate-400" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ordenar por:</span>
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value as SortType)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 shadow-xs focus:border-violet-300 focus:outline-none"
            >
              <option value="destaque">Destaque</option>
              <option value="menor_preco">Menor Preço</option>
              <option value="maior_preco">Maior Preço</option>
              <option value="maior_desconto">Maior Desconto</option>
            </select>
          </div>
        </div>

        {/* Filters Scrollable list */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-thin">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Filter size={16} />
          </div>
          <div className="flex gap-2 shrink-0">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all ${
                  activeFilter === f.value
                    ? 'bg-violet-600 text-white shadow-md shadow-violet-200/50'
                    : 'bg-white text-slate-600 border border-slate-100 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {Array.from({ length: 10 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} />
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="glass-card flex flex-col items-center justify-center p-12 text-center rounded-3xl max-w-lg mx-auto shadow-md border border-violet-100/40">
            <div className="h-16 w-16 bg-violet-50 rounded-2xl flex items-center justify-center text-violet-600 mb-6 animate-pulse">
              <HelpCircle size={32} />
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">Vitrine em Preparação</h3>
            <p className="text-sm text-slate-500 font-medium mt-2 max-w-sm leading-relaxed">
              Esta coleção de curadoria está pronta! Acesse o painel administrativo para integrar seus links de afiliados e importar produtos.
            </p>
            <button
              onClick={handleGoToAdmin}
              className="btn-gradient inline-flex items-center gap-1.5 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg mt-6 cursor-pointer"
            >
              Ir para o Painel Admin
              <ArrowRight size={14} />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

// Skeleton Loader Component
function ProductCardSkeleton() {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-xs space-y-3 animate-pulse">
      {/* Media placeholder */}
      <div className="aspect-square w-full rounded-xl bg-gray-100" />
      {/* Brand line */}
      <div className="h-3 w-1/3 rounded bg-gray-100" />
      {/* Title block */}
      <div className="space-y-1.5">
        <div className="h-4 w-full rounded bg-gray-100" />
        <div className="h-4 w-2/3 rounded bg-gray-100" />
      </div>
      {/* Stars placeholder */}
      <div className="h-3.5 w-1/2 rounded bg-gray-100" />
      {/* Badges line */}
      <div className="flex gap-1">
        <div className="h-4 w-8 rounded bg-gray-100" />
        <div className="h-4 w-12 rounded bg-gray-100" />
      </div>
      {/* Price section */}
      <div className="pt-2">
        <div className="h-6 w-2/3 rounded bg-gray-100" />
      </div>
      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2 pt-2">
        <div className="h-8 rounded bg-gray-100" />
        <div className="h-8 rounded bg-gray-100" />
      </div>
    </div>
  );
}
