'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Home,
  Calendar, 
  BookOpen, 
  MessageCircle, 
  Heart,
  Baby, 
  Users,
  PauseCircle,
  AlertCircle
} from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navItems = [
    { href: '/', icon: Home, label: t.nav.dashboard },
    { href: '/routine', icon: Calendar, label: t.nav.routine },
    { href: '/diary', icon: BookOpen, label: t.nav.diary },
    { href: '/library', icon: Heart, label: t.nav.library },
    { href: '/assistant', icon: MessageCircle, label: t.nav.assistant },
    { href: '/pause', icon: PauseCircle, label: 'Pausa' },
    { href: '/emergency', icon: AlertCircle, label: t.nav.emergency },
    { href: '/kids', icon: Baby, label: t.nav.kids },
    { href: '/therapists', icon: Users, label: t.nav.therapists },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-sm border-t border-gray-200 z-50 md:hidden">
      <div className="flex items-center justify-around py-2">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all
                ${isActive 
                  ? 'text-purple-600' 
                  : 'text-gray-600 hover:text-purple-600'
                }
              `}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
