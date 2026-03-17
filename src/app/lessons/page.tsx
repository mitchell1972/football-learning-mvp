'use client';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { lessons, categories } from '@/data/content';
import Link from 'next/link';

export default function LessonsPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? lessons : lessons.filter(l => l.category === activeCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 pt-8 pb-6 rounded-b-3xl">
        <div className="max-w-lg mx-auto">
          <h1 className="text-2xl font-extrabold mb-1">📚 Lessons</h1>
          <p className="text-green-100 text-sm">Choose a topic and start learning!</p>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-4">
        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-3">
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-all ${activeCategory === cat ? 'bg-green-500 text-white shadow-md' : 'bg-white text-gray-600 border border-green-200 hover:bg-green-50'}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Lessons Grid */}
        <div className="space-y-3 mt-3">
          {filtered.map(lesson => (
            <Link href={`/lessons/${lesson.id}`} key={lesson.id}
              className="block bg-white rounded-2xl p-4 shadow-md shadow-green-50 border border-green-100 hover:shadow-lg transition-all hover:scale-[1.02]">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${lesson.color} flex items-center justify-center text-3xl flex-shrink-0`}>
                  {lesson.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-800">{lesson.title}</h3>
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{lesson.description}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs">
                    <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-medium">{lesson.category}</span>
                    <span className="text-gray-400">⏱ {lesson.duration}</span>
                    <span className="text-gray-400">Ages {lesson.ageGroup}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-1 rounded-full">+{lesson.points} pts</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
