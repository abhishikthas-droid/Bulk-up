import React, { useState } from 'react';
import { Calendar, CheckCircle2, Circle, Sparkles, Utensils, Award, ChevronRight } from 'lucide-react';
import { keralaMealPlanData } from '../data/keralaMealPlan';

export function WeeklyMealPlan({ completedMeals, setCompletedMeals }) {
  const [activeDayIndex, setActiveDayIndex] = useState(0);

  const activeDayPlan = keralaMealPlanData[activeDayIndex];

  // Toggle completed meal checkbox
  const toggleMealCompletion = (dayName, mealKey) => {
    const key = `${dayName}-${mealKey}`;
    setCompletedMeals(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Count total completed for active day
  const activeDayMealsList = Object.keys(activeDayPlan.meals);
  const completedCount = activeDayMealsList.filter(
    mKey => completedMeals[`${activeDayPlan.day}-${mKey}`]
  ).length;
  const activeDayProgress = Math.round((completedCount / activeDayMealsList.length) * 100);

  return (
    <section id="mealplan" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>Authentic Kerala Nutrition</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              7-Day Kerala <span className="text-gradient-emerald">Bulk Timetable</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Traditional high-calorie Kerala dishes designed for maximum nutrient absorption and muscle growth.
            </p>
          </div>

          <div className="glass-pill px-4 py-2 rounded-2xl flex items-center space-x-3 self-start md:self-auto border border-emerald-500/30">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-bold block">Day Completion</span>
              <span className="text-sm font-extrabold text-emerald-400">
                {completedCount} / {activeDayMealsList.length} Meals Checked ({activeDayProgress}%)
              </span>
            </div>
          </div>
        </div>

        {/* 7-Day Day Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {keralaMealPlanData.map((dayPlan, index) => {
            const dayMealsKeys = Object.keys(dayPlan.meals);
            const dayDone = dayMealsKeys.filter(k => completedMeals[`${dayPlan.day}-${k}`]).length;
            const isSelected = activeDayIndex === index;

            return (
              <button
                key={dayPlan.day}
                onClick={() => setActiveDayIndex(index)}
                className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? 'glass-card border-emerald-500 bg-emerald-500/15 shadow-xl shadow-emerald-500/10 ring-1 ring-emerald-500/50'
                    : 'glass-card border-white/5 hover:border-white/20 opacity-80 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    Day {index + 1}
                  </span>
                  {dayDone === dayMealsKeys.length && (
                    <span className="text-emerald-400 text-xs" title="Day Complete!">✓</span>
                  )}
                </div>
                <span className="text-sm font-extrabold text-white block truncate">{dayPlan.day}</span>
                <span className="text-[11px] font-semibold text-emerald-400 block mt-1">
                  {dayPlan.totalCalories} kcal
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Day Detail Card */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <div className="flex items-center space-x-3">
                <h3 className="text-2xl font-bold text-white">{activeDayPlan.day} Menu</h3>
                <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
                  {activeDayPlan.title}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Targeting <span className="font-semibold text-emerald-400">{activeDayPlan.totalCalories} kcal</span> & <span className="font-semibold text-cyan-400">{activeDayPlan.totalProtein}g protein</span>
              </p>
            </div>

            {/* Day Progress bar */}
            <div className="w-full sm:w-48 bg-slate-900 rounded-full h-3 p-0.5 border border-white/5">
              <div
                className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${activeDayProgress}%` }}
              />
            </div>
          </div>

          {/* Meals List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(activeDayPlan.meals).map(([mealKey, meal]) => {
              const itemKey = `${activeDayPlan.day}-${mealKey}`;
              const isChecked = !!completedMeals[itemKey];

              const mealTitles = {
                breakfast: 'Breakfast (7:30 AM)',
                midMorning: 'Mid-Morning Shake (10:30 AM)',
                lunch: 'Kerala Lunch (1:30 PM)',
                eveningSnack: 'Evening Snack (4:30 PM)',
                dinner: 'Dinner (8:00 PM)',
                beforeSleep: 'Before Sleep (10:00 PM)'
              };

              return (
                <div
                  key={mealKey}
                  onClick={() => toggleMealCompletion(activeDayPlan.day, mealKey)}
                  className={`glass-pill p-4 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between ${
                    isChecked
                      ? 'border-emerald-500/40 bg-emerald-500/10 shadow-lg shadow-emerald-500/5'
                      : 'border-white/10 hover:border-white/20 hover:bg-slate-800/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {mealTitles[mealKey]}
                      </span>
                      <button className="text-slate-400 group-hover:text-emerald-400 transition-colors">
                        {isChecked ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 fill-emerald-400/20" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-500" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-start space-x-3 my-2">
                      <span className="text-3xl shrink-0">{meal.icon}</span>
                      <div>
                        <h4 className={`text-sm font-bold transition-colors ${isChecked ? 'text-emerald-300 line-through' : 'text-white'}`}>
                          {meal.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs mt-2">
                    <span className="font-bold text-emerald-400">{meal.calories} kcal</span>
                    <span className="font-semibold text-slate-400">{meal.protein}g protein</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
