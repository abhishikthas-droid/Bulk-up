import React from 'react';
import { Activity, Flame, Zap, Dumbbell, Award, ArrowUpRight } from 'lucide-react';
import { calculateBMI, calculateMaintenanceCalories, calculateBulkingTarget, calculateProteinTarget } from '../utils/healthCalculations';

export function StatCards({ userProfile }) {
  const { weight, height, age, sex, activityLevel } = userProfile;
  const { bmi, category, color, badgeBg } = calculateBMI(weight, height);
  const maintenance = calculateMaintenanceCalories(weight, height, age, sex, activityLevel);
  const bulkingTarget = calculateBulkingTarget(maintenance);
  const proteinTarget = calculateProteinTarget(weight);

  const stats = [
    {
      id: 'bmi',
      title: 'Current BMI',
      value: bmi,
      unit: 'kg/m²',
      badge: category,
      badgeColor: badgeBg,
      description: 'Ideal range: 18.5 - 24.9',
      icon: Activity,
      gradient: 'from-amber-500/20 to-orange-500/10',
      iconColor: 'text-amber-400'
    },
    {
      id: 'maintenance',
      title: 'Maintenance Energy',
      value: maintenance.toLocaleString(),
      unit: 'kcal / day',
      badge: 'Base Intake',
      badgeColor: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
      description: 'Mifflin-St Jeor daily burn',
      icon: Zap,
      gradient: 'from-blue-500/20 to-cyan-500/10',
      iconColor: 'text-blue-400'
    },
    {
      id: 'bulking',
      title: 'Bulking Target',
      value: bulkingTarget.toLocaleString(),
      unit: 'kcal / day',
      badge: '+400 kcal Surplus',
      badgeColor: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
      description: 'Optimal for 0.3–0.5kg/week',
      icon: Flame,
      gradient: 'from-emerald-500/20 to-teal-500/10',
      iconColor: 'text-emerald-400'
    },
    {
      id: 'protein',
      title: 'Daily Protein Target',
      value: proteinTarget,
      unit: 'grams / day',
      badge: '1.5g / kg Bodyweight',
      badgeColor: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
      description: 'For muscle tissue synthesis',
      icon: Dumbbell,
      gradient: 'from-cyan-500/20 to-purple-500/10',
      iconColor: 'text-cyan-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.id}
            className="glass-card glass-card-hover rounded-3xl p-6 border border-white/10 relative overflow-hidden group"
          >
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.gradient} rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500`} />

            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center ${stat.iconColor} shadow-lg`}>
                <Icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${stat.badgeColor}`}>
                {stat.badge}
              </span>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">
                {stat.title}
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {stat.unit}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                <span>{stat.description}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
