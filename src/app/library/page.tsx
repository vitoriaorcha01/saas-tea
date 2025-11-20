'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { 
  Heart, 
  Search,
  AlertCircle,
  CheckCircle,
  Shield,
  Lightbulb,
  ChevronRight,
  X
} from 'lucide-react';

interface Behavior {
  id: string;
  title: string;
  category: string;
  causes: string[];
  whatToDo: string[];
  howToPrevent: string[];
  warningSigns: string[];
}

export default function LibraryPage() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBehavior, setSelectedBehavior] = useState<Behavior | null>(null);

  const categories = [
    { id: 'all', label: 'Todos', color: 'from-gray-400 to-gray-600' },
    { id: 'crisis', label: 'Crises', color: 'from-red-400 to-pink-500' },
    { id: 'food', label: 'Alimentação', color: 'from-orange-400 to-yellow-500' },
    { id: 'sleep', label: 'Sono', color: 'from-blue-400 to-cyan-500' },
    { id: 'social', label: 'Social', color: 'from-purple-400 to-pink-500' },
    { id: 'sensory', label: 'Sensorial', color: 'from-green-400 to-emerald-500' },
  ];

  const behaviors: Behavior[] = [
    {
      id: '1',
      title: 'Crise no mercado',
      category: 'crisis',
      causes: [
        'Excesso de estímulos visuais e sonoros',
        'Luzes fluorescentes fortes',
        'Muitas pessoas no ambiente',
        'Mudança na rotina esperada'
      ],
      whatToDo: [
        'Leve a criança para um local mais calmo',
        'Use fones de ouvido com cancelamento de ruído',
        'Ofereça um objeto de conforto',
        'Mantenha a calma e fale em tom baixo',
        'Não force contato visual'
      ],
      howToPrevent: [
        'Escolha horários menos movimentados',
        'Prepare a criança antes de sair',
        'Use lista visual de compras',
        'Estabeleça tempo limite para a visita',
        'Leve lanches e brinquedos favoritos'
      ],
      warningSigns: [
        'Inquietação crescente',
        'Cobrir os ouvidos',
        'Evitar contato visual',
        'Movimentos repetitivos aumentados',
        'Verbalização de desconforto'
      ]
    },
    {
      id: '2',
      title: 'Recusa alimentar',
      category: 'food',
      causes: [
        'Sensibilidade a texturas',
        'Cores ou cheiros desconhecidos',
        'Mudança na apresentação do alimento',
        'Ansiedade ou estresse',
        'Rotina alimentar alterada'
      ],
      whatToDo: [
        'Não force a alimentação',
        'Ofereça alternativas conhecidas',
        'Mantenha o ambiente calmo',
        'Use pratos e talheres familiares',
        'Respeite o tempo da criança'
      ],
      howToPrevent: [
        'Introduza novos alimentos gradualmente',
        'Mantenha rotina de horários',
        'Apresente alimentos de forma visual',
        'Envolva a criança no preparo',
        'Use reforço positivo'
      ],
      warningSigns: [
        'Recusa persistente por mais de 3 dias',
        'Perda de peso',
        'Sinais de desidratação',
        'Irritabilidade extrema',
        'Regressão em alimentos aceitos'
      ]
    },
    {
      id: '3',
      title: 'Dificuldade para dormir',
      category: 'sleep',
      causes: [
        'Excesso de estímulos antes de dormir',
        'Mudança na rotina noturna',
        'Ansiedade ou preocupações',
        'Desconforto sensorial',
        'Ambiente inadequado'
      ],
      whatToDo: [
        'Mantenha o quarto escuro e silencioso',
        'Use técnicas de respiração',
        'Ofereça objeto de conforto',
        'Faça massagem relaxante',
        'Leia história calma'
      ],
      howToPrevent: [
        'Estabeleça rotina noturna consistente',
        'Evite telas 1h antes de dormir',
        'Mantenha temperatura agradável',
        'Use iluminação suave',
        'Crie ritual de despedida do dia'
      ],
      warningSigns: [
        'Insônia por mais de 3 noites',
        'Pesadelos frequentes',
        'Sonolência diurna excessiva',
        'Irritabilidade aumentada',
        'Regressão comportamental'
      ]
    },
    {
      id: '4',
      title: 'Agitação em ambientes novos',
      category: 'social',
      causes: [
        'Imprevisibilidade do ambiente',
        'Falta de familiaridade',
        'Excesso de pessoas desconhecidas',
        'Mudança na rotina',
        'Sobrecarga sensorial'
      ],
      whatToDo: [
        'Permita exploração gradual',
        'Mantenha-se próximo',
        'Ofereça pausas regulares',
        'Use comunicação visual',
        'Respeite o ritmo da criança'
      ],
      howToPrevent: [
        'Visite o local previamente',
        'Mostre fotos do ambiente',
        'Explique o que vai acontecer',
        'Leve objetos familiares',
        'Planeje rota de saída'
      ],
      warningSigns: [
        'Recusa total em entrar',
        'Choro intenso',
        'Comportamento agressivo',
        'Fuga ou tentativa de fuga',
        'Shutdown completo'
      ]
    },
    {
      id: '5',
      title: 'Sobrecarga sensorial',
      category: 'sensory',
      causes: [
        'Múltiplos estímulos simultâneos',
        'Sons altos ou agudos',
        'Luzes piscantes',
        'Texturas desconfortáveis',
        'Cheiros fortes'
      ],
      whatToDo: [
        'Remova do ambiente estimulante',
        'Ofereça espaço tranquilo',
        'Use técnicas de autorregulação',
        'Diminua estímulos gradualmente',
        'Respeite necessidade de isolamento'
      ],
      howToPrevent: [
        'Identifique gatilhos sensoriais',
        'Use ferramentas de regulação',
        'Planeje pausas sensoriais',
        'Crie espaço calmo em casa',
        'Ensine sinais de comunicação'
      ],
      warningSigns: [
        'Cobrir ouvidos ou olhos',
        'Movimentos de fuga',
        'Agressividade súbita',
        'Shutdown ou dissociação',
        'Vocalização de desconforto'
      ]
    }
  ];

  const filteredBehaviors = behaviors.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         b.causes.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || b.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.library.title}</h1>
              <p className="text-xs text-gray-500">{behaviors.length} comportamentos catalogados</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.library.search}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors bg-white shadow-md"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="mb-8 overflow-x-auto">
          <div className="flex gap-3 pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300
                  ${selectedCategory === category.id
                    ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                    : 'bg-white text-gray-700 hover:shadow-md'
                  }
                `}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Behaviors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBehaviors.map((behavior) => (
            <button
              key={behavior.id}
              onClick={() => setSelectedBehavior(behavior)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-800 flex-1">
                  {behavior.title}
                </h3>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {behavior.causes[0]}
              </p>
              <div className="flex items-center gap-2">
                <span className={`
                  px-3 py-1 rounded-full text-xs font-medium
                  bg-gradient-to-r ${categories.find(c => c.id === behavior.category)?.color}
                  text-white
                `}>
                  {categories.find(c => c.id === behavior.category)?.label}
                </span>
              </div>
            </button>
          ))}
        </div>

        {filteredBehaviors.length === 0 && (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Nenhum comportamento encontrado</p>
          </div>
        )}
      </main>

      {/* Behavior Detail Modal */}
      {selectedBehavior && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">{selectedBehavior.title}</h2>
              <button
                onClick={() => setSelectedBehavior(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Possible Causes */}
              <Section
                icon={<AlertCircle className="w-6 h-6" />}
                title={t.library.possibleCauses}
                items={selectedBehavior.causes}
                color="from-red-400 to-pink-500"
              />

              {/* What To Do */}
              <Section
                icon={<CheckCircle className="w-6 h-6" />}
                title={t.library.whatToDo}
                items={selectedBehavior.whatToDo}
                color="from-green-400 to-emerald-500"
              />

              {/* How To Prevent */}
              <Section
                icon={<Shield className="w-6 h-6" />}
                title={t.library.howToPrevent}
                items={selectedBehavior.howToPrevent}
                color="from-blue-400 to-cyan-500"
              />

              {/* Warning Signs */}
              <Section
                icon={<Lightbulb className="w-6 h-6" />}
                title={t.library.warningSign}
                items={selectedBehavior.warningSigns}
                color="from-yellow-400 to-orange-500"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ icon, title, items, color }: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  color: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} text-white flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
      </div>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-start gap-3 text-gray-700">
            <span className="text-purple-600 mt-1">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
