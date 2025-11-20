'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import { 
  Users, 
  Send,
  FileText,
  Video,
  TrendingUp,
  Calendar,
  MessageSquare,
  Upload,
  Download,
  CheckCircle,
  Clock,
  User,
  Activity
} from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  age: number;
  lastSession: string;
  progress: number;
}

interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'pending' | 'completed';
  patientId: string;
}

export default function TherapistsPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'activities' | 'progress' | 'communication' | 'reports'>('activities');
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);
  const [newActivity, setNewActivity] = useState({ title: '', description: '' });
  const [newMessage, setNewMessage] = useState('');

  const patients: Patient[] = [
    { id: '1', name: 'Lucas Silva', age: 6, lastSession: '2024-01-15', progress: 75 },
    { id: '2', name: 'Maria Santos', age: 8, lastSession: '2024-01-14', progress: 60 },
    { id: '3', name: 'Pedro Costa', age: 5, lastSession: '2024-01-13', progress: 85 },
  ];

  const activities: Activity[] = [
    {
      id: '1',
      title: 'Exercício de Comunicação Visual',
      description: 'Praticar contato visual durante 5 minutos',
      date: '2024-01-20',
      status: 'pending',
      patientId: '1'
    },
    {
      id: '2',
      title: 'Atividade Sensorial',
      description: 'Explorar diferentes texturas',
      date: '2024-01-19',
      status: 'completed',
      patientId: '1'
    },
  ];

  const handleSendActivity = () => {
    if (newActivity.title && selectedPatient) {
      // Logic to send activity
      setNewActivity({ title: '', description: '' });
      alert('Atividade enviada com sucesso!');
    }
  };

  const handleSendMessage = () => {
    if (newMessage && selectedPatient) {
      // Logic to send message
      setNewMessage('');
      alert('Mensagem enviada aos pais!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{t.therapists.title}</h1>
              <p className="text-xs text-gray-500">Gestão de pacientes e atividades</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Patients List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Pacientes</h3>
              <div className="space-y-3">
                {patients.map((patient) => (
                  <button
                    key={patient.id}
                    onClick={() => setSelectedPatient(patient.id)}
                    className={`
                      w-full p-4 rounded-xl text-left transition-all
                      ${selectedPatient === patient.id
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-800'
                      }
                    `}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`
                        w-10 h-10 rounded-full flex items-center justify-center
                        ${selectedPatient === patient.id ? 'bg-white/20' : 'bg-indigo-100'}
                      `}>
                        <User className={`w-5 h-5 ${selectedPatient === patient.id ? 'text-white' : 'text-indigo-600'}`} />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold">{patient.name}</p>
                        <p className={`text-xs ${selectedPatient === patient.id ? 'text-white/80' : 'text-gray-500'}`}>
                          {patient.age} anos
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <Clock className="w-3 h-3" />
                      <span>Última sessão: {new Date(patient.lastSession).toLocaleDateString()}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="mb-6 overflow-x-auto">
              <div className="flex gap-3 pb-2">
                {[
                  { id: 'activities', label: t.therapists.activities, icon: <FileText className="w-5 h-5" /> },
                  { id: 'progress', label: t.therapists.progress, icon: <TrendingUp className="w-5 h-5" /> },
                  { id: 'communication', label: t.therapists.communication, icon: <MessageSquare className="w-5 h-5" /> },
                  { id: 'reports', label: t.therapists.reports, icon: <Download className="w-5 h-5" /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`
                      px-6 py-3 rounded-xl font-medium whitespace-nowrap transition-all duration-300 flex items-center gap-2
                      ${activeTab === tab.id
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-700 hover:shadow-md'
                      }
                    `}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Activities Tab */}
            {activeTab === 'activities' && (
              <div className="space-y-6">
                {/* Send New Activity */}
                <div className="bg-white rounded-3xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Enviar Nova Atividade</h3>
                  {selectedPatient ? (
                    <div className="space-y-4">
                      <input
                        type="text"
                        value={newActivity.title}
                        onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                        placeholder="Título da atividade"
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors"
                      />
                      <textarea
                        value={newActivity.description}
                        onChange={(e) => setNewActivity({ ...newActivity, description: e.target.value })}
                        placeholder="Descrição detalhada da atividade..."
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                      />
                      <div className="flex gap-3">
                        <button
                          onClick={handleSendActivity}
                          className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Send className="w-5 h-5" />
                          Enviar Atividade
                        </button>
                        <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                          <Upload className="w-5 h-5" />
                          Anexar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-8">Selecione um paciente para enviar atividades</p>
                  )}
                </div>

                {/* Activities List */}
                <div className="bg-white rounded-3xl shadow-xl p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Atividades Enviadas</h3>
                  <div className="space-y-3">
                    {activities
                      .filter(a => !selectedPatient || a.patientId === selectedPatient)
                      .map((activity) => (
                        <div
                          key={activity.id}
                          className={`
                            p-4 rounded-xl border-2 transition-all
                            ${activity.status === 'completed'
                              ? 'bg-green-50 border-green-200'
                              : 'bg-gray-50 border-gray-200'
                            }
                          `}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-800">{activity.title}</h4>
                              <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                            </div>
                            {activity.status === 'completed' && (
                              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {new Date(activity.date).toLocaleDateString()}
                            </span>
                            <span className={`
                              px-2 py-1 rounded-full font-medium
                              ${activity.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}
                            `}>
                              {activity.status === 'completed' ? 'Concluída' : 'Pendente'}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* Progress Tab */}
            {activeTab === 'progress' && (
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Evolução do Paciente</h3>
                {selectedPatient ? (
                  <div className="space-y-6">
                    {patients
                      .filter(p => p.id === selectedPatient)
                      .map((patient) => (
                        <div key={patient.id}>
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h4 className="text-2xl font-bold text-gray-800">{patient.name}</h4>
                              <p className="text-gray-500">{patient.age} anos</p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-bold text-indigo-600">{patient.progress}%</p>
                              <p className="text-sm text-gray-500">Progresso geral</p>
                            </div>
                          </div>

                          <div className="mb-6">
                            <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 transition-all duration-1000"
                                style={{ width: `${patient.progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-4 bg-blue-50 rounded-xl">
                              <Activity className="w-8 h-8 text-blue-600 mb-2" />
                              <p className="text-2xl font-bold text-gray-800">12</p>
                              <p className="text-sm text-gray-600">Sessões realizadas</p>
                            </div>
                            <div className="p-4 bg-green-50 rounded-xl">
                              <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
                              <p className="text-2xl font-bold text-gray-800">8</p>
                              <p className="text-sm text-gray-600">Atividades concluídas</p>
                            </div>
                            <div className="p-4 bg-purple-50 rounded-xl">
                              <TrendingUp className="w-8 h-8 text-purple-600 mb-2" />
                              <p className="text-2xl font-bold text-gray-800">+15%</p>
                              <p className="text-sm text-gray-600">Melhoria este mês</p>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">Selecione um paciente para ver o progresso</p>
                )}
              </div>
            )}

            {/* Communication Tab */}
            {activeTab === 'communication' && (
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Comunicação com os Pais</h3>
                {selectedPatient ? (
                  <div className="space-y-4">
                    <textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Escreva uma mensagem para os pais..."
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                    />
                    <div className="flex gap-3">
                      <button
                        onClick={handleSendMessage}
                        className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Send className="w-5 h-5" />
                        Enviar Mensagem
                      </button>
                      <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition-colors flex items-center gap-2">
                        <Video className="w-5 h-5" />
                        Vídeo
                      </button>
                    </div>

                    {/* Message History */}
                    <div className="mt-8 space-y-3">
                      <h4 className="font-semibold text-gray-800">Histórico de Mensagens</h4>
                      <div className="p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                            <Users className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-800">
                              Olá! Lucas teve uma ótima sessão hoje. Ele mostrou grande progresso na comunicação visual.
                            </p>
                            <p className="text-xs text-gray-500 mt-2">Enviado há 2 dias</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">Selecione um paciente para enviar mensagens</p>
                )}
              </div>
            )}

            {/* Reports Tab */}
            {activeTab === 'reports' && (
              <div className="bg-white rounded-3xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">Relatórios</h3>
                {selectedPatient ? (
                  <div className="space-y-4">
                    <button className="w-full p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl hover:shadow-lg transition-all group text-left">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <FileText className="w-8 h-8 text-blue-600" />
                          <div>
                            <p className="font-semibold text-gray-800">Relatório Mensal - Janeiro 2024</p>
                            <p className="text-sm text-gray-600">Evolução completa do paciente</p>
                          </div>
                        </div>
                        <Download className="w-6 h-6 text-blue-600 group-hover:translate-y-1 transition-transform" />
                      </div>
                    </button>
                    <button className="w-full p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl hover:shadow-lg transition-all group text-left">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <TrendingUp className="w-8 h-8 text-purple-600" />
                          <div>
                            <p className="font-semibold text-gray-800">Análise de Progresso</p>
                            <p className="text-sm text-gray-600">Gráficos e estatísticas</p>
                          </div>
                        </div>
                        <Download className="w-6 h-6 text-purple-600 group-hover:translate-y-1 transition-transform" />
                      </div>
                    </button>
                    <button className="w-full p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl hover:shadow-lg transition-all group text-left">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Activity className="w-8 h-8 text-green-600" />
                          <div>
                            <p className="font-semibold text-gray-800">Registro de Sessões</p>
                            <p className="text-sm text-gray-600">Histórico detalhado</p>
                          </div>
                        </div>
                        <Download className="w-6 h-6 text-green-600 group-hover:translate-y-1 transition-transform" />
                      </div>
                    </button>
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">Selecione um paciente para gerar relatórios</p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
