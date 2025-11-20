'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Calendar, 
  BookOpen, 
  MessageCircle, 
  AlertCircle, 
  Baby, 
  Users, 
  PauseCircle,
  Clock,
  Heart,
  TrendingUp,
  Plus,
  Sparkles,
  Settings,
  Globe
} from 'lucide-react';

export default function DashboardPage() {
  const { t, language, setLanguage } = useLanguage();
  const [hasSelectedLanguage, setHasSelectedLanguage] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  useEffect(() => {
    const selected = localStorage.getItem('tea-language');
    setHasSelectedLanguage(!!selected);
  }, []);

  if (!hasSelectedLanguage) {
    return <LanguageSelection />;
  }

  const languageOptions = [
    { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
    { code: 'pt-PT', name: 'Português (Portugal)', flag: '🇵🇹' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-xl font-bold text-white">T</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">TEA.IA</h1>
                <p className="text-xs text-gray-500">{t.welcome.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <button 
                  onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
                >
                  <Globe className="w-5 h-5 text-gray-600" />
                  <span className="text-sm text-gray-600 hidden sm:inline">
                    {languageOptions.find(l => l.code === language)?.flag}
                  </span>
                </button>
                {showLanguageMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50">
                    {languageOptions.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLanguage(lang.code as any);
                          setShowLanguageMenu(false);
                        }}
                        className={`
                          w-full px-4 py-2 text-left hover:bg-gray-50 transition-colors flex items-center gap-3
                          ${language === lang.code ? 'bg-purple-50 text-purple-600' : 'text-gray-700'}
                        `}
                      >
                        <span className="text-xl">{lang.flag}</span>
                        <span className="text-sm font-medium">{lang.name}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">{t.dashboard.welcome}</h2>
          <p className="text-gray-600">{new Date().toLocaleDateString()}</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.dashboard.quickActions}</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link href="/pause">
              <QuickActionCard
                icon={<PauseCircle className="w-6 h-6" />}
                title={t.dashboard.pauseMode}
                color="from-blue-500 to-cyan-500"
              />
            </Link>
            <Link href="/diary">
              <QuickActionCard
                icon={<Plus className="w-6 h-6" />}
                title={t.diary.newEntry}
                color="from-purple-500 to-pink-500"
              />
            </Link>
            <Link href="/assistant">
              <QuickActionCard
                icon={<MessageCircle className="w-6 h-6" />}
                title={t.assistant.title}
                color="from-green-500 to-emerald-500"
              />
            </Link>
            <Link href="/emergency">
              <QuickActionCard
                icon={<AlertCircle className="w-6 h-6" />}
                title={t.emergency.title}
                color="from-red-500 to-orange-500"
              />
            </Link>
          </div>
        </div>

        {/* Main Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Routine Module */}
          <Link href="/routine">
            <ModuleCard
              icon={<Calendar className="w-8 h-8" />}
              title={t.nav.routine}
              description={t.dashboard.todayRoutine}
              color="from-blue-500 to-purple-600"
              stats="3 atividades hoje"
            />
          </Link>

          {/* Diary Module */}
          <Link href="/diary">
            <ModuleCard
              icon={<BookOpen className="w-8 h-8" />}
              title={t.nav.diary}
              description={t.dashboard.recentEntries}
              color="from-purple-500 to-pink-600"
              stats="5 registros esta semana"
            />
          </Link>

          {/* Library Module */}
          <Link href="/library">
            <ModuleCard
              icon={<Heart className="w-8 h-8" />}
              title={t.nav.library}
              description={t.library.title}
              color="from-pink-500 to-rose-600"
              stats="120+ comportamentos"
            />
          </Link>

          {/* Assistant Module */}
          <Link href="/assistant">
            <ModuleCard
              icon={<MessageCircle className="w-8 h-8" />}
              title={t.nav.assistant}
              description={t.assistant.title}
              color="from-green-500 to-emerald-600"
              stats="Disponível 24/7"
            />
          </Link>

          {/* Kids Mode */}
          <Link href="/kids">
            <ModuleCard
              icon={<Baby className="w-8 h-8" />}
              title={t.nav.kids}
              description={t.kids.title}
              color="from-yellow-500 to-orange-600"
              stats="Jogos e atividades"
            />
          </Link>

          {/* Therapists Area */}
          <Link href="/therapists">
            <ModuleCard
              icon={<Users className="w-8 h-8" />}
              title={t.nav.therapists}
              description={t.therapists.title}
              color="from-indigo-500 to-purple-600"
              stats="Gestão de pacientes"
            />
          </Link>
        </div>

        {/* Today's Routine Preview */}
        <div className="mt-8 bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-gray-800">{t.dashboard.todayRoutine}</h3>
            <Link href="/routine">
              <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                {t.common.edit}
              </button>
            </Link>
          </div>
          <div className="space-y-4">
            <RoutineItem time="08:00" title="Café da manhã" icon={<Clock className="w-5 h-5" />} />
            <RoutineItem time="10:00" title="Atividade sensorial" icon={<Sparkles className="w-5 h-5" />} />
            <RoutineItem time="12:00" title="Almoço" icon={<Clock className="w-5 h-5" />} />
          </div>
        </div>
      </main>
    </div>
  );
}

function LanguageSelection() {
  const { language, setLanguage, t } = useLanguage();
  const [selectedLang, setSelectedLang] = useState(language);

  const languageOptions = [
    { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷', nativeName: 'Português' },
    { code: 'pt-PT', name: 'Português (Portugal)', flag: '🇵🇹', nativeName: 'Português' },
    { code: 'en', name: 'English', flag: '🇺🇸', nativeName: 'English' },
    { code: 'es', name: 'Español', flag: '🇪🇸', nativeName: 'Español' },
    { code: 'fr', name: 'Français', flag: '🇫🇷', nativeName: 'Français' },
    { code: 'nl', name: 'Nederlands', flag: '🇳🇱', nativeName: 'Nederlands' },
  ];

  const handleContinue = () => {
    setLanguage(selectedLang as any);
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 mb-6 shadow-lg">
            <span className="text-3xl font-bold text-white">T</span>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            {t.welcome.title}
          </h1>
          <p className="text-xl text-gray-600 mb-2 font-light">
            {t.welcome.subtitle}
          </p>
          <p className="text-base text-gray-500">
            {t.welcome.description}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            {t.welcome.selectLanguage}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {languageOptions.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code as any)}
                className={`
                  relative flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300
                  ${
                    selectedLang === lang.code
                      ? 'border-purple-500 bg-purple-50 shadow-lg scale-105'
                      : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-md'
                  }
                `}
              >
                <span className="text-4xl">{lang.flag}</span>
                <div className="flex-1 text-left">
                  <p className="font-semibold text-gray-800">{lang.nativeName}</p>
                  <p className="text-sm text-gray-500">{lang.name}</p>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={handleContinue}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {t.welcome.continue}
          </button>
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({ icon, title, color }: { icon: React.ReactNode; title: string; color: string }) {
  return (
    <div className="group relative overflow-hidden bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity`} />
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${color} text-white mb-3`}>
        {icon}
      </div>
      <p className="text-sm font-medium text-gray-700">{title}</p>
    </div>
  );
}

function ModuleCard({ icon, title, description, color, stats }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  color: string;
  stats: string;
}) {
  return (
    <div className="group bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${color} text-white mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{stats}</span>
        <span className="text-purple-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
          {'>'}
        </span>
      </div>
    </div>
  );
}

function RoutineItem({ time, title, icon }: { time: string; title: string; icon: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-100 text-purple-600">
        {icon}
      </div>
      <div className="flex-1">
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-sm text-gray-500">{time}</p>
      </div>
      <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500" />
    </div>
  );
}
