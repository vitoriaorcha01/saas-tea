'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowLeft, 
  Users,
  MessageCircle,
  Heart,
  Share2,
  ThumbsUp,
  MessageSquare,
  Plus,
  Search,
  TrendingUp,
  Calendar,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface Post {
  id: string;
  author: string;
  avatar: string;
  date: string;
  content: string;
  likes: number;
  comments: number;
  category: 'dica' | 'desabafo' | 'conquista' | 'pergunta';
}

const posts: Post[] = [
  {
    id: '1',
    author: 'Maria Silva',
    avatar: '👩',
    date: '2024-01-20',
    content: 'Hoje meu filho falou "mamãe" pela primeira vez! Depois de 3 anos de terapia, esse momento chegou. Não desistam, mães! 💙',
    likes: 124,
    comments: 18,
    category: 'conquista'
  },
  {
    id: '2',
    author: 'Ana Costa',
    avatar: '👩‍🦰',
    date: '2024-01-19',
    content: 'Alguém tem dicas para lidar com seletividade alimentar? Meu filho só aceita 3 alimentos e estou preocupada com a nutrição dele.',
    likes: 45,
    comments: 32,
    category: 'pergunta'
  },
  {
    id: '3',
    author: 'Juliana Santos',
    avatar: '👱‍♀️',
    date: '2024-01-18',
    content: 'Descobri que usar timer visual ajudou MUITO nas transições! Compartilho essa dica com vocês. A rotina ficou muito mais tranquila.',
    likes: 89,
    comments: 12,
    category: 'dica'
  },
  {
    id: '4',
    author: 'Carla Oliveira',
    avatar: '👩‍🦱',
    date: '2024-01-17',
    content: 'Dias difíceis... Hoje tivemos uma crise no mercado e me senti tão julgada. Preciso de palavras de apoio. 😢',
    likes: 156,
    comments: 47,
    category: 'desabafo'
  }
];

const categories = [
  { id: 'todos', name: 'Todos', icon: <Users className="w-4 h-4" /> },
  { id: 'dica', name: 'Dicas', icon: <Lightbulb className="w-4 h-4" /> },
  { id: 'desabafo', name: 'Desabafos', icon: <Heart className="w-4 h-4" /> },
  { id: 'conquista', name: 'Conquistas', icon: <TrendingUp className="w-4 h-4" /> },
  { id: 'pergunta', name: 'Perguntas', icon: <MessageSquare className="w-4 h-4" /> },
];

export default function CommunityPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [showNewPost, setShowNewPost] = useState(false);

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'todos' || post.category === selectedCategory;
    const matchesSearch = post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.author.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'dica': return 'from-blue-500 to-cyan-500';
      case 'desabafo': return 'from-purple-500 to-pink-500';
      case 'conquista': return 'from-green-500 to-emerald-500';
      case 'pergunta': return 'from-orange-500 to-yellow-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'dica': return 'Dica';
      case 'desabafo': return 'Desabafo';
      case 'conquista': return 'Conquista';
      case 'pergunta': return 'Pergunta';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-rose-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <button className="flex items-center gap-2 text-gray-600 hover:text-gray-800">
                <ArrowLeft className="w-5 h-5" />
                <span className="font-medium">{t.common.back}</span>
              </button>
            </Link>
            <h1 className="text-xl font-bold text-gray-800">Comunidade de Mães</h1>
            <button
              onClick={() => setShowNewPost(true)}
              className="p-2 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <Plus className="w-5 h-5 text-purple-600" />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-2">Bem-vinda à Comunidade!</h2>
              <p className="text-white/90">Um espaço seguro para compartilhar, aprender e apoiar umas às outras</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold mb-1">1.2k</p>
              <p className="text-sm text-white/80">Mães</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold mb-1">3.5k</p>
              <p className="text-sm text-white/80">Posts</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
              <p className="text-3xl font-bold mb-1">8.9k</p>
              <p className="text-sm text-white/80">Comentários</p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Buscar posts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl font-medium whitespace-nowrap transition-all
                  ${selectedCategory === category.id
                    ? 'bg-purple-600 text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                  }
                `}
              >
                {category.icon}
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* New Post Button */}
        <button
          onClick={() => setShowNewPost(true)}
          className="w-full mb-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 border-dashed border-purple-300 hover:border-purple-500 group"
        >
          <div className="flex items-center gap-3 text-purple-600 group-hover:text-purple-700">
            <Plus className="w-6 h-6" />
            <span className="font-semibold">Compartilhar algo com a comunidade...</span>
          </div>
        </button>

        {/* Posts Feed */}
        <div className="space-y-6">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-xl transition-all">
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-2xl">
                    {post.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">{post.author}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-500">
                        {new Date(post.date).toLocaleDateString('pt-BR')}
                      </span>
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium bg-gradient-to-r ${getCategoryColor(post.category)} text-white`}>
                        {getCategoryLabel(post.category)}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Share2 className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Post Content */}
              <p className="text-gray-700 leading-relaxed mb-4">{post.content}</p>

              {/* Post Actions */}
              <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <ThumbsUp className="w-5 h-5" />
                  <span className="font-medium">{post.likes}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-purple-600 transition-colors">
                  <MessageCircle className="w-5 h-5" />
                  <span className="font-medium">{post.comments}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Nenhum post encontrado</h3>
            <p className="text-gray-600">Tente ajustar os filtros ou buscar por outros termos</p>
          </div>
        )}
      </main>

      {/* New Post Modal */}
      {showNewPost && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Novo Post</h2>
              <button
                onClick={() => setShowNewPost(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <select className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option value="">Selecione uma categoria</option>
                <option value="dica">Dica</option>
                <option value="desabafo">Desabafo</option>
                <option value="conquista">Conquista</option>
                <option value="pergunta">Pergunta</option>
              </select>

              <textarea
                placeholder="Compartilhe sua história, dica ou pergunta..."
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              />

              <button className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl font-semibold hover:shadow-lg transition-all">
                Publicar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
