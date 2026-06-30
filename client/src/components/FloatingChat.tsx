import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
}

export default function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'bot' | 'user'; text: string }>>([
    { sender: 'bot', text: 'Olá! Sou o assistente virtual da Busca Perfeita. Como posso te ajudar hoje?' },
  ]);

  const faqs: FAQ[] = [
    {
      question: 'Como funciona a compra?',
      answer: 'Nós selecionamos as melhores ofertas e vendedores no Mercado Livre. Ao clicar em "Comprar", você será redirecionado com segurança para finalizar a transação diretamente no site ou aplicativo oficial do Mercado Livre.',
    },
    {
      question: 'Os perfumes são originais?',
      answer: 'Sim! Filtramos apenas anúncios de lojas oficiais e vendedores de reputação máxima (MercadoLíderes) com entrega FULL. Todos os produtos são originais e lacrados.',
    },
    {
      question: 'Qual o prazo de entrega?',
      answer: 'Como priorizamos anúncios "FULL", o estoque já está no Brasil e o envio é imediato. A entrega costuma ocorrer em 1 a 3 dias úteis na maior parte do país.',
    },
    {
      question: 'Como falar com o suporte?',
      answer: 'Para dúvidas sobre compras feitas, use o painel de compras do Mercado Livre. Para falar conosco sobre parcerias ou dúvidas do site, envie um e-mail para contato@buscaperfeita.com.',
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
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl shadow-blue-300 hover:scale-105 transition-all duration-300 focus:outline-none cursor-pointer"
        >
          {/* Notification Ping */}
          <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-rose-500 border-2 border-white"></span>
          </span>
          <MessageCircle size={26} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-card flex h-[480px] w-[340px] sm:w-[360px] flex-col rounded-2xl border border-gray-100 bg-white shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300">
          
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 p-4 text-white">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="text-sm font-extrabold">Suporte Busca Perfeita</h3>
                <span className="text-[10px] text-blue-100 font-semibold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
                  Online agora
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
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
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-500'
                  }`}
                >
                  {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div
                  className={`rounded-2xl px-3.5 py-2 text-xs font-medium leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-tr-none'
                      : 'bg-white text-gray-700 border border-gray-100 rounded-tl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick FAQ Options */}
          <div className="border-t border-gray-100 p-3 bg-white space-y-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">
              Perguntas Frequentes:
            </span>
            <div className="flex flex-wrap gap-1.5 max-h-[110px] overflow-y-auto pb-1">
              {faqs.map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuestionClick(faq)}
                  className="rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-[11px] font-bold text-gray-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 transition-all text-left block w-full truncate cursor-pointer"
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
