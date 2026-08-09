import React, { useState, useEffect } from 'react';
import { Dumbbell, Play, Pause, RotateCcw, CheckCircle2, Flame, Award, Timer, Sparkles } from 'lucide-react';

export function WorkoutSection({ completedSets, setCompletedSets }) {
  const [activeTabDay, setActiveTabDay] = useState('Mon');
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [initialTimerSetting, setInitialTimerSetting] = useState(30);

  const exercises = [
    {
      id: 'pushups',
      name: 'Push-ups',
      target: '3 sets × 8–12 reps',
      sets: 3,
      desc: 'Builds chest, shoulder & triceps muscle density',
      icon: '💪',
      caloriesPerSet: 15
    },
    {
      id: 'squats',
      name: 'Bodyweight Squats',
      target: '3 sets × 15 reps',
      sets: 3,
      desc: 'Targets quads, hamstrings & glutes for lower body mass',
      icon: '🦵',
      caloriesPerSet: 20
    },
    {
      id: 'dips',
      name: 'Chair Dips',
      target: '3 sets × 10 reps',
      sets: 3,
      desc: 'Isolates triceps & upper chest thickness',
      icon: '🪑',
      caloriesPerSet: 12
    },
    {
      id: 'plank',
      name: 'Plank Hold',
      target: '3 sets × 30 seconds',
      sets: 3,
      desc: 'Strengthens core stability & posture',
      icon: '⏱️',
      caloriesPerSet: 15
    }
  ];

  // Timer Interval logic
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const startTimer = (seconds) => {
    setInitialTimerSetting(seconds);
    setTimerSeconds(seconds);
    setIsTimerRunning(true);
  };

  const toggleSet = (exId, setNum) => {
    const key = `${activeTabDay}-${exId}-${setNum}`;
    setCompletedSets(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Calculate completion percentage & burned calories
  const totalSetsCount = exercises.length * 3; // 12 total sets
  let totalCompletedCount = 0;
  let totalBurned = 0;

  exercises.forEach(ex => {
    for (let s = 1; s <= ex.sets; s++) {
      if (completedSets[`${activeTabDay}-${ex.id}-${s}`]) {
        totalCompletedCount++;
        totalBurned += ex.caloriesPerSet;
      }
    }
  });

  const completionPct = Math.round((totalCompletedCount / totalSetsCount) * 100);

  return (
    <section id="workout" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-purple-400 uppercase tracking-widest bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full mb-3">
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Beginner Muscle Stimulator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Beginner Home <span className="text-gradient-cyan">Workout Module</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Mon–Wed–Fri hyper-targeted compound movements to trigger healthy appetite and muscle growth.
            </p>
          </div>

          <div className="glass-pill px-4 py-2 rounded-2xl flex items-center space-x-3 self-start md:self-auto border border-purple-500/30">
            <Flame className="w-5 h-5 text-orange-400" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Est. Calories Burned</span>
              <span className="text-sm font-extrabold text-orange-400">~{totalBurned} kcal</span>
            </div>
          </div>
        </div>

        {/* Workout Days Switcher */}
        <div className="flex items-center space-x-3">
          {['Mon', 'Wed', 'Fri'].map((day) => {
            const isActive = activeTabDay === day;
            return (
              <button
                key={day}
                onClick={() => setActiveTabDay(day)}
                className={`px-6 py-3 rounded-2xl font-bold text-sm transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-lg shadow-cyan-500/20'
                    : 'glass-card border border-white/10 text-slate-300 hover:text-white'
                }`}
              >
                {day} Routine
              </button>
            );
          })}
        </div>

        {/* Progress & Interactive Rest Timer Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Progress Card */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-white/10 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {activeTabDay} Workout Completion Rate
                </span>
                <span className="text-lg font-extrabold text-emerald-400">
                  {completionPct}%
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-900 rounded-full h-4 p-0.5 border border-white/5">
                <div
                  className="bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[11px] text-slate-400 font-semibold block uppercase">Completed Sets</span>
                <span className="text-xl font-extrabold text-white">{totalCompletedCount} / {totalSetsCount}</span>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[11px] text-slate-400 font-semibold block uppercase">Muscle Stimulus</span>
                <span className="text-xl font-extrabold text-emerald-400">Hypertrophy</span>
              </div>
            </div>
          </div>

          {/* Rest / Exercise Timer Card */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-6 border border-white/10 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Timer className="w-5 h-5 text-cyan-400" />
                <span className="text-sm font-bold text-white">Exercise & Rest Timer</span>
              </div>
              <span className="text-xs text-slate-400">Optimal Rest: 60 sec</span>
            </div>

            <div className="flex items-center justify-between bg-slate-950/80 p-4 rounded-2xl border border-white/5 my-2">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-extrabold text-white font-mono tracking-tight">
                  {String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:
                  {String(timerSeconds % 60).padStart(2, '0')}
                </span>
                <span className="text-xs text-slate-400 font-semibold">
                  {isTimerRunning ? 'COUNTING DOWN...' : 'READY'}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`p-3 rounded-xl font-bold text-xs transition-colors flex items-center space-x-1 ${
                    isTimerRunning
                      ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                      : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(0);
                  }}
                  className="p-3 rounded-xl glass-pill text-slate-400 hover:text-white"
                  title="Reset Timer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Timer Preset Buttons */}
            <div className="flex items-center space-x-2 pt-2">
              <span className="text-xs text-slate-400 mr-1">Quick Presets:</span>
              <button
                onClick={() => startTimer(30)}
                className="px-3 py-1.5 rounded-xl glass-pill text-xs font-semibold text-cyan-300 hover:border-cyan-500/40"
              >
                30 Sec Rest
              </button>
              <button
                onClick={() => startTimer(60)}
                className="px-3 py-1.5 rounded-xl glass-pill text-xs font-semibold text-emerald-300 hover:border-emerald-500/40"
              >
                60 Sec Rest
              </button>
            </div>
          </div>

        </div>

        {/* Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {exercises.map((ex) => {
            return (
              <div
                key={ex.id}
                className="glass-card rounded-3xl p-6 border border-white/10 space-y-4 hover:border-white/20 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-4xl">{ex.icon}</span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{ex.name}</h3>
                      <span className="text-xs font-semibold text-cyan-400">{ex.target}</span>
                    </div>
                  </div>

                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-900 text-slate-300 border border-white/5">
                    ~{ex.caloriesPerSet * 3} kcal total
                  </span>
                </div>

                <p className="text-xs text-slate-400">{ex.desc}</p>

                {/* Sets Checkboxes */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-300">Mark Sets Complete:</span>

                  <div className="flex items-center space-x-2">
                    {[1, 2, 3].map((setNum) => {
                      const key = `${activeTabDay}-${ex.id}-${setNum}`;
                      const isDone = !!completedSets[key];

                      return (
                        <button
                          key={setNum}
                          onClick={() => toggleSet(ex.id, setNum)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1 ${
                            isDone
                              ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                              : 'bg-slate-900 border border-white/10 text-slate-400 hover:text-white'
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : null}
                          <span>Set {setNum}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
