/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Target, 
  Wallet, 
  TrendingUp, 
  Coins, 
  Plus, 
  RotateCcw,
  Waves
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [goal, setGoal] = useState<number>(100000);
  const [current, setCurrent] = useState<number>(25000);
  const [tempAdd, setTempAdd] = useState<string>('');

  const percentage = (current / (goal || 1)) * 100;
  const displayPercentage = Math.min(percentage, 100);
  const isOverflowing = current > goal;

  const handleModifyMoney = (isAdd: boolean) => {
    const val = parseFloat(tempAdd);
    if (!isNaN(val)) {
      if (isAdd) {
        setCurrent(prev => prev + val);
      } else {
        setCurrent(prev => Math.max(prev - val, 0));
      }
      setTempAdd('');
    }
  };

  const resetProgress = () => {
    if (confirm('Вы уверены, что хотите сбросить прогресс?')) {
      setCurrent(0);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-blue-500/30">
      {/* Header */}
      <header className="p-6 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Target className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Копилка</h1>
          </div>
          <button 
            onClick={resetProgress}
            className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-zinc-400 hover:text-red-400"
            title="Сбросить прогресс"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Controls Section */}
        <section className="space-y-8">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Wallet className="text-blue-500 w-6 h-6" />
              Настройки цели
            </h2>

            {/* Goal Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 ml-1">Сумма цели (₽)</label>
              <div className="relative">
                <input 
                  type="number" 
                  value={goal}
                  onChange={(e) => setGoal(Number(e.target.value))}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 text-xl font-bold focus:ring-2 focus:ring-blue-600 outline-none transition-all"
                  placeholder="Например: 100000"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₽</div>
              </div>
            </div>

            {/* Current Balance Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 ml-1">Текущие накопления (₽)</label>
              <div className="relative">
                <input 
                  type="text" 
                  readOnly
                  value={current.toLocaleString()}
                  className="w-full bg-zinc-900/50 border border-zinc-800 rounded-2xl px-5 py-4 text-xl font-bold text-blue-400 outline-none cursor-default"
                />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 text-zinc-500 font-bold">₽</div>
              </div>
              <p className="text-[10px] text-zinc-500 ml-1 uppercase tracking-wider font-bold">Только для чтения</p>
            </div>

            {/* Quick Actions */}
            <div className="p-6 rounded-3xl bg-zinc-900 border border-zinc-800 space-y-4">
              <h3 className="font-bold flex items-center gap-2 text-zinc-400 text-sm uppercase tracking-tight">
                <Plus className="w-4 h-4" /> Изменить баланс
              </h3>
              <div className="flex flex-col gap-3">
                <input 
                  type="number" 
                  value={tempAdd}
                  onChange={(e) => setTempAdd(e.target.value)}
                  placeholder="Введите сумму..."
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-blue-500 text-lg font-medium"
                />
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleModifyMoney(true)}
                    className="bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" /> Добавить
                  </button>
                  <button 
                    onClick={() => handleModifyMoney(false)}
                    className="bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2"
                  >
                    <div className="w-4 h-0.5 bg-current rounded-full" /> Вычесть
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="text-zinc-500 text-xs uppercase font-bold mb-1">Осталось</div>
              <div className="text-lg font-bold">{(goal - current).toLocaleString()} ₽</div>
            </div>
            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800">
              <div className="text-zinc-500 text-xs uppercase font-bold mb-1">Прогресс</div>
              <div className="text-lg font-bold text-blue-400">{percentage.toFixed(1)}%</div>
            </div>
          </div>
        </section>

        {/* Visual Section (The Glass) */}
        <section className="flex flex-col items-center justify-center py-10">
          <div className="relative w-64 h-96">
            {/* Overflowing Water (Outside the glass) */}
            <AnimatePresence>
              {isOverflowing && (
                <>
                  {/* Left Spill */}
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: '100%', opacity: 0.6 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="absolute top-2 -left-1 w-3 bg-blue-400/60 rounded-full z-0 blur-[1px]"
                    style={{ originY: 0 }}
                  />
                  {/* Right Spill */}
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: '80%', opacity: 0.5 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="absolute top-4 -right-1 w-2 bg-blue-400/50 rounded-full z-0 blur-[1px]"
                    style={{ originY: 0 }}
                  />
                </>
              )}
            </AnimatePresence>

            {/* Glass Container */}
            <div className="absolute inset-0 border-4 border-zinc-700/50 rounded-b-[40px] rounded-t-lg overflow-hidden bg-zinc-900/30 backdrop-blur-sm z-10 shadow-2xl">
              {/* Water Level */}
              <motion.div 
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-600 to-blue-400"
                initial={{ height: 0 }}
                animate={{ height: `${displayPercentage}%` }}
                transition={{ type: 'spring', stiffness: 50, damping: 15 }}
              >
                {/* Wave Overlays */}
                <div className="absolute -top-8 left-0 w-[200%] h-16 opacity-50 animate-wave pointer-events-none">
                  <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full fill-blue-400">
                    <path d="M0 50 C 150 50 350 0 500 50 C 650 100 850 50 1000 50 V 100 H 0 Z" />
                  </svg>
                </div>
                <div className="absolute -top-6 left-0 w-[200%] h-16 opacity-30 animate-wave-slow pointer-events-none">
                  <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full fill-blue-300">
                    <path d="M0 50 C 150 0 350 100 500 50 C 650 0 850 100 1000 50 V 100 H 0 Z" />
                  </svg>
                </div>
                <div className="absolute -top-4 left-0 w-[200%] h-16 opacity-20 animate-wave pointer-events-none" style={{ animationDuration: '3s', animationDirection: 'reverse' }}>
                  <svg viewBox="0 0 1000 100" preserveAspectRatio="none" className="w-full h-full fill-white">
                    <path d="M0 50 C 150 100 350 0 500 50 C 650 100 850 0 1000 50 V 100 H 0 Z" />
                  </svg>
                </div>

                {/* Bubbles */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute bg-white/20 rounded-full"
                      style={{ 
                        width: Math.random() * 10 + 5, 
                        height: Math.random() * 10 + 5,
                        left: `${Math.random() * 100}%`,
                        bottom: '-20px'
                      }}
                      animate={{ 
                        bottom: '120%',
                        opacity: [0, 1, 0],
                        x: [0, (Math.random() - 0.5) * 40]
                      }}
                      transition={{ 
                        duration: Math.random() * 3 + 2, 
                        repeat: Infinity,
                        delay: Math.random() * 5
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Glass Reflections */}
              <div className="absolute top-0 left-4 w-2 h-full bg-white/5 rounded-full z-20" />
              <div className="absolute top-10 right-6 w-1 h-32 bg-white/5 rounded-full z-20" />
            </div>

            {/* Percentage Badge */}
            <div className="absolute -right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
              <div className="h-px w-8 bg-zinc-700" />
              <span className="text-2xl font-black text-blue-500 rotate-90 origin-center">
                {Math.round(percentage)}%
              </span>
              <div className="h-px w-8 bg-zinc-700" />
            </div>
          </div>

          <div className="mt-12 text-center space-y-2">
            <div className="text-zinc-500 text-sm font-medium flex items-center justify-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Ваша цель: <span className="text-zinc-100 font-bold">{goal.toLocaleString()} ₽</span>
            </div>
            {percentage >= 100 && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-emerald-400 font-bold text-lg flex items-center gap-2"
              >
                <Coins className="w-6 h-6" /> Цель достигнута!
              </motion.div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
