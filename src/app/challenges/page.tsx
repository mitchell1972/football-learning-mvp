'use client';
import BottomNav from '@/components/BottomNav';
import { challenges, leaderboard, playerProfile } from '@/data/content';
import { useState } from 'react';

export default function ChallengesPage() {
  const [tab, setTab] = useState<'challenges' | 'leaderboard'>('challenges');

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      <div className="bg-gradient-to-r from-orange-400 to-amber-500 text-white px-4 pt-8 pb-6 rounded-b-3xl">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-extrabold">🏆 Challenges</h1>
          <p className="text-orange-100 text-sm">Complete challenges to earn bonus points!</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-4">
        {/* Tabs */}
        <div className="flex bg-white rounded-xl p-1 shadow-md border border-orange-100 mb-4">
          <button onClick={() => setTab('challenges')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${tab === 'challenges' ? 'bg-orange-500 text-white' : 'text-gray-500'}`}>
            🎯 Challenges
          </button>
          <button onClick={() => setTab('leaderboard')} className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all ${tab === 'leaderboard' ? 'bg-orange-500 text-white' : 'text-gray-500'}`}>
            🏅 Leaderboard
          </button>
        </div>

        {tab === 'challenges' ? (
          <div className="space-y-4">
            {/* Daily */}
            <div>
              <h3 className="font-extrabold text-gray-800 mb-2">📅 Daily Challenges</h3>
              <div className="space-y-2">
                {challenges.filter(c => c.type === 'daily').map(c => (
                  <div key={c.id} className={`bg-white rounded-2xl p-4 shadow-md border ${c.completed ? 'border-green-200' : 'border-orange-100'}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{c.icon}</span>
                      <div className="flex-1">
                        <p className={`font-bold ${c.completed ? 'text-green-600 line-through' : 'text-gray-800'}`}>{c.title}</p>
                        <p className="text-xs text-gray-500">{c.description}</p>
                        {!c.completed && c.total > 1 && (
                          <div className="mt-2">
                            <div className="flex justify-between text-xs text-gray-400 mb-1">
                              <span>{c.progress}/{c.total}</span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2">
                              <div className="bg-orange-400 h-2 rounded-full" style={{ width: `${(c.progress / c.total) * 100}%` }} />
                            </div>
                          </div>
                        )}
                      </div>
                      {c.completed ? <span className="text-2xl">✅</span> : <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">+{c.points}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly */}
            <div>
              <h3 className="font-extrabold text-gray-800 mb-2">📆 Weekly Challenges</h3>
              <div className="space-y-2">
                {challenges.filter(c => c.type === 'weekly').map(c => (
                  <div key={c.id} className={`bg-white rounded-2xl p-4 shadow-md border ${c.completed ? 'border-green-200' : 'border-orange-100'}`}>
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{c.icon}</span>
                      <div className="flex-1">
                        <p className={`font-bold ${c.completed ? 'text-green-600 line-through' : 'text-gray-800'}`}>{c.title}</p>
                        <p className="text-xs text-gray-500">{c.description}</p>
                        <div className="mt-2">
                          <div className="flex justify-between text-xs text-gray-400 mb-1">
                            <span>{c.progress}/{c.total}</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-orange-400 h-2 rounded-full" style={{ width: `${(c.progress / c.total) * 100}%` }} />
                          </div>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-orange-500 bg-orange-50 px-3 py-1 rounded-full">+{c.points}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-md border border-orange-100 overflow-hidden">
            {leaderboard.map((player, i) => (
              <div key={player.name} className={`flex items-center gap-3 px-4 py-3 ${i < 3 ? 'bg-yellow-50' : ''} ${player.name === playerProfile.name ? 'bg-green-50 border-l-4 border-green-500' : ''} ${i < leaderboard.length - 1 ? 'border-b border-gray-100' : ''}`}>
                <span className="text-lg font-extrabold w-8 text-center">
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
                </span>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center text-lg">{player.avatar}</div>
                <div className="flex-1">
                  <p className="font-bold text-gray-800">{player.name} {player.name === playerProfile.name ? '(You)' : ''}</p>
                  <p className="text-xs text-gray-500">Level {player.level}</p>
                </div>
                <p className="font-extrabold text-orange-500">{player.points.toLocaleString()} pts</p>
              </div>
            ))}
          </div>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
