'use client';
import { useState } from 'react';
import BottomNav from '@/components/BottomNav';
import { lessons } from '@/data/content';
import Link from 'next/link';

export default function LessonDetail({ id }: { id: string }) {
  const lesson = lessons.find(l => l.id === id);
  const [step, setStep] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  if (!lesson) return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center">
      <div className="text-center">
        <p className="text-4xl mb-4">🤔</p>
        <p className="text-gray-600 font-bold">Lesson not found!</p>
        <Link href="/lessons" className="text-green-600 font-bold mt-2 block">← Back to Lessons</Link>
      </div>
      <BottomNav />
    </div>
  );

  const totalSteps = lesson.content.length;
  const quiz = lesson.quiz;

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === quiz[currentQ].correct) setScore(s => s + 1);
  };

  const nextQuestion = () => {
    if (currentQ < quiz.length - 1) {
      setCurrentQ(q => q + 1);
      setSelected(null);
    } else {
      setCompleted(true);
    }
  };

  if (completed) {
    const perfect = score === quiz.length;
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24 flex items-center justify-center">
        <div className="text-center px-8 max-w-sm">
          <div className="text-6xl mb-4">{perfect ? '🏆' : score > 0 ? '⭐' : '💪'}</div>
          <h2 className="text-2xl font-extrabold text-gray-800 mb-2">{perfect ? 'Perfect Score!' : score > 0 ? 'Great Job!' : 'Keep Trying!'}</h2>
          <p className="text-gray-500 mb-2">You scored {score}/{quiz.length} on the quiz!</p>
          <p className="text-lg font-bold text-green-600 mb-6">+{lesson.points} points earned! 🎉</p>
          <div className="space-y-3">
            <Link href="/lessons" className="block bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">Next Lesson →</Link>
            <Link href="/" className="block text-green-600 font-bold">Back to Home</Link>
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-50 pb-24">
      <div className={`bg-gradient-to-r ${lesson.color} text-white px-4 pt-8 pb-6 rounded-b-3xl`}>
        <div className="max-w-lg mx-auto">
          <Link href="/lessons" className="text-white/80 text-sm mb-2 block">← Back to Lessons</Link>
          <div className="flex items-center gap-3">
            <span className="text-4xl">{lesson.icon}</span>
            <div>
              <h1 className="text-xl font-extrabold">{lesson.title}</h1>
              <p className="text-white/80 text-sm">{lesson.category} • {lesson.duration} • Ages {lesson.ageGroup}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 mt-6">
        {!quizStarted ? (
          <>
            <div className="flex items-center gap-2 mb-4">
              {lesson.content.map((_, i) => (
                <div key={i} className={`flex-1 h-2 rounded-full ${i <= step ? 'bg-green-500' : 'bg-gray-200'}`} />
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100 min-h-[200px] flex flex-col justify-between">
              <div>
                <p className="text-xs text-gray-400 font-bold mb-2">Step {step + 1} of {totalSteps}</p>
                <p className="text-lg text-gray-800 font-medium leading-relaxed">{lesson.content[step]}</p>
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
                  className="px-4 py-2 rounded-xl text-sm font-bold text-gray-400 disabled:opacity-30">← Back</button>
                {step < totalSteps - 1 ? (
                  <button onClick={() => setStep(s => s + 1)}
                    className="bg-green-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-green-600 transition-colors">Next →</button>
                ) : (
                  <button onClick={() => setQuizStarted(true)}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-xl text-sm font-bold hover:shadow-lg transition-all animate-pulse">Take Quiz! 🧠</button>
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-4">
              {quiz.map((_, i) => (
                <div key={i} className={`flex-1 h-2 rounded-full ${i < currentQ ? 'bg-green-500' : i === currentQ ? 'bg-yellow-400' : 'bg-gray-200'}`} />
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-green-100">
              <p className="text-xs text-gray-400 font-bold mb-1">Question {currentQ + 1} of {quiz.length}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${quiz[currentQ].difficulty === 'easy' ? 'bg-green-100 text-green-600' : quiz[currentQ].difficulty === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                {quiz[currentQ].difficulty}
              </span>
              <h3 className="text-lg font-bold text-gray-800 mt-3 mb-4">{quiz[currentQ].question}</h3>
              <div className="space-y-2">
                {quiz[currentQ].options.map((option, idx) => {
                  let btnClass = 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-green-50 hover:border-green-300';
                  if (selected !== null) {
                    if (idx === quiz[currentQ].correct) btnClass = 'bg-green-100 border-green-400 text-green-800';
                    else if (idx === selected) btnClass = 'bg-red-100 border-red-400 text-red-800';
                    else btnClass = 'bg-gray-50 border-gray-200 text-gray-400';
                  }
                  return (
                    <button key={idx} onClick={() => handleAnswer(idx)}
                      className={`w-full text-left p-4 rounded-xl border-2 font-medium transition-all ${btnClass}`}>
                      <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>{option}
                      {selected !== null && idx === quiz[currentQ].correct && <span className="float-right">✅</span>}
                      {selected === idx && idx !== quiz[currentQ].correct && <span className="float-right">❌</span>}
                    </button>
                  );
                })}
              </div>
              {selected !== null && (
                <div className={`mt-4 p-3 rounded-xl text-sm ${selected === quiz[currentQ].correct ? 'bg-green-50 text-green-700' : 'bg-orange-50 text-orange-700'}`}>
                  <p className="font-bold">{selected === quiz[currentQ].correct ? '🎉 Correct!' : '💡 Not quite!'}</p>
                  <p>{quiz[currentQ].explanation}</p>
                </div>
              )}
              {selected !== null && (
                <button onClick={nextQuestion}
                  className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-all">
                  {currentQ < quiz.length - 1 ? 'Next Question →' : 'See Results 🏆'}
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <BottomNav />
    </div>
  );
}
