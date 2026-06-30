import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Star,
  CheckCircle2,
  Package,
  Truck,
  Globe,
  Users,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL ?? '';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  const [, setLocation] = useLocation();
  const { id } = params;

  const [product, setProduct] = useState<Product | null>(null);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Scroll to top on id change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveImageIdx(0);
  }, [id]);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        // Fetch current product
        const resSingle = await fetch(`${API_URL}/api/products/${id}`);
        if (!resSingle.ok) {
          throw new Error('Product not found');
        }
        const dataSingle = await resSingle.ok ? await resSingle.json() : null;
        setProduct(dataSingle);

        // Fetch all products for related section
        const resAll = await fetch(`${API_URL}/api/products`);
        if (resAll.ok) {
          const dataAll = await resAll.json();
          setAllProducts(dataAll);
        }
      } catch (err) {
        console.error('Error loading product details:', err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-violet-500 border-t-transparent" />
          <span className="text-sm font-bold text-slate-500">Carregando curadoria...</span>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <h2 className="text-2xl font-extrabold text-slate-900">Produto não encontrado 😕</h2>
        <p className="text-sm text-slate-500 mt-2">O produto que você procura não existe ou foi removido de nossa curadoria.</p>
        <Link href="/" className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md mt-6">
          <ArrowLeft size={16} />
          Voltar para a Vitrine
        </Link>
      </div>
    );
  }

  const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];
  const hasMultipleImages = galleryImages.length > 1;

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1));
  };

  // Discount Math
  const discountPercent = product.discount || (product.original_price && product.original_price > product.price
    ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
    : 0);

  // Filter Related products (same brand or gender, excluding current product, limit 4)
  const related = allProducts
    .filter((p) => p.id !== product.id && (p.brand === product.brand || p.gender === product.gender))
    .slice(0, 4);

  // If we don't have enough, fill with others
  if (related.length < 4) {
    const ids = new Set(related.map((p) => p.id));
    const extra = allProducts.filter((p) => p.id !== product.id && !ids.has(p.id));
    related.push(...extra.slice(0, 4 - related.length));
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-violet-600 transition-colors">
            <ArrowLeft size={16} />
            Voltar para a vitrine
          </Link>
        </div>

        {/* Product Details Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xs mb-12">
          
          {/* Left Column: Image Gallery (6 cols) */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Main Image Container */}
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 group">
              <img
                src={galleryImages[activeImageIdx]}
                alt={product.name}
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-102"
              />

              {/* Navigation Arrows */}
              {hasMultipleImages && (
                <>
                  <button
                    onClick={handlePrevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-md text-slate-800 hover:bg-white hover:text-violet-600 transition-all cursor-pointer border border-slate-100"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={handleNextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-xl bg-white/90 shadow-md text-slate-800 hover:bg-white hover:text-violet-600 transition-all cursor-pointer border border-slate-100"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}

              {/* Discount Tag */}
              {discountPercent > 0 && (
                <div className="absolute top-4 left-4">
                  <span className="rounded-xl bg-rose-500 px-3 py-1.5 text-xs font-black uppercase text-white shadow-md tracking-wider">
                    -{discountPercent}% OFF
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Carousel */}
            {hasMultipleImages && (
              <div className="flex gap-2 overflow-x-auto py-1 scrollbar-thin">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square w-20 shrink-0 rounded-xl overflow-hidden border-2 bg-slate-50 transition-all cursor-pointer ${
                      activeImageIdx === idx ? 'border-violet-600 shadow-md shadow-violet-100' : 'border-slate-100 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumb ${idx}`} className="h-full w-full object-cover object-center" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Info Details (6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              {/* Brand & Stars */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-violet-600 bg-violet-50 px-3 py-1 rounded-lg">
                  {product.brand}
                </span>
                
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating || 5) ? 'fill-purple-500 text-purple-500' : 'text-slate-200'}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-extrabold text-slate-700">{product.rating || '5.0'}</span>
                  {product.sold_count && (
                    <span className="text-xs text-slate-400 font-bold border-l border-slate-150 pl-2">
                      {product.sold_count} adquiridos
                    </span>
                  )}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug mb-4">
                {product.name}
              </h1>

              {/* Badges Layout */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {product.gender === 'feminino' && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-pink-50 border border-pink-100 px-3 py-1.5 text-[10px] font-extrabold text-pink-700 uppercase tracking-wider">
                    <Users size={12} /> Gênero: Feminino
                  </span>
                )}
                {product.gender === 'masculino' && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-blue-50 border border-blue-100 px-3 py-1.5 text-[10px] font-extrabold text-blue-700 uppercase tracking-wider">
                    <Users size={12} /> Gênero: Masculino
                  </span>
                )}
                {product.gender === 'unissex' && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-violet-50 border border-violet-100 px-3 py-1.5 text-[10px] font-extrabold text-violet-700 uppercase tracking-wider">
                    <Users size={12} /> Gênero: Unissex
                  </span>
                )}
                
                {product.origin === 'brasil' ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 border border-emerald-100 px-3 py-1.5 text-[10px] font-extrabold text-emerald-700 tracking-wider">
                    <Globe size={12} /> Estoque Nacional (BR)
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-purple-50 border border-purple-100 px-3 py-1.5 text-[10px] font-extrabold text-purple-700 tracking-wider">
                    <Globe size={12} /> Envio Internacional
                  </span>
                )}

                {product.free_shipping && (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-violet-50 border border-violet-100 px-3 py-1.5 text-[10px] font-extrabold text-violet-700 tracking-wider">
                    <Truck size={12} /> Frete Grátis
                  </span>
                )}

                {product.in_stock === false ? (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 border border-slate-200 px-3 py-1.5 text-[10px] font-extrabold text-slate-500 tracking-wider">
                    <Package size={12} /> Indisponível
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 border border-emerald-100 px-3 py-1.5 text-[10px] font-extrabold text-emerald-700 tracking-wider">
                    <Package size={12} /> Em Estoque
                  </span>
                )}
              </div>

              {/* Price Block */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 mb-6">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Preço Recomendado</span>
                <div className="flex items-baseline gap-2 flex-wrap">
                  {product.original_price && product.original_price > product.price && (
                    <span className="text-sm font-bold text-slate-450 line-through">
                      R$ {product.original_price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </span>
                  )}
                  <span className="text-3xl font-black text-slate-900">
                    R$ {product.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </span>
                  {discountPercent > 0 && (
                    <span className="text-xs font-black text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded-lg">
                      Economize R$ {(product.original_price! - product.price).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 font-semibold mt-2">
                  * Disponível com opções de parcelamento sem juros direto no Mercado Livre (sujeito às regras vigentes no anúncio oficial do vendedor).
                </p>
              </div>

              {/* Features List */}
              {product.features && product.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Destaques do Produto</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {product.features.map((feat, index) => (
                      <li key={index} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                        <CheckCircle2 size={14} className="text-violet-600 fill-violet-50 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Checkout Action Button */}
            <div className="pt-4 border-t border-slate-100">
              {product.in_stock !== false ? (
                <a
                  href={product.affiliate_link || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient w-full flex items-center justify-center gap-2 rounded-2xl px-6 py-4 text-base font-bold text-white shadow-lg shadow-violet-200"
                >
                  <ShoppingCart size={18} />
                  Adquirir no Mercado Livre
                </a>
              ) : (
                <button
                  disabled
                  className="w-full flex items-center justify-center gap-2 rounded-2xl bg-slate-100 px-6 py-4 text-base font-bold text-slate-400 cursor-not-allowed border border-slate-200"
                >
                  Produto Temporariamente Esgotado
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Product Description */}
        {product.description && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xs mb-12">
            <h2 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-4 pb-2 border-b border-slate-100">
              Descrição Detalhada
            </h2>
            <p className="text-sm font-semibold text-slate-650 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>
        )}

        {/* Product Reviews */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xs mb-12">
          <h2 className="text-sm font-extrabold text-slate-400 uppercase tracking-widest mb-6 pb-2 border-b border-slate-100">
            Opiniões de Quem Já Comprou
          </h2>
          
          {product.reviews && product.reviews.length > 0 ? (
            <div className="space-y-6">
              {product.reviews.map((rev, index) => (
                <div key={index} className="border-b border-slate-100/50 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-violet-50 text-violet-600 border border-violet-100 flex items-center justify-center font-bold text-xs">
                        {rev.author?.charAt(0) || 'U'}
                      </div>
                      <span className="text-sm font-bold text-slate-800">{rev.author || 'Membro Verificado'}</span>
                      <CheckCircle2 size={13} className="text-emerald-500 fill-emerald-50" />
                    </div>
                    
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={12}
                          className={i < (rev.rating || 5) ? 'fill-purple-500 text-purple-500' : 'text-slate-200'}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-600 leading-relaxed pl-10">
                    {rev.text}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <p className="text-sm text-slate-400 font-semibold">Nenhum depoimento adicional cadastrado para esta recomendação.</p>
            </div>
          )}
        </div>

        {/* Related Products Grid */}
        {related.length > 0 && (
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight mb-6">Produtos Relacionados</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
