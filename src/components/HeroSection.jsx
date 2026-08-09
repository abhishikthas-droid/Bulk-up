import React from 'react';
import { ArrowRight, Flame, Sparkles, Activity, ShieldCheck, TrendingUp, Target } from 'lucide-react';
import { calculateBMI } from '../utils/healthCalculations';

export function HeroSection({ userProfile, onStartBulk, onViewMealPlan }) {
  const { bmi, category, color, badgeBg } = calculateBMI(userProfile.weight, userProfile.height);

  return (
    <section id="hero" className="relative min-h-[90vh] pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none animate-float-slow" />
      <div className="absolute top-20 left-10 w-80 h-80 bg-purple-500/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider shadow-lg shadow-emerald-500/10">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin-slow" />
              <span>Tailored for 14–19 Year Kerala Students</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              BulkUp <span className="text-gradient-emerald">Kerala</span>
            </h1>

            {/* Tagline */}
            <p className="text-xl sm:text-2xl font-medium text-cyan-300/90 tracking-wide">
              Healthy Weight Gain Planner for Kerala Students
            </p>

            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Designed specifically for Kerala teens looking to gain healthy muscle mass from <span className="text-white font-semibold">{userProfile.weight} kg</span> up to <span className="text-emerald-400 font-semibold">{userProfile.goalWeight} kg</span>. Powered by local Kerala cuisine, science-backed calorie surpluses, and beginner home workouts.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={onStartBulk}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-slate-950 font-bold text-base hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <Flame className="w-5 h-5 fill-slate-950" />
                <span>Start My Bulk</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onViewMealPlan}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-card text-slate-200 hover:text-white font-semibold text-base border border-white/15 hover:border-emerald-500/40 hover:bg-slate-800/60 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span>View Meal Plan</span>
              </button>
            </div>

            {/* Highlight Trust Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center space-x-2 text-slate-400 text-xs sm:text-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Free & Local</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 text-xs sm:text-sm">
                <TrendingUp className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>0.3-0.5 kg / week</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400 text-xs sm:text-sm">
                <Target className="w-4 h-4 text-purple-400 shrink-0" />
                <span>Kerala Diet Based</span>
              </div>
            </div>

          </div>

          {/* Right Column: Mini BMI & Quick Overview Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative group hover:border-emerald-500/30 transition-all">
              
              {/* Subtle badge */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Live Health Profile</span>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeBg}`}>
                  {category}
                </span>
              </div>

              {/* BMI Card Display */}
              <div className="bg-slate-950/60 rounded-2xl p-5 border border-white/5 mb-6 text-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-1">
                  Current Body Mass Index
                </span>
                <div className="flex items-baseline justify-center space-x-2">
                  <span className="text-5xl font-extrabold text-white tracking-tight">{bmi}</span>
                  <span className="text-sm font-semibold text-slate-400">kg/m²</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2.5 mt-4 overflow-hidden p-0.5">
                  <div 
                    className="bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${Math.min(Math.max((bmi / 25) * 100, 15), 100)}%` }}
                  />
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Standard BMI for 173 cm, {userProfile.weight} kg: <span className="font-semibold text-amber-300">15.2 (Underweight)</span>
                </p>
              </div>

              {/* Target Quick Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[11px] text-slate-400 uppercase font-medium block">Current Weight</span>
                  <span className="text-lg font-bold text-white">{userProfile.weight} kg</span>
                </div>
                <div className="bg-slate-900/50 p-3.5 rounded-xl border border-white/5">
                  <span className="text-[11px] text-slate-400 uppercase font-medium block">Goal Weight</span>
                  <span className="text-lg font-bold text-emerald-400">{userProfile.goalWeight} kg</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Target Gain Range:</span>
                <span className="font-bold text-cyan-300">+5.0 to +7.5 kg</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
