import React from 'react';
import { Link } from 'wouter';
import { ShoppingBag, Instagram, Facebook, Youtube, ExternalLink, HelpCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contato" className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Column */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-violet-800 text-white shadow-md shadow-violet-950 transition-transform group-hover:scale-105">
                <ShoppingBag size={18} />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold tracking-tight text-white leading-tight">
                  Busca<span className="text-violet-400">Perfeita</span>
                </span>
                <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400">
                  Curadoria Premium
                </span>
              </div>
            </Link>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
              Curadoria especializada em perfumaria de nicho e importados de altíssima fidelidade. Facilitamos seu acesso às melhores ofertas de distribuidores homologados no Mercado Livre, com frete expresso e garantia total de procedência.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-violet-600 text-slate-400 hover:text-white transition-all">
                <Instagram size={16} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-violet-600 text-slate-400 hover:text-white transition-all">
                <Facebook size={16} />
              </a>
              <a href="#" className="h-9 w-9 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-violet-600 text-slate-400 hover:text-white transition-all">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 mb-4">Navegação</h3>
            <ul className="space-y-2">
              <li>
                <a href="#produtos" className="text-sm hover:text-violet-400 transition-colors">Produtos</a>
              </li>
              <li>
                <a href="#avaliacoes" className="text-sm hover:text-violet-400 transition-colors">Depoimentos</a>
              </li>
              <li>
                <Link href="/admin" className="text-sm hover:text-violet-400 transition-colors flex items-center gap-1">
                  Painel Admin <ExternalLink size={12} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Institutional / ML Disclaimer */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-200 mb-4">Parceria & Transparência</h3>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
              <strong>Divulgação de Afiliado:</strong> Como parceiros de afiliados do Mercado Livre, recomendamos as melhores ofertas e podemos receber comissões por vendas qualificadas originadas de nossos links promocionais, sem qualquer custo adicional para o comprador.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-purple-400 font-bold uppercase tracking-wider">
              <HelpCircle size={14} className="text-purple-400" />
              <span>Compra 100% Segura no ML</span>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-600 flex flex-col sm:flex-row justify-between gap-4">
          <p>© {new Date().getFullYear()} Busca Perfeita - Todos os direitos reservados.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Termos de Uso</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Política de Privacidade</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

