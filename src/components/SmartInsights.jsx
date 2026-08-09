import React from 'react';
import { Sparkles, Lightbulb, TrendingUp, CheckCircle, AlertTriangle, Info } from 'lucide-react';
import { generateSmartInsights } from '../utils/insightsGenerator';
import { calculateBulkingTarget, calculateProteinTarget, calculateMaintenanceCalories } from '../utils/healthCalculations';

export function SmartInsights({ dailyMeals, userProfile, weightLogs, waterMl, sleepHours }) {
  const maintenance = calculateMaintenanceCalories(userProfile.weight, userProfile.height, userProfile.age, userProfile.sex, userProfile.activityLevel);
  const bulkingTarget = calculateBulkingTarget(maintenance);
  const proteinTarget = calculateProteinTarget(userProfile.weight);

  const totalCalories = Object.values(dailyMeals).flatMap(m => m || []).reduce((acc, item) => acc + (Number(item.calories) || 0), 0);
  const totalProtein = Object.values(dailyMeals).flatMap(m => m || []).reduce((acc, item) => acc + (Number(item.protein) || 0), 0);

  const insights = generateSmartInsights({
    totalCalories,
    bulkingTarget,
    totalProtein,
    proteinTarget,
    waterMl,
    sleepHours,
    weightLogs,
    currentWeight: userProfile.weight
  });

  return (
    <section id="insights" className="py-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-0.5 shadow-lg shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Smart Insights Engine
            </h3>
            <p className="text-xs text-slate-400">Automated real-time recommendations tailored to your daily intake</p>
          </div>
        </div>

        {/* Dynamic Insight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((item) => {
            const isSuccess = item.type === 'success';
            const isWarning = item.type === 'warning';

            return (
              <div
                key={item.id}
                className={`glass-card p-5 rounded-3xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                  isSuccess
                    ? 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50'
                    : isWarning
                    ? 'border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50'
                    : 'border-cyan-500/30 bg-cyan-500/5 hover:border-cyan-500/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      isSuccess
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                        : isWarning
                        ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                        : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                    }`}>
                      {item.badge}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.message}</p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 mt-4 flex items-center justify-between text-[11px] text-slate-400">
                  <span>AI Coaching Engine</span>
                  <span className="font-semibold text-emerald-400">Active</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
