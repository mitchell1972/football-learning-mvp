'use client';
import BottomNav from '@/components/BottomNav';
import { playerProfile } from '@/data/content';

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 pt-8 pb-12 rounded-b-3xl">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 text-4xl border-4 border-white/40">{playerProfile.avatar}</div>
          <h1 className="text-2xl font-extrabold">{playerProfile.name}</h1>
          <p className="text-green-100">Level {playerProfile.level} • {playerProfile.totalPoints} Points</p>
          <div className="mt-3 max-w-xs mx-auto">
            <div className="flex justify-between text-xs text-green-100 mb-1">
              <span>Level {playerProfile.level}</span>
              <span>{playerProfile.xp}/{playerProfile.xpToNext} XP</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-yellow-400 h-3 rounded-full" style={{ width: `${(playerProfile.xp / playerProfile.xpToNext) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4 space-y-4">
        {/* Stats */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-green-100">
          <h2 className="font-extrabold text-gray-800 mb-3">📊 Stats</h2>
          <div className="grid grid-cols-4 gap-2">
            <div className="text-center">
              <p className="text-xl font-extrabold text-green-600">{playerProfile.lessonsCompleted}</p>
              <p className="text-[10px] text-gray-500">Lessons</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-extrabold text-purple-600">{playerProfile.quizzesPassed}</p>
              <p className="text-[10px] text-gray-500">Quizzes</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-extrabold text-orange-600">{playerProfile.streak}</p>
              <p className="text-[10px] text-gray-500">Streak 🔥</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-extrabold text-blue-600">{playerProfile.badges.filter(b => b.earned).length}</p>
              <p className="text-[10px] text-gray-500">Badges</p>
            </div>
          </div>
        </div>

        {/* All Badges */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border border-green-100">
          <h2 className="font-extrabold text-gray-800 mb-3">🏅 All Badges</h2>
          <div className="grid grid-cols-4 gap-3">
            {playerProfile.badges.map(badge => (
              <div key={badge.id} className="flex flex-col items-center gap-1">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl border-2 ${badge.earned ? 'bg-yellow-50 border-yellow-300' : 'bg-gray-100 border-gray-200 opacity-40 grayscale'}`}>
                  {badge.icon}
                </div>
                <p className="text-[10px] font-bold text-gray-600 text-center leading-tight">{badge.name}</p>
                {badge.earned && badge.earnedDate && <p className="text-[9px] text-gray-400">{badge.earnedDate}</p>}
                {!badge.earned && <p className="text-[9px] text-gray-400">Locked</p>}
              </div>
            ))}
          </div>
        </div>

        {/* Settings-like menu */}
        <div className="bg-white rounded-2xl border border-green-100 overflow-hidden shadow-lg">
          {[
            { icon: '👤', label: 'Edit Profile', desc: 'Name, avatar, age group' },
            { icon: '🔔', label: 'Notifications', desc: 'Learning reminders' },
            { icon: '🎨', label: 'Theme', desc: 'Choose your team colours' },
            { icon: '👨‍👩‍👧‍👦', label: 'Parent Settings', desc: 'Screen time, content filters' },
          ].map((item, i) => (
            <button key={i} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-green-50 transition-colors border-b border-gray-100 last:border-0">
              <span className="text-xl">{item.icon}</span>
              <div className="flex-1 text-left">
                <p className="text-sm font-bold text-gray-800">{item.label}</p>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <span className="text-gray-300">→</span>
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
