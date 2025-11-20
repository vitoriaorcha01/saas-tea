'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Smile,
  Meh,
  Frown,
  Utensils,
  Moon,
  AlertTriangle,
  Zap,
  Calendar,
  TrendingUp,
  Save
} from 'lucide-react';

type Mood = 'happy' | 'neutral' | 'sad';

interface DiaryEntry {
  id: string;
  date: string;
  mood: Mood;
  food: string;
  sleep: number;
  crisis: boolean;
  triggers: string[];
  notes: string;
}

export default function DiaryPage() {
  const { t } = useLanguage();
  const [showNewEntry, setShowNewEntry] = useState(false);
  const [entries, setEntries] = useState<DiaryEntry[]>([
    {
      id: '1',
      date: new Date().toISOString(),
      mood: 'happy',
      food: 'Comeu bem',
      sleep: 8,
      crisis: false,
      triggers: [],
      notes: 'Dia tranquilo e produtivo'
    }
  ]);

  const [newEntry, setNewEntry] = useState<Partial<DiaryEntry>>({
    mood: 'neutral',
    food: '',
    sleep: 8,
    crisis: false,
    triggers: [],
    notes: ''
  });

  const moodOptions = [
    { value: 'happy', icon: <Smile className="w-8 h-8" />, label: 'Feliz', color: 'from-green-400 to-emerald-500' },
    { value: 'neutral', icon: <Meh className="w-8 h-8" />, label: 'Neutro', color: 'from-yellow-400 to-orange-500' },
    { value: 'sad', icon: <Frown className="w-8 h-8" />, label: 'Triste', color: 'from-red-400 to-pink-500' },
  ];

  const commonTriggers = [
    'Barulho alto',
    'Mudança de rotina',
    'Ambiente novo',
    'Muitas pessoas',
    'Cansaço',
    'Fome',
    'Luzes fortes',
    'Texturas'
  ];

  const handleSave = () => {
    const entry: DiaryEntry = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      mood: newEntry.mood as Mood || 'neutral',
      food: newEntry.food || '',
      sleep: newEntry.sleep || 8,
      crisis: newEntry.crisis || false,
      triggers: newEntry.triggers || [],
      notes: newEntry.notes || ''
    };
    setEntries([entry, ...entries]);
    setShowNewEntry(false);
    setNewEntry({
      mood: 'neutral',
      food: '',
      sleep: 8,
      crisis: false,
      triggers: [],
      notes: ''
    });
  };

  const toggleTrigger = (trigger: string) => {
    const triggers = newEntry.triggers || [];
    if (triggers.includes(trigger)) {
      setNewEntry({ ...newEntry, triggers: triggers.filter(t => t !== trigger) });
    } else {
      setNewEntry({ ...newEntry, triggers: [...triggers, trigger] });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t.diary.title}</h1>
                <p className="text-xs text-gray-500">{entries.length} registros</p>
              </div>
            </div>
            <button 
              onClick={() => setShowNewEntry(!showNewEntry)}
              className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">{t.diary.newEntry}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={<Smile className="w-6 h-6" />}
            label="Dias felizes"
            value="15"
            color="from-green-400 to-emerald-500"
          />
          <StatCard
            icon={<Moon className="w-6 h-6" />}
            label="Média de sono"
            value="8.2h"
            color="from-blue-400 to-cyan-500"
          />
          <StatCard
            icon={<Utensils className="w-6 h-6" />}
            label="Alimentação"
            value="Boa"
            color="from-orange-400 to-pink-500"
          />
          <StatCard
            icon={<TrendingUp className="w-6 h-6" />}
            label="Evolução"
            value="+12%"
            color="from-purple-400 to-indigo-500"
          />
        </div>

        {/* New Entry Form */}
        {showNewEntry && (
          <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{t.diary.newEntry}</h2>

            {/* Mood Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">{t.diary.mood}</label>
              <div className="grid grid-cols-3 gap-4">
                {moodOptions.map((mood) => (
                  <button
                    key={mood.value}
                    onClick={() => setNewEntry({ ...newEntry, mood: mood.value as Mood })}
                    className={`
                      p-6 rounded-2xl border-2 transition-all duration-300
                      ${newEntry.mood === mood.value 
                        ? 'border-purple-500 shadow-lg scale-105' 
                        : 'border-gray-200 hover:border-purple-300'
                      }
                    `}
                  >
                    <div className={`
                      inline-flex items-center justify-center w-16 h-16 rounded-xl mb-3 mx-auto
                      bg-gradient-to-br ${mood.color} text-white
                    `}>
                      {mood.icon}
                    </div>
                    <p className="text-sm font-medium text-gray-700">{mood.label}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Food */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">{t.diary.food}</label>
              <input
                type="text"
                value={newEntry.food}
                onChange={(e) => setNewEntry({ ...newEntry, food: e.target.value })}
                placeholder="Como foi a alimentação hoje?"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Sleep */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                {t.diary.sleep}: {newEntry.sleep}h
              </label>
              <input
                type="range"
                min="0"
                max="12"
                step="0.5"
                value={newEntry.sleep}
                onChange={(e) => setNewEntry({ ...newEntry, sleep: parseFloat(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0h</span>
                <span>6h</span>
                <span>12h</span>
              </div>
            </div>

            {/* Crisis */}
            <div className="mb-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newEntry.crisis}
                  onChange={(e) => setNewEntry({ ...newEntry, crisis: e.target.checked })}
                  className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                />
                <span className="text-sm font-semibold text-gray-700">{t.diary.crisis}</span>
              </label>
            </div>

            {/* Triggers */}
            {newEntry.crisis && (
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-3">{t.diary.triggers}</label>
                <div className="flex flex-wrap gap-2">
                  {commonTriggers.map((trigger) => (
                    <button
                      key={trigger}
                      onClick={() => toggleTrigger(trigger)}
                      className={`
                        px-4 py-2 rounded-lg text-sm font-medium transition-all
                        ${(newEntry.triggers || []).includes(trigger)
                          ? 'bg-purple-500 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }
                      `}
                    >
                      {trigger}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">{t.diary.notes}</label>
              <textarea
                value={newEntry.notes}
                onChange={(e) => setNewEntry({ ...newEntry, notes: e.target.value })}
                placeholder="Observações sobre o dia..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleSave}
                className="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                {t.diary.save}
              </button>
              <button
                onClick={() => setShowNewEntry(false)}
                className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                {t.common.cancel}
              </button>
            </div>
          </div>
        )}

        {/* Entries List */}
        <div className="space-y-4">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center
                    bg-gradient-to-br ${moodOptions.find(m => m.value === entry.mood)?.color}
                    text-white
                  `}>
                    {moodOptions.find(m => m.value === entry.mood)?.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">
                      {new Date(entry.date).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(entry.date).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                {entry.crisis && (
                  <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    Crise
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                <InfoItem icon={<Utensils className="w-4 h-4" />} label="Alimentação" value={entry.food} />
                <InfoItem icon={<Moon className="w-4 h-4" />} label="Sono" value={`${entry.sleep}h`} />
                {entry.triggers.length > 0 && (
                  <InfoItem icon={<Zap className="w-4 h-4" />} label="Gatilhos" value={entry.triggers.length.toString()} />
                )}
              </div>

              {entry.notes && (
                <p className="text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
                  {entry.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-md hover:shadow-lg transition-shadow">
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${color} text-white mb-2`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      <p className="text-xs text-gray-500">{label}</p>
    </div>
  );
}

function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="text-purple-600">{icon}</div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
