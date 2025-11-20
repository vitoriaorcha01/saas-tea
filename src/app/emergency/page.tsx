'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { 
  AlertCircle, 
  Shield,
  Heart,
  Phone,
  CheckCircle,
  XCircle,
  Lightbulb,
  Clock
} from 'lucide-react';

export default function EmergencyPage() {
  const { t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>('during');

  const emergencyContacts = [
    { name: 'SAMU', number: '192', type: 'Emergência Médica' },
    { name: 'Bombeiros', number: '193', type: 'Emergência Geral' },
    { name: 'Polícia', number: '190', type: 'Emergência Policial' },
  ];

  const duringCrisisSteps = [
    {
      title: 'Mantenha a calma',
      description: 'Respire fundo e mantenha sua voz baixa e calma',
      icon: <Heart className="w-6 h-6" />
    },
    {
      title: 'Ambiente seguro',
      description: 'Remova objetos perigosos e leve para local tranquilo',
      icon: <Shield className="w-6 h-6" />
    },
    {
      title: 'Reduza estímulos',
      description: 'Diminua luzes, sons e movimentos ao redor',
      icon: <Lightbulb className="w-6 h-6" />
    },
    {
      title: 'Não force contato',
      description: 'Evite contato visual ou físico forçado',
      icon: <XCircle className="w-6 h-6" />
    },
    {
      title: 'Ofereça conforto',
      description: 'Disponibilize objeto ou atividade de conforto',
      icon: <CheckCircle className="w-6 h-6" />
    },
    {
      title: 'Aguarde passar',
      description: 'Dê tempo e espaço, a crise vai passar',
      icon: <Clock className="w-6 h-6" />
    }
  ];

  const whatToAvoid = [
    'Gritar ou falar alto',
    'Fazer perguntas complexas',
    'Forçar contato físico',
    'Dar múltiplas instruções',
    'Criticar ou julgar',
    'Expor a situações públicas',
    'Ignorar sinais de desconforto',
    'Usar punições ou ameaças'
  ];

  const howToCalm = [
    'Use técnicas de respiração profunda',
    'Ofereça água ou lanche leve',
    'Permita movimento ou estimulação sensorial',
    'Use comunicação visual simples',
    'Mantenha rotina previsível',
    'Crie espaço de regulação sensorial',
    'Use objetos de conforto favoritos',
    'Fale em tom baixo e pausado'
  ];

  const safetyChecklist = [
    'Remover objetos cortantes ou perigosos',
    'Garantir que portas e janelas estejam seguras',
    'Afastar móveis com quinas',
    'Ter acesso rápido a medicações (se prescritas)',
    'Manter contatos de emergência acessíveis',
    'Conhecer rotas de saída seguras',
    'Ter kit de primeiros socorros disponível'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.emergency.title}</h1>
              <p className="text-xs text-gray-500">{t.emergency.subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Emergency Alert */}
        <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl p-6 md:p-8 text-white mb-8">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-12 h-12 flex-shrink-0" />
            <div className="flex-1">
              <h2 className="text-2xl font-bold mb-2">Protocolo de Emergência</h2>
              <p className="text-white/90 mb-4">
                Siga estas instruções passo a passo durante uma crise. Mantenha a calma - você está preparado para isso.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="px-6 py-3 bg-white text-red-600 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t.emergency.callHelp}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Emergency Contacts */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Contatos de Emergência</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {emergencyContacts.map((contact) => (
              <a
                key={contact.number}
                href={`tel:${contact.number}`}
                className="p-4 bg-gradient-to-br from-red-50 to-orange-50 rounded-xl border-2 border-red-200 hover:border-red-400 transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <Phone className="w-6 h-6 text-red-600" />
                  <p className="font-bold text-2xl text-gray-800">{contact.number}</p>
                </div>
                <p className="font-semibold text-gray-800">{contact.name}</p>
                <p className="text-sm text-gray-600">{contact.type}</p>
              </a>
            ))}
          </div>
        </div>

        {/* Section Tabs */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-3 pb-2">
            {[
              { id: 'during', label: t.emergency.duringCrisis, icon: <AlertCircle className="w-5 h-5" /> },
              { id: 'avoid', label: t.emergency.whatToAvoid, icon: <XCircle className="w-5 h-5" /> },
              { id: 'calm', label: t.emergency.howToCalm, icon: <Heart className="w-5 h-5" /> },
              { id: 'safety', label: t.emergency.safetyFirst, icon: <Shield className="w-5 h-5" /> }
            ].map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                  px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 flex items-center gap-2
                  ${activeSection === section.id
                    ? 'bg-gradient-to-r from-red-500 to-orange-500 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:shadow-md'
                  }
                `}
              >
                {section.icon}
                {section.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        {activeSection === 'during' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.emergency.duringCrisis}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {duringCrisisSteps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="absolute -top-3 -left-3 w-8 h-8 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6 h-full border-2 border-red-100">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-red-600 mb-4">
                      {step.icon}
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2">{step.title}</h4>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'avoid' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.emergency.whatToAvoid}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whatToAvoid.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-red-50 rounded-xl border-2 border-red-200">
                  <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'calm' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.emergency.howToCalm}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {howToCalm.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border-2 border-green-200">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSection === 'safety' && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">{t.emergency.safetyFirst}</h3>
            <div className="space-y-3">
              {safetyChecklist.map((item, index) => (
                <label key={index} className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border-2 border-blue-200 cursor-pointer hover:bg-blue-100 transition-colors">
                  <input type="checkbox" className="w-5 h-5 mt-0.5 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                  <span className="text-gray-800">{item}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-8 bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl p-6 md:p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Lembre-se</h3>
          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-6">
            Você está fazendo o melhor que pode. Cada situação é uma oportunidade de aprendizado. 
            Não hesite em buscar ajuda profissional quando necessário.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="px-6 py-3 bg-white text-purple-600 rounded-xl font-semibold hover:shadow-lg transition-all">
              Falar com Assistente
            </button>
            <button className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 transition-all">
              Modo Pausa
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
