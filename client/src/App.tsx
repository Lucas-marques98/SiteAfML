import React from 'react';
import { Route, Switch, useLocation } from 'wouter';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingChat from './components/FloatingChat';
import Home from './pages/Home';
import ProductPage from './pages/ProductPage';
import Admin from './pages/Admin';

export default function App() {
  const [location] = useLocation();

  // Header and Footer appear on all pages EXCEPT /admin
  const isAdmin = location.startsWith('/admin');

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900 font-sans">
      {/* Conditionally render header */}
      {!isAdmin && <Header />}

      {/* Main content with routing switch */}
      <div className="flex-1">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/produto/:id" component={ProductPage} />
          <Route path="/admin" component={Admin} />
          <Route>
            {/* 404 Route */}
            <div className="flex min-h-[60vh] flex-col items-center justify-center text-center p-4">
              <h2 className="text-3xl font-extrabold text-gray-900">404 - Página Não Encontrada 🧐</h2>
              <p className="text-sm text-gray-500 mt-2">O link que você seguiu pode estar quebrado ou a página foi removida.</p>
              <a href="/" className="btn-gradient inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md mt-6">
                Voltar ao Início
              </a>
            </div>
          </Route>
        </Switch>
      </div>

      {/* Conditionally render footer and floating chat */}
      {!isAdmin && (
        <>
          <Footer />
          <FloatingChat />
        </>
      )}
    </div>
  );
}
