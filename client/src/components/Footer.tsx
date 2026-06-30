import React from 'react';
import { Link } from 'wouter';
import { ShoppingBag, Instagram, Facebook, Youtube, ExternalLink, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-900 transition-transform group-hover:scale-105">
                <ShoppingBag size={20} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-white">
                  Busca Perfeita
                </span>
                <span className="text-[9px] -mt-1 font-semibold tracking-wider uppercase text-blue-400">
                  Sua loja de afiliados profissional
                </span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm">
              Encontre perfumes árabes importados originais com a garantia de entrega e proteção do Mercado Livre. Selecionamos apenas os melhores vendedores com entrega FULL e reputação máxima.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="h-9 w-9 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-blue-600 text-gray-400 hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-blue-600 text-gray-400 hover:text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-gray-800 flex items-center justify-center hover:bg-blue-600 text-gray-400 hover:text-white transition-all">
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <a href="#produtos" className="text-sm hover:text-blue-400 transition-colors">Produtos</a>
              </li>
              <li>
                <a href="#avaliacoes" className="text-sm hover:text-blue-400 transition-colors">Avaliações dos Clientes</a>
              </li>
              <li>
                <Link href="/admin" className="text-sm hover:text-blue-400 transition-colors flex items-center gap-1">
                  Painel Admin <ExternalLink size={12} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional / ML Disclaimer */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Informações</h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              Divulgação de Afiliado: Como afiliado do Mercado Livre, podemos receber comissões por compras qualificadas efetuadas através de nossos links promocionais, sem nenhum custo adicional para você.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-blue-400 font-semibold">
              <HelpCircle size={14} />
              <span>Compra 100% Segura no ML</span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 flex flex-col sm:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} Busca Perfeita - Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
