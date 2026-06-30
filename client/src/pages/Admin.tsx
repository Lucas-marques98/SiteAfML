import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Product } from '../types';
import {
  Lock,
  Plus,
  Search,
  Eye,
  Edit2,
  Trash2,
  Image as ImageIcon,
  Check,
  X,
  Star,
  ArrowUp,
  ArrowDown,
  LogOut,
  Sparkles,
  Layers,
  Database,
  EyeOff,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL ?? '';

export default function Admin() {
  const [, setLocation] = useLocation();

  // Auth States
  const [secretKey, setSecretKey] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Partial<Product> | null>(null);
  
  // Image URL Input State in Modal
  const [newImageUrl, setNewImageUrl] = useState('');
  // Feature Input State in Modal
  const [newFeature, setNewFeature] = useState('');

  // Auto Login Check
  useEffect(() => {
    const savedKey = localStorage.getItem('afiml_secret_key');
    if (savedKey) {
      setSecretKey(savedKey);
      setIsLoggedIn(true);
    }
  }, []);

  // Fetch Products (sending secret key to retrieve all including inactive)
  const fetchProducts = async (key: string) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/products`, {
        headers: {
          'X-API-Secret': key,
        },
      });
      if (res.status === 401 || res.status === 403) {
        showToast('Chave secreta inválida', 'error');
        localStorage.removeItem('afiml_secret_key');
        setIsLoggedIn(false);
        return;
      }
      if (!res.ok) {
        throw new Error('Falha ao buscar produtos');
      }
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error(err);
      showToast('Erro de rede ao carregar produtos', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isLoggedIn && secretKey) {
      fetchProducts(secretKey);
    }
  }, [isLoggedIn, secretKey]);

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretKey.trim()) {
      showToast('Por favor, insira uma chave secreta', 'error');
      return;
    }
    localStorage.setItem('afiml_secret_key', secretKey);
    setIsLoggedIn(true);
    showToast('Login realizado com sucesso', 'success');
  };

  const handleLogout = () => {
    localStorage.removeItem('afiml_secret_key');
    setIsLoggedIn(false);
    setProducts([]);
    setSecretKey('');
    showToast('Logout realizado', 'success');
  };

  // Delete Action
  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;

    try {
      const res = await fetch(`${API_URL}/api/products/${id}`, {
        method: 'DELETE',
        headers: {
          'X-API-Secret': secretKey,
        },
      });

      if (res.ok) {
        showToast('Produto excluído com sucesso');
        setProducts((prev) => prev.filter((p) => p.id !== id));
      } else {
        const errorData = await res.json();
        showToast(errorData.error || 'Erro ao excluir o produto', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Erro de conexão ao excluir', 'error');
    }
  };

  // Open modal for editing
  const openEditModal = (product: Product) => {
    setCurrentProduct({
      ...product,
      images: product.images || [product.image],
      features: product.features || [],
    });
    setNewImageUrl('');
    setNewFeature('');
    setIsModalOpen(true);
  };

  // Open modal for new product
  const openAddModal = () => {
    setCurrentProduct({
      id: '',
      name: '',
      brand: '',
      price: 0,
      original_price: undefined,
      discount: undefined,
      image: '',
      images: [],
      description: '',
      features: [],
      affiliate_link: '',
      badge: '',
      sold_count: '',
      rating: 5,
      gender: 'unissex',
      origin: 'brasil',
      free_shipping: false,
      is_best_seller: false,
      is_new: false,
      in_stock: true,
      active: true,
      source_url: '',
    });
    setNewImageUrl('');
    setNewFeature('');
    setIsModalOpen(true);
  };

  // Handle Form changes
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    let finalValue: any = value;

    if (type === 'number') {
      finalValue = value === '' ? undefined : parseFloat(value);
    } else if (type === 'checkbox') {
      finalValue = (e.target as HTMLInputElement).checked;
    }

    setCurrentProduct((prev) => ({
      ...prev,
      [name]: finalValue,
    }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setCurrentProduct((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  // Manage Images inside Modal
  const addImageUrl = () => {
    if (!newImageUrl.trim()) return;
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const imgs = prev.images || [];
      const updatedImgs = [...imgs, newImageUrl.trim()];
      return {
        ...prev,
        images: updatedImgs,
        image: prev.image || newImageUrl.trim(), // set cover if empty
      };
    });
    setNewImageUrl('');
  };

  const removeImage = (index: number) => {
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const imgs = prev.images || [];
      const updatedImgs = imgs.filter((_, i) => i !== index);
      // Determine new cover image if we removed the active cover
      let cover = prev.image;
      if (cover === imgs[index]) {
        cover = updatedImgs[0] || '';
      }
      return {
        ...prev,
        images: updatedImgs,
        image: cover,
      };
    });
  };

  const setCoverImage = (index: number) => {
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const imgs = prev.images || [];
      return {
        ...prev,
        image: imgs[index],
      };
    });
    showToast('Imagem de capa definida!');
  };

  const moveImage = (index: number, direction: 'up' | 'down') => {
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const imgs = [...(prev.images || [])];
      if (direction === 'up' && index > 0) {
        const temp = imgs[index];
        imgs[index] = imgs[index - 1];
        imgs[index - 1] = temp;
      } else if (direction === 'down' && index < imgs.length - 1) {
        const temp = imgs[index];
        imgs[index] = imgs[index + 1];
        imgs[index + 1] = temp;
      }
      return {
        ...prev,
        images: imgs,
      };
    });
  };

  // Manage Features inside Modal
  const addFeature = () => {
    if (!newFeature.trim()) return;
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const feats = prev.features || [];
      return {
        ...prev,
        features: [...feats, newFeature.trim()],
      };
    });
    setNewFeature('');
  };

  const removeFeature = (index: number) => {
    setCurrentProduct((prev) => {
      if (!prev) return prev;
      const feats = prev.features || [];
      return {
        ...prev,
        features: feats.filter((_, i) => i !== index),
      };
    });
  };

  // Submit Modal Data
  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct || !currentProduct.id || !currentProduct.name || !currentProduct.price) {
      showToast('Preencha os campos obrigatórios (ID, Nome, Preço)', 'error');
      return;
    }

    // fallback cover image if empty
    let finalCover = currentProduct.image;
    if (!finalCover && currentProduct.images && currentProduct.images.length > 0) {
      finalCover = currentProduct.images[0];
    }

    const payload = {
      ...currentProduct,
      image: finalCover,
    };

    try {
      const res = await fetch(`${API_URL}/api/products`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-API-Secret': secretKey,
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        showToast('Produto salvo com sucesso!');
        setIsModalOpen(false);
        fetchProducts(secretKey);
      } else {
        const errorData = await res.json();
        showToast(errorData.error || 'Erro ao salvar produto', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Erro de rede ao salvar', 'error');
    }
  };

  // Search filter
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Statistics
  const totalCount = products.length;
  const activeCount = products.filter((p) => p.active !== false).length;
  const inactiveCount = totalCount - activeCount;

  // Login view if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
        <div className="glass-card w-full max-w-md rounded-3xl p-8 bg-white border border-gray-100 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-violet-100/50 blur-2xl" />
          
          <div className="flex flex-col items-center mb-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-lg shadow-violet-200 mb-4">
              <Lock size={22} />
            </div>
            <h1 className="text-2xl font-black text-gray-900 tracking-tight">Acesso ao Painel Admin</h1>
            <p className="text-xs text-gray-500 font-semibold mt-1">Busca Perfeita - Loja de Afiliados</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="secretKey" className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                Chave Secreta da API (X-API-Secret)
              </label>
              <input
                id="secretKey"
                type="password"
                placeholder="Insira a chave secreta de ambiente"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-800 placeholder-gray-400 focus:border-violet-300 focus:bg-white focus:outline-none transition-all"
              />
            </div>

            <button
              type="submit"
              className="btn-gradient w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-100 cursor-pointer"
            >
              Entrar no Painel
            </button>
          </form>
        </div>
        
        {/* Toast alerts inside login screen */}
        {toast && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
            <div className={`rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg flex items-center gap-2 ${
              toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
            }`}>
              {toast.message}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Panel */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white rounded-3xl p-6 border border-gray-100 shadow-xs mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-600 text-white shadow-md">
              <Database size={22} />
            </div>
            <div>
              <h1 className="text-xl font-black text-gray-900 tracking-tight">Painel de Administração</h1>
              <p className="text-xs text-gray-400 font-semibold">Gerencie seus links de afiliados e produtos.</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full sm:w-auto">
            <button
              onClick={openAddModal}
              className="btn-gradient flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
            >
              <Plus size={15} />
              Novo Produto
            </button>
            
            <button
              onClick={() => setLocation('/')}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
            >
              <Eye size={15} />
              Ver Vitrine
            </button>

            <button
              onClick={handleLogout}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 cursor-pointer"
            >
              <LogOut size={15} />
              Sair
            </button>
          </div>
        </div>

        {/* Stats Dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total de Itens</span>
              <h3 className="text-2xl font-black text-gray-900 mt-1">{totalCount}</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center">
              <Layers size={18} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Ativos (Na Loja)</span>
              <h3 className="text-2xl font-black text-gray-900 mt-1">{activeCount}</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Check size={18} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Ocultos</span>
              <h3 className="text-2xl font-black text-gray-900 mt-1">{inactiveCount}</h3>
            </div>
            <div className="h-10 w-10 rounded-xl bg-gray-100 text-gray-500 flex items-center justify-center">
              <EyeOff size={18} />
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-xs mb-6 flex items-center gap-3">
          <Search size={18} className="text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Pesquisar produto pelo nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-transparent border-0 p-0 text-sm font-semibold text-gray-800 focus:outline-none placeholder-gray-400"
          />
        </div>

        {/* Table of Products */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xs overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="h-8 w-8 animate-spin rounded-full border-4 border-violet-500 border-t-transparent mx-auto mb-3" />
              <p className="text-sm font-semibold text-gray-500">Buscando catálogo no banco...</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                    <th className="p-4 w-20">Foto</th>
                    <th className="p-4">Produto / Marca</th>
                    <th className="p-4 w-32">Preço (Desc.)</th>
                    <th className="p-4">Badges</th>
                    <th className="p-4 w-28">Status</th>
                    <th className="p-4 w-36 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((item) => {
                    const pct = item.discount || (item.original_price && item.original_price > item.price
                      ? Math.round(((item.original_price - item.price) / item.original_price) * 100)
                      : 0);

                    return (
                      <tr key={item.id} className="hover:bg-gray-50/30 text-xs font-semibold text-gray-700">
                        {/* Thumbnail */}
                        <td className="p-4">
                          <div className="relative h-12 w-12 rounded-lg overflow-hidden bg-gray-50 border border-gray-100 shrink-0">
                            <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                            {item.images && item.images.length > 1 && (
                              <span className="absolute bottom-1 right-1 bg-black/75 px-1.5 py-0.5 rounded text-[8px] font-extrabold text-white">
                                {item.images.length}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Name & Brand */}
                        <td className="p-4">
                          <div className="max-w-xs sm:max-w-md">
                            <span className="font-extrabold text-gray-900 block truncate">{item.name}</span>
                            <span className="text-[10px] font-bold text-gray-400 block uppercase mt-0.5">{item.brand}</span>
                          </div>
                        </td>

                        {/* Price */}
                        <td className="p-4">
                          <div>
                            <span className="font-extrabold text-gray-900 block">
                              R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                            </span>
                            {pct > 0 && (
                              <span className="text-[10px] text-red-500 font-extrabold">
                                -{pct}% OFF
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Badges list */}
                        <td className="p-4">
                          <div className="flex flex-wrap gap-1 max-w-xs">
                            <span className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                              item.gender === 'feminino' ? 'bg-pink-50 text-pink-700' :
                              item.gender === 'masculino' ? 'bg-blue-50 text-blue-700' : 'bg-purple-50 text-purple-700'
                            }`}>
                              {item.gender}
                            </span>
                            
                            {item.free_shipping && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[9px] font-extrabold">
                                Frete
                              </span>
                            )}
                            
                            {item.is_best_seller && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[9px] font-extrabold">
                                Best
                              </span>
                            )}
                            
                            {item.is_new && (
                              <span className="px-1.5 py-0.5 rounded bg-sky-50 text-sky-700 text-[9px] font-extrabold">
                                New
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Status (Active) */}
                        <td className="p-4">
                          {item.active !== false ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700 border border-emerald-100">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                              Visível
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-500 border border-gray-200">
                              <span className="h-1.5 w-1.5 rounded-full bg-gray-400" />
                              Oculto
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <a
                              href={`/produto/${item.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-violet-600 transition-colors"
                              title="Visualizar"
                            >
                              <Eye size={14} />
                            </a>
                            <button
                              onClick={() => openEditModal(item)}
                              className="p-2 rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-amber-600 transition-colors cursor-pointer"
                              title="Editar"
                            >
                              <Edit2 size={14} />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
                              className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                              title="Deletar"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-12 text-center text-gray-400 font-semibold">
              Nenhum produto cadastrado no momento.
            </div>
          )}
        </div>

      </div>

      {/* MODAL Cadastro/Edição */}
      {isModalOpen && currentProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="relative bg-white rounded-3xl w-full max-w-4xl border border-gray-100 shadow-2xl p-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
              <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <Sparkles size={20} className="text-violet-600" />
                {currentProduct.id ? 'Editar Produto' : 'Cadastrar Novo Produto'}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveProduct} className="space-y-6">
              
              {/* Image Manager Row */}
              <div className="border border-gray-100 bg-gray-50/50 rounded-2xl p-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
                  <ImageIcon size={14} /> Gerenciador de Imagens
                </h3>
                
                {/* Add new image url input */}
                <div className="flex gap-2 mb-4">
                  <input
                    type="text"
                    placeholder="Cole a URL de uma nova imagem..."
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    className="flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                  <button
                    type="button"
                    onClick={addImageUrl}
                    className="btn-gradient rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
                  >
                    Adicionar URL
                  </button>
                </div>

                {/* Thumbnails grid */}
                {(currentProduct.images || []).length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {(currentProduct.images || []).map((img, idx) => {
                      const isCover = currentProduct.image === img;
                      return (
                        <div
                          key={idx}
                          className={`relative aspect-square rounded-xl overflow-hidden bg-white border-2 transition-all p-1 flex flex-col justify-between ${
                            isCover ? 'border-violet-600 shadow-md shadow-violet-100' : 'border-gray-100'
                          }`}
                        >
                          <img src={img} alt={`Thumb ${idx}`} className="h-full w-full object-cover rounded-lg" />
                          
                          {/* Image Overlays */}
                          <div className="absolute inset-x-1 bottom-1 flex justify-between gap-0.5 bg-black/40 backdrop-blur-xs p-1 rounded-lg">
                            <button
                              type="button"
                              onClick={() => setCoverImage(idx)}
                              className={`p-1 rounded text-white transition-colors cursor-pointer ${
                                isCover ? 'text-amber-400' : 'hover:text-amber-400'
                              }`}
                              title="Definir como Principal"
                            >
                              <Star size={10} className={isCover ? 'fill-amber-400' : ''} />
                            </button>
                            <div className="flex gap-0.5">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveImage(idx, 'up')}
                                className="p-1 rounded text-white hover:text-violet-400 disabled:opacity-30 disabled:hover:text-white cursor-pointer"
                              >
                                <ArrowUp size={10} />
                              </button>
                              <button
                                type="button"
                                disabled={idx === (currentProduct.images || []).length - 1}
                                onClick={() => moveImage(idx, 'down')}
                                className="p-1 rounded text-white hover:text-violet-400 disabled:opacity-30 disabled:hover:text-white cursor-pointer"
                              >
                                <ArrowDown size={10} />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="p-1 rounded text-white hover:text-rose-400 cursor-pointer"
                              title="Remover"
                            >
                              <X size={10} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-center py-4 text-xs text-gray-400 font-semibold">Nenhuma imagem adicionada ainda. Insira URLs acima.</p>
                )}
              </div>

              {/* Input Fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* ID */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    ID do Produto (Mercado Livre) *
                  </label>
                  <input
                    type="text"
                    name="id"
                    placeholder="Ex: MLB452796123"
                    disabled={!!currentProduct.image && products.some((p) => p.id === currentProduct.id)}
                    value={currentProduct.id}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300 disabled:bg-gray-100"
                  />
                </div>

                {/* Name */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Nome do Produto *
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Nome completo do item"
                    value={currentProduct.name}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Brand */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Marca
                  </label>
                  <input
                    type="text"
                    name="brand"
                    placeholder="Ex: Lattafa, Armaf, Dior"
                    value={currentProduct.brand}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Preço de Venda (R$) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="price"
                    value={currentProduct.price}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Original Price */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Preço Original (Risco)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="original_price"
                    value={currentProduct.original_price || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Discount override */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Desconto Manual (%)
                  </label>
                  <input
                    type="number"
                    name="discount"
                    placeholder="Deixe em branco p/ calcular"
                    value={currentProduct.discount || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Affiliate Link */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Link de Afiliado (Mercado Livre)
                  </label>
                  <input
                    type="text"
                    name="affiliate_link"
                    placeholder="https://mercadolivre.com/sec/..."
                    value={currentProduct.affiliate_link || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Source URL */}
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Link da Fonte / Origem (source_url)
                  </label>
                  <input
                    type="text"
                    name="source_url"
                    placeholder="https://mercadolivre.com.br/..."
                    value={currentProduct.source_url || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Badge area info */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Badge de Texto (opcional)
                  </label>
                  <input
                    type="text"
                    name="badge"
                    placeholder="Ex: Lançamento"
                    value={currentProduct.badge || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Sold Count */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Qtde Vendida (Ex: 100+)
                  </label>
                  <input
                    type="text"
                    name="sold_count"
                    placeholder="Ex: 50+, 200+"
                    value={currentProduct.sold_count || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Select Gênero */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Gênero
                  </label>
                  <select
                    name="gender"
                    value={currentProduct.gender || 'unissex'}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-violet-300"
                  >
                    <option value="feminino">Feminino</option>
                    <option value="masculino">Masculino</option>
                    <option value="unissex">Unissex</option>
                  </select>
                </div>

                {/* Select Origem */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Origem
                  </label>
                  <select
                    name="origin"
                    value={currentProduct.origin || 'brasil'}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-violet-300"
                  >
                    <option value="brasil">Brasil 🇧🇷</option>
                    <option value="internacional">Internacional 🌎</option>
                  </select>
                </div>

                {/* Rating score */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Avaliação (0.0 a 5.0)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    name="rating"
                    value={currentProduct.rating || 5}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Mercado Livre Item ID link */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    ID Interno ML (ml_item_id)
                  </label>
                  <input
                    type="text"
                    name="ml_item_id"
                    placeholder="MLB..."
                    value={currentProduct.ml_item_id || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                </div>

                {/* Frete Type text */}
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                    Tipo de Frete (frete)
                  </label>
                  <select
                    name="frete"
                    value={currentProduct.frete || ''}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-xs font-semibold text-gray-800 focus:outline-none focus:border-violet-300"
                  >
                    <option value="">Nenhum / Comum</option>
                    <option value="full">Full (Rápido) ⚡</option>
                  </select>
                </div>
              </div>

              {/* Checklist Row */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!currentProduct.free_shipping}
                    onChange={(e) => handleCheckboxChange('free_shipping', e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500 h-4 w-4"
                  />
                  Frete Grátis ✈️
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!currentProduct.is_best_seller}
                    onChange={(e) => handleCheckboxChange('is_best_seller', e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500 h-4 w-4"
                  />
                  Mais Vendido 🔥
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!currentProduct.is_new}
                    onChange={(e) => handleCheckboxChange('is_new', e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500 h-4 w-4"
                  />
                  Novidade ✨
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProduct.in_stock !== false}
                    onChange={(e) => handleCheckboxChange('in_stock', e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500 h-4 w-4"
                  />
                  Em Estoque 📦
                </label>

                <label className="flex items-center gap-2 text-xs font-bold text-gray-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProduct.active !== false}
                    onChange={(e) => handleCheckboxChange('active', e.target.checked)}
                    className="rounded text-violet-600 focus:ring-violet-500 h-4 w-4"
                  />
                  Visível na loja 👁️
                </label>
              </div>

              {/* Features Input List */}
              <div className="border border-gray-100 bg-gray-50/50 rounded-2xl p-4">
                <h3 className="text-xs font-black uppercase tracking-wider text-gray-400 mb-3">
                  Características (Features)
                </h3>
                
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Ex: Longa Duração 12h, Notas de Âmbar..."
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    className="flex-1 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                  />
                  <button
                    type="button"
                    onClick={addFeature}
                    className="btn-gradient rounded-xl px-4 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
                  >
                    Adicionar
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(currentProduct.features || []).map((feat, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 rounded-lg bg-white border border-gray-200 px-2.5 py-1 text-xs font-bold text-gray-600 shadow-sm"
                    >
                      {feat}
                      <button
                        type="button"
                        onClick={() => removeFeature(idx)}
                        className="text-gray-400 hover:text-rose-600 font-extrabold cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-black uppercase tracking-wider text-gray-400 mb-1.5">
                  Descrição Completa
                </label>
                <textarea
                  name="description"
                  rows={4}
                  placeholder="Insira detalhes olfativos, pirâmide olfativa..."
                  value={currentProduct.description || ''}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-800 placeholder-gray-400 focus:outline-none focus:border-violet-300"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="btn-gradient rounded-xl px-5 py-2.5 text-xs font-bold text-white shadow-md cursor-pointer"
                >
                  Salvar Produto
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Floating toast alert */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
          <div className={`rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-lg flex items-center gap-2 ${
            toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
          }`}>
            {toast.type === 'success' ? <Check size={14} /> : <X size={14} />}
            {toast.message}
          </div>
        </div>
      )}

    </div>
  );
}
