import React, { useEffect } from 'react';
import { Award, CheckCircle2, Lock, Sparkles, Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

export function MilestonesSection({ currentWeight }) {
  const milestones = [
    {
      id: 'm47',
      targetWeight: 47.0,
      title: 'Initial Mass Spike',
      description: '+1.5 kg gained. Initial glycogen stores & healthy muscle tone achieved.',
      badge: 'Level 1 Unlocked',
      icon: '🌱'
    },
    {
      id: 'm49',
      targetWeight: 49.0,
      title: 'Structural Transformation',
      description: '+3.5 kg gained. Noticeable shoulder width & strength boost.',
      badge: 'Level 2 Unlocked',
      icon: '⚡'
    },
    {
      id: 'm50',
      targetWeight: 50.0,
      title: 'Primary Milestone: 50 kg',
      description: 'Major Goal Reached! Transitioned out of severe underweight category.',
      badge: 'GOLDEN MILESTONE',
      icon: '🏆'
    },
    {
      id: 'm53',
      targetWeight: 53.0,
      title: 'Ultimate Goal Target: 53 kg',
      description: 'Peak Athletic Teen Weight for 173 cm height achieved!',
      badge: 'MASTER BULKER',
      icon: '👑'
    }
  ];

  // Trigger confetti when 50kg or 53kg is reached
  useEffect(() => {
    if (currentWeight >= 50) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore fallback
      }
    }
  }, [currentWeight]);

  return (
    <section id="milestones" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-amber-400 uppercase tracking-widest bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full mb-3">
              <Trophy className="w-3.5 h-3.5" />
              <span>Weight Gain Badges</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Progress <span className="text-gradient-emerald">Milestones</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Unlock milestone badges automatically as your weight increases towards 50–53 kg.
            </p>
          </div>
        </div>

        {/* Milestone Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {milestones.map((m) => {
            const isAchieved = currentWeight >= m.targetWeight;

            return (
              <div
                key={m.id}
                className={`glass-card p-6 rounded-3xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between group ${
                  isAchieved
                    ? 'border-emerald-500/50 bg-emerald-500/10 shadow-2xl shadow-emerald-500/10 ring-1 ring-emerald-500/30'
                    : 'border-white/10 opacity-60 hover:opacity-80'
                }`}
              >
                {/* Background glow for achieved */}
                {isAchieved && (
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl">{m.icon}</span>
                    <span className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      isAchieved
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                        : 'bg-slate-900 border-white/10 text-slate-500'
                    }`}>
                      {m.badge}
                    </span>
                  </div>

                  <div className="mb-2">
                    <span className="text-2xl font-black text-white block tracking-tight">
                      {m.targetWeight} kg
                    </span>
                    <h3 className="text-sm font-bold text-slate-200 mt-1">{m.title}</h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">{m.description}</p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 mt-4 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-400">Status:</span>
                  {isAchieved ? (
                    <span className="font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Achieved!
                    </span>
                  ) : (
                    <span className="font-semibold text-slate-500 flex items-center gap-1">
                      <Lock className="w-3.5 h-3.5" /> Locked ({m.targetWeight - currentWeight > 0 ? `+${(m.targetWeight - currentWeight).toFixed(1)}kg left` : 'Locked'})
                    </span>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
