'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { 
  Calendar, 
  Plus, 
  Clock, 
  Sun, 
  Sunset, 
  Moon,
  Coffee,
  Utensils,
  Sparkles,
  Download,
  Edit,
  Trash2,
  Check
} from 'lucide-react';

type TimeOfDay = 'morning' | 'afternoon' | 'evening';

interface RoutineActivity {
  id: string;
  time: string;
  title: string;
  icon: string;
  completed: boolean;
  timeOfDay: TimeOfDay;
}

export default function RoutinePage() {
  const { t } = useLanguage();
  const [selectedPeriod, setSelectedPeriod] = useState<TimeOfDay>('morning');
  const [activities, setActivities] = useState<RoutineActivity[]>([
    { id: '1', time: '08:00', title: 'Café da manhã', icon: 'coffee', completed: false, timeOfDay: 'morning' },
    { id: '2', time: '09:00', title: 'Atividade sensorial', icon: 'sparkles', completed: false, timeOfDay: 'morning' },
    { id: '3', time: '10:30', title: 'Lanche', icon: 'utensils', completed: false, timeOfDay: 'morning' },
    { id: '4', time: '12:00', title: 'Almoço', icon: 'utensils', completed: false, timeOfDay: 'afternoon' },
    { id: '5', time: '14:00', title: 'Descanso', icon: 'moon', completed: false, timeOfDay: 'afternoon' },
    { id: '6', time: '16:00', title: 'Brincadeira', icon: 'sparkles', completed: false, timeOfDay: 'afternoon' },
    { id: '7', time: '18:00', title: 'Jantar', icon: 'utensils', completed: false, timeOfDay: 'evening' },
    { id: '8', time: '19:30', title: 'Banho', icon: 'sparkles', completed: false, timeOfDay: 'evening' },
    { id: '9', time: '20:30', title: 'Dormir', icon: 'moon', completed: false, timeOfDay: 'evening' },
  ]);

  const periods = [
    { id: 'morning', label: t.routine.morning, icon: <Sun className="w-5 h-5" />, color: 'from-yellow-400 to-orange-500' },
    { id: 'afternoon', label: t.routine.afternoon, icon: <Sunset className="w-5 h-5" />, color: 'from-orange-400 to-pink-500' },
    { id: 'evening', label: t.routine.evening, icon: <Moon className="w-5 h-5" />, color: 'from-purple-500 to-indigo-600' },
  ];

  const filteredActivities = activities.filter(a => a.timeOfDay === selectedPeriod);

  const toggleActivity = (id: string) => {
    setActivities(activities.map(a => 
      a.id === id ? { ...a, completed: !a.completed } : a
    ));
  };

  const getIcon = (iconName: string) => {
    const icons: Record<string, React.ReactNode> = {
      coffee: <Coffee className="w-6 h-6" />,
      utensils: <Utensils className="w-6 h-6" />,
      sparkles: <Sparkles className="w-6 h-6" />,
      moon: <Moon className="w-6 h-6" />,
    };
    return icons[iconName] || <Clock className="w-6 h-6" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">{t.routine.title}</h1>
                <p className="text-xs text-gray-500">{new Date().toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Download className="w-5 h-5 text-gray-600" />
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Period Selector */}
        <div className="mb-8">
          <div className="grid grid-cols-3 gap-4">
            {periods.map((period) => (
              <button
                key={period.id}
                onClick={() => setSelectedPeriod(period.id as TimeOfDay)}
                className={`
                  relative overflow-hidden rounded-2xl p-6 transition-all duration-300
                  ${selectedPeriod === period.id 
                    ? 'shadow-xl scale-105' 
                    : 'bg-white shadow-md hover:shadow-lg'
                  }
                `}
              >
                {selectedPeriod === period.id && (
                  <div className={`absolute inset-0 bg-gradient-to-br ${period.color} opacity-10`} />
                )}
                <div className={`
                  inline-flex items-center justify-center w-12 h-12 rounded-xl mb-3
                  ${selectedPeriod === period.id 
                    ? `bg-gradient-to-br ${period.color} text-white` 
                    : 'bg-gray-100 text-gray-600'
                  }
                `}>
                  {period.icon}
                </div>
                <p className={`font-semibold ${selectedPeriod === period.id ? 'text-gray-800' : 'text-gray-600'}`}>
                  {period.label}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {activities.filter(a => a.timeOfDay === period.id).length} atividades
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* AI Suggestion Banner */}
        <div className="mb-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <Sparkles className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg mb-2">{t.routine.aiSuggestion}</h3>
              <p className="text-white/90 text-sm">
                Com base no comportamento recente, sugerimos adicionar uma atividade de relaxamento às 15:00.
              </p>
              <button className="mt-3 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
                Adicionar sugestão
              </button>
            </div>
          </div>
        </div>

        {/* Activities List */}
        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {periods.find(p => p.id === selectedPeriod)?.label}
            </h2>
            <span className="text-sm text-gray-500">
              {filteredActivities.filter(a => a.completed).length} / {filteredActivities.length} concluídas
            </span>
          </div>

          <div className="space-y-3">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className={`
                  flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-300
                  ${activity.completed 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-gray-50 border-gray-200 hover:border-purple-300'
                  }
                `}
              >
                <button
                  onClick={() => toggleActivity(activity.id)}
                  className={`
                    flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all
                    ${activity.completed 
                      ? 'bg-green-500 text-white' 
                      : 'bg-white border-2 border-gray-300 text-gray-400 hover:border-purple-500'
                    }
                  `}
                >
                  {activity.completed ? <Check className="w-6 h-6" /> : getIcon(activity.icon)}
                </button>

                <div className="flex-1">
                  <p className={`font-semibold ${activity.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
                    {activity.title}
                  </p>
                  <p className="text-sm text-gray-500">{activity.time}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-red-100 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredActivities.length === 0 && (
            <div className="text-center py-12">
              <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Nenhuma atividade neste período</p>
              <button className="mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">
                Adicionar atividade
              </button>
            </div>
          )}
        </div>

        {/* Export Options */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2">
            <Download className="w-5 h-5 text-purple-600" />
            <span className="font-medium text-gray-700">{t.routine.exportPDF}</span>
          </button>
        </div>
      </main>
    </div>
  );
}
