'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { 
  PauseCircle, 
  Wind,
  Music,
  Heart,
  Play,
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function PauseModePage() {
  const { t } = useLanguage();
  const [activeExercise, setActiveExercise] = useState<string | null>(null);
  const [breathCount, setBreathCount] = useState(0);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const supportPhrases = [
    'Você está fazendo o seu melhor',
    'Respire fundo. Isso vai passar',
    'Você não está sozinho nessa jornada',
    'Cada dia é uma nova oportunidade',
    'Sua dedicação faz toda a diferença',
    'Está tudo bem pedir ajuda',
    'Você é mais forte do que imagina',
    'Confie no processo'
  ];

  const calmMusic = [
    { id: '1', title: 'Sons da Natureza', duration: '10:00', type: 'nature' },
    { id: '2', title: 'Música Ambiente', duration: '8:30', type: 'ambient' },
    { id: '3', title: 'Piano Suave', duration: '12:00', type: 'piano' },
    { id: '4', title: 'Ondas do Mar', duration: '15:00', type: 'ocean' },
  ];

  useEffect(() => {
    if (activeExercise === 'breathing') {
      const interval = setInterval(() => {
        setBreathPhase(prev => {
          if (prev === 'inhale') return 'hold';
          if (prev === 'hold') return 'exhale';
          setBreathCount(c => c + 1);
          return 'inhale';
        });
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [activeExercise]);

  const getBreathInstruction = () => {
    if (breathPhase === 'inhale') return 'Inspire profundamente...';
    if (breathPhase === 'hold') return 'Segure o ar...';
    return 'Expire lentamente...';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <PauseCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.pauseMode.title}</h1>
              <p className="text-xs text-gray-500">{t.pauseMode.subtitle}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-8 md:p-12 text-white mb-8 text-center">
          <PauseCircle className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Faça uma pausa</h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Reserve este momento para você. Respire, relaxe e recarregue suas energias.
          </p>
        </div>

        {/* Main Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Breathing Exercises */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{t.pauseMode.breathe}</h3>
                <p className="text-sm text-gray-500">Técnicas de respiração guiada</p>
              </div>
            </div>

            {activeExercise === 'breathing' ? (
              <div className="text-center py-8">
                <div className={`
                  w-32 h-32 mx-auto rounded-full mb-6 flex items-center justify-center
                  transition-all duration-4000 ease-in-out
                  ${breathPhase === 'inhale' ? 'scale-150 bg-blue-200' : 
                    breathPhase === 'hold' ? 'scale-150 bg-purple-200' : 
                    'scale-100 bg-cyan-200'}
                `}>
                  <Wind className="w-12 h-12 text-gray-700" />
                </div>
                <p className="text-2xl font-bold text-gray-800 mb-2">{getBreathInstruction()}</p>
                <p className="text-gray-500 mb-6">Ciclo {breathCount + 1}</p>
                <button
                  onClick={() => {
                    setActiveExercise(null);
                    setBreathCount(0);
                  }}
                  className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Parar exercício
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={() => setActiveExercise('breathing')}
                  className="w-full p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl text-left hover:shadow-md transition-all group"
                >
                  <p className="font-semibold text-gray-800 group-hover:text-blue-600">Respiração 4-4-4</p>
                  <p className="text-sm text-gray-500">Inspire, segure, expire</p>
                </button>
                <button className="w-full p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl text-left hover:shadow-md transition-all group">
                  <p className="font-semibold text-gray-800 group-hover:text-purple-600">Respiração Profunda</p>
                  <p className="text-sm text-gray-500">Relaxamento completo</p>
                </button>
              </div>
            )}
          </div>

          {/* Calm Music */}
          <div className="bg-white rounded-3xl shadow-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center">
                <Music className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{t.pauseMode.listen}</h3>
                <p className="text-sm text-gray-500">Sons relaxantes e músicas calmas</p>
              </div>
            </div>

            <div className="space-y-3">
              {calmMusic.map((music) => (
                <div
                  key={music.id}
                  className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white hover:shadow-lg transition-all"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                  </button>
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{music.title}</p>
                    <p className="text-sm text-gray-500">{music.duration}</p>
                  </div>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5 text-gray-600" /> : <Volume2 className="w-5 h-5 text-gray-600" />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Support Phrases */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{t.pauseMode.read}</h3>
              <p className="text-sm text-gray-500">Mensagens de apoio e encorajamento</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {supportPhrases.map((phrase, index) => (
              <div
                key={index}
                className="p-6 bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl border-2 border-pink-100 hover:border-pink-300 transition-all"
              >
                <p className="text-gray-800 font-medium text-center">{phrase}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Guidance */}
        <div className="mt-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-3xl p-6 md:p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">{t.pauseMode.guidance}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="font-semibold mb-2">1. Reconheça seus sentimentos</p>
              <p className="text-sm text-white/80">Está tudo bem sentir-se sobrecarregado</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="font-semibold mb-2">2. Respire profundamente</p>
              <p className="text-sm text-white/80">Use os exercícios de respiração acima</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="font-semibold mb-2">3. Busque apoio</p>
              <p className="text-sm text-white/80">Converse com alguém de confiança</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
