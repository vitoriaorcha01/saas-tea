'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { 
  Baby, 
  Gamepad2,
  Timer,
  Wind,
  BookOpen,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Star,
  Circle,
  Square,
  Triangle
} from 'lucide-react';

export default function KidsPage() {
  const { t } = useLanguage();
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [timerMinutes, setTimerMinutes] = useState(5);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [breathingActive, setBreathingActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [score, setScore] = useState(0);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && (timerMinutes > 0 || timerSeconds > 0)) {
      interval = setInterval(() => {
        if (timerSeconds === 0) {
          if (timerMinutes === 0) {
            setIsTimerRunning(false);
            // Play sound or notification
          } else {
            setTimerMinutes(timerMinutes - 1);
            setTimerSeconds(59);
          }
        } else {
          setTimerSeconds(timerSeconds - 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerMinutes, timerSeconds]);

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimerMinutes(5);
    setTimerSeconds(0);
  };

  const sensoryGames = [
    {
      id: 'colors',
      title: 'Encontre as Cores',
      description: 'Toque nas cores corretas',
      icon: <Circle className="w-8 h-8" />,
      color: 'from-red-400 to-pink-500'
    },
    {
      id: 'shapes',
      title: 'Formas Divertidas',
      description: 'Combine as formas',
      icon: <Square className="w-8 h-8" />,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      id: 'sounds',
      title: 'Sons da Natureza',
      description: 'Ouça e identifique',
      icon: <Volume2 className="w-8 h-8" />,
      color: 'from-green-400 to-emerald-500'
    },
    {
      id: 'patterns',
      title: 'Padrões Mágicos',
      description: 'Complete o padrão',
      icon: <Star className="w-8 h-8" />,
      color: 'from-purple-400 to-pink-500'
    }
  ];

  const calmStories = [
    {
      id: '1',
      title: 'A Nuvem Feliz',
      duration: '5 min',
      image: '☁️'
    },
    {
      id: '2',
      title: 'O Jardim Secreto',
      duration: '7 min',
      image: '🌸'
    },
    {
      id: '3',
      title: 'Estrelas Brilhantes',
      duration: '6 min',
      image: '⭐'
    },
    {
      id: '4',
      title: 'O Amigo Coelho',
      duration: '8 min',
      image: '🐰'
    }
  ];

  const ColorGame = () => {
    const colors = [
      { name: 'Vermelho', color: 'bg-red-500', id: 'red' },
      { name: 'Azul', color: 'bg-blue-500', id: 'blue' },
      { name: 'Verde', color: 'bg-green-500', id: 'green' },
      { name: 'Amarelo', color: 'bg-yellow-500', id: 'yellow' },
      { name: 'Rosa', color: 'bg-pink-500', id: 'pink' },
      { name: 'Roxo', color: 'bg-purple-500', id: 'purple' }
    ];

    return (
      <div className="bg-white rounded-3xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-800">Encontre as Cores! 🎨</h3>
          <div className="flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-500" />
            <span className="text-2xl font-bold text-gray-800">{score}</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setScore(score + 1)}
              className={`${color.color} h-32 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center`}
            >
              <span className="text-white text-2xl font-bold drop-shadow-lg">{color.name}</span>
            </button>
          ))}
        </div>
        <button
          onClick={() => {
            setActiveGame(null);
            setScore(0);
          }}
          className="mt-6 w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
        >
          Voltar aos Jogos
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-500 to-orange-600 flex items-center justify-center">
              <Baby className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.kids.title}</h1>
              <p className="text-xs text-gray-500">Diversão e aprendizado</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-8 text-white mb-8 text-center">
          <div className="text-6xl mb-4">🎈</div>
          <h2 className="text-3xl font-bold mb-2">Bem-vindo ao Selah Kids!</h2>
          <p className="text-lg text-white/90">Um espaço especial para você se divertir e relaxar</p>
        </div>

        {activeGame === 'colors' ? (
          <ColorGame />
        ) : (
          <>
            {/* Sensory Games */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Gamepad2 className="w-7 h-7" />
                {t.kids.games}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {sensoryGames.map((game) => (
                  <button
                    key={game.id}
                    onClick={() => setActiveGame(game.id)}
                    className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 group"
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center text-white`}>
                      {game.icon}
                    </div>
                    <h4 className="font-bold text-gray-800 mb-2 text-lg">{game.title}</h4>
                    <p className="text-sm text-gray-600">{game.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Timer */}
            <div className="mb-8 bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Timer className="w-7 h-7" />
                {t.kids.timer}
              </h3>
              <div className="text-center">
                <div className="relative w-64 h-64 mx-auto mb-6">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="128"
                      cy="128"
                      r="120"
                      stroke="#e5e7eb"
                      strokeWidth="16"
                      fill="none"
                    />
                    <circle
                      cx="128"
                      cy="128"
                      r="120"
                      stroke="url(#gradient)"
                      strokeWidth="16"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 120}`}
                      strokeDashoffset={`${2 * Math.PI * 120 * (1 - ((timerMinutes * 60 + timerSeconds) / 300))}`}
                      strokeLinecap="round"
                      className="transition-all duration-1000"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#f59e0b" />
                        <stop offset="100%" stopColor="#ec4899" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-gray-800">
                        {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
                      </div>
                      <p className="text-gray-500 mt-2">minutos restantes</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 mb-4">
                  <button
                    onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-bold hover:shadow-lg transition-all flex items-center gap-2 text-lg"
                  >
                    {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                    {isTimerRunning ? 'Pausar' : 'Iniciar'}
                  </button>
                  <button
                    onClick={resetTimer}
                    className="px-8 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center gap-2 text-lg"
                  >
                    <RotateCcw className="w-6 h-6" />
                    Reiniciar
                  </button>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setTimerMinutes(Math.max(1, timerMinutes - 1))}
                    className="px-4 py-2 bg-gray-100 rounded-lg font-bold text-gray-700 hover:bg-gray-200"
                  >
                    -
                  </button>
                  <span className="text-gray-600 font-medium">Ajustar tempo</span>
                  <button
                    onClick={() => setTimerMinutes(Math.min(60, timerMinutes + 1))}
                    className="px-4 py-2 bg-gray-100 rounded-lg font-bold text-gray-700 hover:bg-gray-200"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Breathing Exercise */}
            <div className="mb-8 bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Wind className="w-7 h-7" />
                {t.kids.breathing}
              </h3>
              <div className="text-center">
                {breathingActive ? (
                  <div className="py-8">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 animate-pulse flex items-center justify-center">
                      <Wind className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-gray-800 mb-4">Respire fundo... 🌬️</p>
                    <button
                      onClick={() => setBreathingActive(false)}
                      className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
                    >
                      Parar
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setBreathingActive(true)}
                    className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-600 text-white rounded-2xl font-bold hover:shadow-lg transition-all text-lg"
                  >
                    Começar Respiração
                  </button>
                )}
              </div>
            </div>

            {/* Calm Stories */}
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-7 h-7" />
                {t.kids.stories}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {calmStories.map((story) => (
                  <button
                    key={story.id}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 hover:shadow-lg transition-all group"
                  >
                    <div className="text-6xl mb-3">{story.image}</div>
                    <h4 className="font-bold text-gray-800 mb-2">{story.title}</h4>
                    <p className="text-sm text-gray-600 mb-3">{story.duration}</p>
                    <div className="flex items-center justify-center gap-2 text-purple-600 group-hover:text-purple-700">
                      <Play className="w-5 h-5" />
                      <span className="font-medium">Ouvir</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
