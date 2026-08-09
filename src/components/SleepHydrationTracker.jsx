import React from 'react';
import { Droplets, Moon, CheckCircle2, Sparkles, Award } from 'lucide-react';

export function SleepHydrationTracker({ waterMl, setWaterMl, sleepHours, setSleepHours }) {
  // Water Progress (Target 2500 ml)
  const waterTarget = 2500;
  const waterPct = Math.min(Math.round((waterMl / waterTarget) * 100), 100);

  // Sleep Progress (Target 9 hours)
  const sleepTarget = 9;
  const sleepPct = Math.min(Math.round((sleepHours / sleepTarget) * 100), 100);

  return (
    <section id="wellness" className="py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-400 p-0.5 shadow-lg shadow-blue-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Droplets className="w-5 h-5 text-blue-400" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Sleep & Hydration Tracker</h3>
            <p className="text-xs text-slate-400">Essential recovery pillars for healthy bodyweight gain</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Card 1: Water Intake Tracker */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Daily Water Intake</h4>
                  <span className="text-xs text-slate-400">Recommended Target: 2.0 – 2.5 Liters</span>
                </div>
              </div>

              <span className="text-2xl font-extrabold text-blue-400">{waterMl} ml</span>
            </div>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-400">
                <span>0 ml</span>
                <span>1,250 ml</span>
                <span>2,500 ml (Target)</span>
              </div>
              <input
                type="range"
                min="0"
                max="2500"
                step="50"
                value={waterMl}
                onChange={(e) => setWaterMl(Number(e.target.value))}
                className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-blue-400"
              />
            </div>

            {/* Circular Progress Meter */}
            <div className="flex items-center justify-between p-4 bg-slate-900/60 rounded-2xl border border-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full border-4 border-blue-500/30 border-t-blue-400 flex items-center justify-center font-bold text-xs text-white">
                  {waterPct}%
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    {waterMl >= 2000 ? 'Optimal Hydration Achieved!' : `${2500 - waterMl} ml remaining`}
                  </span>
                  <span className="text-[11px] text-slate-400">Helps digest extra calories & transport amino acids</span>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-xs">
                <button
                  onClick={() => setWaterMl(Math.min(waterMl + 250, 2500))}
                  className="px-3 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 font-bold border border-blue-500/30 transition-colors"
                >
                  +250 ml Glass
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Sleep Duration Tracker */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
                  <Moon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Sleep & Recovery Duration</h4>
                  <span className="text-xs text-slate-400">Recommended Target: 8 – 9 Hours</span>
                </div>
              </div>

              <span className="text-2xl font-extrabold text-purple-400">{sleepHours} hrs</span>
            </div>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-400">
                <span>0 h</span>
                <span>5 h</span>
                <span>8-9 h (Target)</span>
                <span>10 h</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={sleepHours}
                onChange={(e) => setSleepHours(Number(e.target.value))}
                className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-purple-400"
              />
            </div>

            {/* Circular Progress Meter */}
            <div className="flex items-center justify-between p-4 bg-slate-900/60 rounded-2xl border border-white/5">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full border-4 border-purple-500/30 border-t-purple-400 flex items-center justify-center font-bold text-xs text-white">
                  {sleepPct}%
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">
                    {sleepHours >= 8 ? 'Ideal Growth Hormone Secretion!' : 'Need more rest tonight'}
                  </span>
                  <span className="text-[11px] text-slate-400">Human Growth Hormone (HGH) peaks during deep sleep</span>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-xs">
                <button
                  onClick={() => setSleepHours(Math.min(sleepHours + 1, 10))}
                  className="px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 font-bold border border-purple-500/30 transition-colors"
                >
                  +1 Hour
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
