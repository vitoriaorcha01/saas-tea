'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useRef, useEffect } from 'react';
import { 
  MessageCircle, 
  Send,
  Sparkles,
  User,
  Bot,
  Loader2
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function AssistantPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: t.assistant.placeholder,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getAIResponse(input),
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const getAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('crise') || lowerQuery.includes('crisis')) {
      return 'Entendo que você está lidando com uma situação difícil. Durante uma crise, o mais importante é:\n\n1. Manter a calma e respirar fundo\n2. Levar a criança para um ambiente mais tranquilo\n3. Reduzir estímulos (luzes, sons)\n4. Oferecer um objeto de conforto\n5. Não forçar contato visual ou físico\n\nLembre-se: você está fazendo o seu melhor. A crise vai passar. Quer que eu te ajude com algo específico?';
    }
    
    if (lowerQuery.includes('comer') || lowerQuery.includes('alimentação') || lowerQuery.includes('food')) {
      return 'A recusa alimentar é comum em crianças autistas. Aqui estão algumas estratégias:\n\n1. Não force a alimentação\n2. Mantenha horários regulares\n3. Introduza novos alimentos gradualmente\n4. Use pratos coloridos e apresentação visual\n5. Envolva a criança no preparo\n\nCada criança tem seu tempo. Seja paciente e celebre pequenas vitórias. Posso te ajudar com mais alguma coisa?';
    }
    
    if (lowerQuery.includes('sono') || lowerQuery.includes('dormir') || lowerQuery.includes('sleep')) {
      return 'O sono é fundamental para o desenvolvimento. Para melhorar a rotina de sono:\n\n1. Estabeleça horários fixos\n2. Crie ritual noturno relaxante\n3. Evite telas 1h antes de dormir\n4. Mantenha quarto escuro e silencioso\n5. Use técnicas de respiração\n\nA consistência é a chave. Com o tempo, o corpo se adapta à rotina. Precisa de mais orientações?';
    }
    
    if (lowerQuery.includes('rotina') || lowerQuery.includes('routine')) {
      return 'Rotinas são essenciais para crianças autistas! Elas trazem previsibilidade e segurança. Dicas para criar uma boa rotina:\n\n1. Use recursos visuais (fotos, ícones)\n2. Mantenha horários consistentes\n3. Prepare a criança para mudanças\n4. Celebre conquistas\n5. Seja flexível quando necessário\n\nQuer ajuda para criar uma rotina específica?';
    }
    
    return 'Obrigado por compartilhar isso comigo. Estou aqui para te apoiar nessa jornada. Cada criança é única e cada dia é uma nova oportunidade de aprendizado.\n\nLembre-se: você não está sozinho. Respire, confie e siga em frente. Como posso te ajudar melhor hoje?';
  };

  const exampleQuestions = t.assistant.examples;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.assistant.title}</h1>
              <p className="text-xs text-gray-500">Sempre disponível para você</p>
            </div>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Message */}
          {messages.length === 1 && (
            <div className="mb-8">
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-8 text-white mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <Sparkles className="w-8 h-8" />
                  <h2 className="text-2xl font-bold">Olá! Sou o Assistente Selah.IA</h2>
                </div>
                <p className="text-white/90 mb-4">
                  Estou aqui para te apoiar, orientar e acolher em todos os momentos. 
                  Pode me perguntar sobre rotinas, comportamentos, crises, alimentação, sono e muito mais.
                </p>
                <p className="text-white/80 text-sm">
                  Lembre-se: você não está sozinho nessa jornada. 💙
                </p>
              </div>

              {/* Example Questions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {exampleQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInput(question)}
                    className="bg-white rounded-xl p-4 text-left hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                  >
                    <p className="text-sm text-gray-700 group-hover:text-purple-600 transition-colors">
                      {question}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div
                  className={`
                    max-w-[80%] rounded-2xl p-4
                    ${message.role === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                      : 'bg-white text-gray-800 shadow-md'
                    }
                  `}
                >
                  <p className="text-sm whitespace-pre-line">{message.content}</p>
                  <p className={`text-xs mt-2 ${message.role === 'user' ? 'text-white/70' : 'text-gray-500'}`}>
                    {message.timestamp.toLocaleTimeString()}
                  </p>
                </div>

                {message.role === 'user' && (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-md">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
                    <p className="text-sm text-gray-600">{t.assistant.thinking}</p>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>
      </main>

      {/* Input Area */}
      <div className="bg-white/80 backdrop-blur-sm border-t border-gray-200 sticky bottom-0">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t.assistant.placeholder}
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors disabled:opacity-50"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">{t.assistant.send}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
