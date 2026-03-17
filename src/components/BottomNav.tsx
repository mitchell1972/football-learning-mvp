'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Home', icon: '🏠', activeIcon: '🏟️' },
  { href: '/lessons', label: 'Lessons', icon: '📖', activeIcon: '📚' },
  { href: '/quiz', label: 'Quiz', icon: '❓', activeIcon: '🧠' },
  { href: '/challenges', label: 'Challenges', icon: '🎯', activeIcon: '🏆' },
  { href: '/profile', label: 'Profile', icon: '👤', activeIcon: '⚽' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const basePath = '/football-learning-mvp';

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-green-200 z-50 safe-area-pb">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {navItems.map(item => {
          const isActive = pathname === `${basePath}${item.href}` || pathname === item.href ||
            (item.href !== '/' && (pathname?.startsWith(`${basePath}${item.href}`) || pathname?.startsWith(item.href)));
          return (
            <Link key={item.href} href={item.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-all ${isActive ? 'bg-green-100 scale-110' : 'opacity-60 hover:opacity-100'}`}>
              <span className="text-xl">{isActive ? item.activeIcon : item.icon}</span>
              <span className={`text-[10px] font-bold ${isActive ? 'text-green-700' : 'text-gray-500'}`}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
