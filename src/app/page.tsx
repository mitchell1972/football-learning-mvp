'use client';
import BottomNav from '@/components/BottomNav';
import { playerProfile, lessons, challenges } from '@/data/content';
import Link from 'next/link';

export default function HomePage() {
  const completedChallenges = challenges.filter(c => c.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 pt-8 pb-12 rounded-b-3xl">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-green-100 text-sm">Welcome back!</p>
              <h1 className="text-2xl font-extrabold">Hey {playerProfile.name}! ⚽</h1>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl border-2 border-white/40">
              {playerProfile.avatar}
            </div>
          </div>
          <div className="flex gap-3">
            <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <p className="text-2xl font-extrabold">{playerProfile.streak}</p>
              <p className="text-xs text-green-100">🔥 Day Streak</p>
            </div>
            <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <p className="text-2xl font-extrabold">Lv.{playerProfile.level}</p>
              <p className="text-xs text-green-100">⭐ Level</p>
            </div>
            <div className="flex-1 bg-white/15 backdrop-blur-sm rounded-2xl p-3 text-center">
              <p className="text-2xl font-extrabold">{playerProfile.totalPoints}</p>
              <p className="text-xs text-green-100">🏆 Points</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-green-100 mb-1">
              <span>Level {playerProfile.level}</span>
              <span>{playerProfile.xp}/{playerProfile.xpToNext} XP</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div className="bg-yellow-400 h-3 rounded-full transition-all" style={{ width: `${(playerProfile.xp / playerProfile.xpToNext) * 100}%` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 -mt-4 space-y-5">
        {/* Daily Challenges */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-green-100 border border-green-100">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-extrabold text-gray-800">🎯 Today&apos;s Challenges</h2>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">{completedChallenges}/{challenges.filter(c => c.type === 'daily').length} done</span>
          </div>
          <div className="space-y-2">
            {challenges.filter(c => c.type === 'daily').map(challenge => (
              <div key={challenge.id} className={`flex items-center gap-3 p-3 rounded-xl ${challenge.completed ? 'bg-green-50 border border-green-200' : 'bg-gray-50 border border-gray-100'}`}>
                <span className="text-2xl">{challenge.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm font-bold ${challenge.completed ? 'text-green-700 line-through' : 'text-gray-800'}`}>{challenge.title}</p>
                  <p className="text-xs text-gray-500">{challenge.description}</p>
                </div>
                {challenge.completed ? <span className="text-green-500 text-lg">✅</span> : <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-full">+{challenge.points} pts</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Continue Learning */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-extrabold text-gray-800">📚 Continue Learning</h2>
            <Link href="/lessons" className="text-sm text-green-600 font-bold">See all →</Link>
          </div>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {lessons.slice(0, 4).map(lesson => (
              <Link href={`/lessons/${lesson.id}`} key={lesson.id}
                className="min-w-[160px] bg-white rounded-2xl p-4 shadow-md shadow-green-50 border border-green-100 hover:shadow-lg transition-all hover:scale-105">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${lesson.color} flex items-center justify-center text-2xl mb-3`}>{lesson.icon}</div>
                <h3 className="text-sm font-bold text-gray-800 mb-1">{lesson.title}</h3>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span>⏱ {lesson.duration}</span>
                  <span>+{lesson.points} pts</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Progress Stats */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-green-100 border border-green-100">
          <h2 className="text-lg font-extrabold text-gray-800 mb-3">📊 Your Progress</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
              <p className="text-2xl font-extrabold text-blue-600">{playerProfile.lessonsCompleted}</p>
              <p className="text-xs text-blue-500 font-medium">Lessons Done</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 text-center border border-purple-100">
              <p className="text-2xl font-extrabold text-purple-600">{playerProfile.quizzesPassed}</p>
              <p className="text-xs text-purple-500 font-medium">Quizzes Passed</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-3 text-center border border-orange-100">
              <p className="text-2xl font-extrabold text-orange-600">{playerProfile.badges.filter(b => b.earned).length}</p>
              <p className="text-xs text-orange-500 font-medium">Badges Earned</p>
            </div>
            <div className="bg-green-50 rounded-xl p-3 text-center border border-green-200">
              <p className="text-2xl font-extrabold text-green-600">{playerProfile.streak}</p>
              <p className="text-xs text-green-500 font-medium">Day Streak 🔥</p>
            </div>
          </div>
        </div>

        {/* Recent Badges */}
        <div className="bg-white rounded-2xl p-5 shadow-lg shadow-green-100 border border-green-100">
          <h2 className="text-lg font-extrabold text-gray-800 mb-3">🏅 Recent Badges</h2>
          <div className="flex gap-3 overflow-x-auto scrollbar-hide">
            {playerProfile.badges.filter(b => b.earned).map(badge => (
              <div key={badge.id} className="min-w-[80px] flex flex-col items-center gap-1">
                <div className="w-14 h-14 rounded-full bg-yellow-50 border-2 border-yellow-300 flex items-center justify-center text-2xl">{badge.icon}</div>
                <p className="text-[10px] font-bold text-gray-600 text-center">{badge.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
