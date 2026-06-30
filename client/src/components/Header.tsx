import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Header() {
  const [location, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (location !== '/') {
      e.preventDefault();
      setLocation('/' + targetId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-navbar transition-all duration-300">
      <div className="mx-auto flex max-w-7xl h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-violet-600 to-violet-800 text-white shadow-md shadow-violet-100 transition-transform group-hover:scale-105">
              <ShoppingBag size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-gray-900 leading-tight">
                Busca<span className="text-violet-600">Perfeita</span>
              </span>
              <span className="text-[9px] font-bold tracking-widest uppercase text-purple-600">
                Curadoria Premium
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#produtos"
            onClick={(e) => handleNavClick(e, '#produtos')}
            className="text-sm font-bold text-gray-700 hover:text-violet-600 transition-colors"
          >
            Produtos
          </a>
          <a
            href="#avaliacoes"
            onClick={(e) => handleNavClick(e, '#avaliacoes')}
            className="text-sm font-bold text-gray-700 hover:text-violet-600 transition-colors"
          >
            Avaliações
          </a>
          <a
            href="#contato"
            onClick={(e) => handleNavClick(e, '#contato')}
            className="text-sm font-bold text-gray-700 hover:text-violet-600 transition-colors"
          >
            Contato
          </a>
        </nav>

        {/* CTA button desktop */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.mercadolivre.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl btn-gradient px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-100"
          >
            Ir para o ML
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden p-2 rounded-xl text-gray-700 hover:bg-violet-50 focus:outline-none"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-violet-100 bg-white/95 backdrop-blur-md px-4 py-4 space-y-3 animate-in slide-in-from-top duration-200">
          <a
            href="#produtos"
            onClick={(e) => handleNavClick(e, '#produtos')}
            className="block px-3 py-2 rounded-xl text-base font-bold text-gray-700 hover:bg-violet-50 hover:text-violet-600 transition-all"
          >
            Produtos
          </a>
          <a
            href="#avaliacoes"
            onClick={(e) => handleNavClick(e, '#avaliacoes')}
            className="block px-3 py-2 rounded-xl text-base font-bold text-gray-700 hover:bg-violet-50 hover:text-violet-600 transition-all"
          >
            Avaliações
          </a>
          <a
            href="#contato"
            onClick={(e) => handleNavClick(e, '#contato')}
            className="block px-3 py-2 rounded-xl text-base font-bold text-gray-700 hover:bg-violet-50 hover:text-violet-600 transition-all"
          >
            Contato
          </a>
          <div className="pt-2 border-t border-violet-100">
            <a
              href="https://www.mercadolivre.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-1.5 rounded-xl btn-gradient px-4 py-2.5 text-center text-sm font-bold text-white shadow-md"
            >
              Ir para o ML
              <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

