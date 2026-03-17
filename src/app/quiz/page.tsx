'use client';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { lessons } from '@/data/content';

const allQuizzes = lessons.flatMap(l => l.quiz.map(q => ({ ...q, lessonTitle: l.title, lessonIcon: l.icon })));

export default function QuizPage() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [quizQuestions] = useState(() => [...allQuizzes].sort(() => Math.random() - 0.5).slice(0, 10));

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === quizQuestions[currentQ].correct) setScore(s => s + 1);
  };

  const next = () => {
    if (currentQ < quizQuestions.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    const pct = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24 flex items-center justify-center">
        <div className="text-center px-8 max-w-sm">
          <div className="text-6xl mb-4">{pct === 100 ? '🏆' : pct >= 70 ? '⭐' : pct >= 50 ? '👍' : '💪'}</div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">{pct === 100 ? 'PERFECT!' : pct >= 70 ? 'Amazing!' : pct >= 50 ? 'Good Try!' : 'Keep Learning!'}</h2>
          <p className="text-gray-500 mb-2">You scored {score}/{quizQuestions.length} ({pct}%)</p>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
            <div className={`h-4 rounded-full ${pct >= 70 ? 'bg-green-500' : pct >= 50 ? 'bg-yellow-500' : 'bg-red-400'}`} style={{ width: `${pct}%` }} />
          </div>
          <button onClick={() => { setStarted(false); setCurrentQ(0); setSelected(null); setScore(0); setFinished(false); }}
            className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
            Play Again! 🔄
          </button>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
        <div className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-4 pt-8 pb-6 rounded-b-3xl">
          <div className="max-w-lg mx-auto">
            <h1 className="text-2xl font-extrabold">🧠 Quick Quiz</h1>
            <p className="text-purple-100 text-sm">Test your football knowledge!</p>
          </div>
        </div>
        <div className="max-w-lg mx-auto px-4 mt-6">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-purple-100 text-center">
            <div className="text-6xl mb-4">⚽</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-2">Ready to Play?</h2>
            <p className="text-gray-500 mb-6">Answer 10 random questions from all our lessons. How many can you get right?</p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-green-50 rounded-xl p-3 border border-green-200">
                <p className="text-xl font-extrabold text-green-600">10</p>
                <p className="text-xs text-green-500">Questions</p>
              </div>
              <div className="bg-purple-50 rounded-xl p-3 border border-purple-200">
                <p className="text-xl font-extrabold text-purple-600">Mix</p>
                <p className="text-xs text-purple-500">Topics</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-3 border border-orange-200">
                <p className="text-xl font-extrabold text-orange-600">100</p>
                <p className="text-xs text-orange-500">Points</p>
              </div>
            </div>
            <button onClick={() => setStarted(true)}
              className="w-full bg-gradient-to-r from-purple-500 to-violet-600 text-white py-4 rounded-xl font-extrabold text-lg hover:shadow-lg transition-all">
              Start Quiz! 🚀
            </button>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  const q = quizQuestions[currentQ];
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      <div className="bg-gradient-to-r from-purple-500 to-violet-600 text-white px-4 pt-8 pb-6 rounded-b-3xl">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-extrabold">Question {currentQ + 1}/{quizQuestions.length}</h1>
            <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-bold">Score: {score}</span>
          </div>
          <div className="flex gap-1 mt-3">
            {quizQuestions.map((_, i) => (
              <div key={i} className={`flex-1 h-2 rounded-full ${i < currentQ ? 'bg-green-400' : i === currentQ ? 'bg-yellow-400' : 'bg-white/20'}`} />
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-purple-100">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xl">{q.lessonIcon}</span>
            <span className="text-xs text-gray-400 font-medium">{q.lessonTitle}</span>
            <span className={`ml-auto text-xs px-2 py-0.5 rounded-full font-bold ${q.difficulty === 'easy' ? 'bg-green-100 text-green-600' : q.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
              {q.difficulty}
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">{q.question}</h3>
          <div className="space-y-2">
            {q.options.map((option, idx) => {
              let cls = 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-purple-50 hover:border-purple-300';
              if (selected !== null) {
                if (idx === q.correct) cls = 'bg-green-100 border-green-400 text-green-800';
                else if (idx === selected) cls = 'bg-red-100 border-red-400 text-red-800';
                else cls = 'bg-gray-50 border-gray-200 text-gray-400';
              }
              return (
                <button key={idx} onClick={() => handleAnswer(idx)}
                  className={`w-full text-left p-4 rounded-xl border-2 font-medium transition-all ${cls}`}>
                  <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>{option}
                  {selected !== null && idx === q.correct && <span className="float-right">✅</span>}
                  {selected === idx && idx !== q.correct && <span className="float-right">❌</span>}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <>
              <div className={`mt-4 p-3 rounded-xl text-sm ${selected === q.correct ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
                <p className="font-bold">{selected === q.correct ? '🎉 Correct!' : '💡 Not quite!'}</p>
                <p>{q.explanation}</p>
              </div>
              <button onClick={next} className="w-full mt-4 bg-gradient-to-r from-purple-500 to-violet-600 text-white py-3 rounded-xl font-bold">
                {currentQ < quizQuestions.length - 1 ? 'Next Question →' : 'See Results 🏆'}
              </button>
            </>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
