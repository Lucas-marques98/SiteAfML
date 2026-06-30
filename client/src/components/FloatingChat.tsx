import React, { useState } from 'react';
import { MessageCircle, X, Bot, User } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: 'Seja bem-vindo à Busca Perfeita. Sou o seu Concierge Olfativo pessoal. Como posso auxiliar em sua jornada de descoberta hoje?' },
  ]);

  const faqs: FAQ[] = [
    {
      question: 'Como funciona o processo de compra?',
      answer: 'Nossa plataforma atua como uma curadoria especializada de alta confiança. Ao selecionar um item e clicar em "Comprar", você será redirecionado com segurança para o anúncio oficial do distribuidor homologado dentro do Mercado Livre, onde finalizará sua aquisição com proteção integral da plataforma.',
    },
    {
      question: 'Os perfumes recomendados são originais?',
      answer: 'Absolutamente. Filtramos criteriosamente as ofertas do mercado e recomendamos apenas anúncios de Lojas Oficiais e vendedores de elite (MercadoLíderes) com excelente reputação. Todos os produtos possuem garantia de autenticidade e são entregues lacrados.',
    },
    {
      question: 'Qual é o prazo de entrega?',
      answer: 'Como nossa curadoria prioriza anúncios na modalidade de envio "FULL", os produtos já estão armazenados em centros de distribuição nacionais do Mercado Livre. O envio é imediato, com prazos expressos de 24h a 72h úteis para a maior parte do país.',
    },
    {
      question: 'Como posso falar com o suporte?',
      answer: 'Para dúvidas sobre envio, rastreamento ou pagamento de pedidos efetuados, por favor utilize o chat com o vendedor em sua conta do Mercado Livre. Para sugestões, parcerias ou dúvidas sobre o nosso site, envie um e-mail para curadoria@buscaperfeita.com.',
    },
  ];

  const handleQuestionClick = (faq: FAQ) => {
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: faq.question },
      { sender: 'bot', text: faq.answer },
    ]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 to-violet-850 text-white shadow-xl shadow-violet-200/50 hover:scale-105 transition-all duration-300 focus:outline-none cursor-pointer"
        >
          {/* Notification Ping */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-purple-500 border-2 border-white"></span>
          </span>
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-card flex h-[480px] w-[340px] sm:w-[360px] flex-col rounded-2xl border border-slate-100 bg-white shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-violet-600 to-violet-800 p-4 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold tracking-tight">Concierge | Busca Perfeita</h3>
                <span className="text-[10px] text-violet-100 font-medium flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  Especialistas online
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
            {chatHistory.map((msg, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-2 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs ${
                    msg.sender === 'user'
                      ? 'bg-violet-600 text-white'
                      : 'bg-white border border-slate-200 text-slate-400'
                  }`}
                >
                  {msg.sender === 'user' ? <User size={12} /> : <Bot size={12} />}
                </div>
                <div
                  className={`rounded-2xl px-3.5 py-2 text-xs font-semibold leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-violet-600 text-white rounded-tr-none'
                      : 'bg-white text-slate-700 border border-slate-100/50 rounded-tl-none shadow-xs'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick FAQ Options */}
          <div className="border-t border-slate-100 p-3 bg-white space-y-2">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block mb-1">
              Dúvidas Frequentes:
            </span>
            <div className="flex flex-col gap-1 max-h-[110px] overflow-y-auto pb-1">
              {faqs.map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuestionClick(faq)}
                  className="rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-2 text-[11px] font-bold text-slate-600 hover:border-violet-200 hover:bg-violet-50/50 hover:text-violet-600 transition-all text-left block w-full truncate cursor-pointer"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

