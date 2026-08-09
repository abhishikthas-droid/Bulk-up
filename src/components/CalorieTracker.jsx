import React, { useState } from 'react';
import { Utensils, Plus, Trash2, Check, Flame, Award, RotateCcw, Sparkles } from 'lucide-react';
import { quickAddFoods } from '../data/defaultFoods';
import { calculateBulkingTarget, calculateProteinTarget, calculateMaintenanceCalories } from '../utils/healthCalculations';

export function CalorieTracker({ dailyMeals, setDailyMeals, userProfile }) {
  const [selectedMealSlot, setSelectedMealSlot] = useState('breakfast');
  const [customItem, setCustomItem] = useState({ name: '', calories: '', protein: '' });

  const maintenance = calculateMaintenanceCalories(userProfile.weight, userProfile.height, userProfile.age, userProfile.sex, userProfile.activityLevel);
  const bulkingTarget = calculateBulkingTarget(maintenance);
  const proteinTarget = calculateProteinTarget(userProfile.weight);

  const mealCategories = [
    { id: 'breakfast', label: 'Breakfast', icon: '🌅', subtitle: '7:30 AM - 8:30 AM' },
    { id: 'midMorning', label: 'Mid-morning', icon: '🥤', subtitle: '10:30 AM - 11:00 AM' },
    { id: 'lunch', label: 'Lunch', icon: '🍚', subtitle: '1:00 PM - 2:00 PM' },
    { id: 'eveningSnack', label: 'Evening Snack', icon: '☕', subtitle: '4:30 PM - 5:30 PM' },
    { id: 'dinner', label: 'Dinner', icon: '🫓', subtitle: '8:00 PM - 9:00 PM' },
    { id: 'beforeSleep', label: 'Before Sleep', icon: '🥛', subtitle: '10:00 PM - 10:30 PM' }
  ];

  // Calculate total consumed
  const totalCaloriesConsumed = Object.values(dailyMeals).flatMap(m => m || []).reduce((acc, item) => acc + (Number(item.calories) || 0), 0);
  const totalProteinConsumed = Object.values(dailyMeals).flatMap(m => m || []).reduce((acc, item) => acc + (Number(item.protein) || 0), 0);
  const caloriesRemaining = Math.max(bulkingTarget - totalCaloriesConsumed, 0);

  const calorieProgressPct = Math.min(Math.round((totalCaloriesConsumed / bulkingTarget) * 100), 100);
  const proteinProgressPct = Math.min(Math.round((totalProteinConsumed / proteinTarget) * 100), 100);

  // Quick Add Item
  const handleQuickAdd = (food) => {
    const newItem = {
      id: Date.now().toString(),
      name: food.name,
      calories: food.calories,
      protein: food.protein
    };
    setDailyMeals(prev => ({
      ...prev,
      [selectedMealSlot]: [...(prev[selectedMealSlot] || []), newItem]
    }));
  };

  // Custom Item Add
  const handleAddCustomItem = (e) => {
    e.preventDefault();
    if (!customItem.name || !customItem.calories) return;

    const newItem = {
      id: Date.now().toString(),
      name: customItem.name,
      calories: Number(customItem.calories) || 0,
      protein: Number(customItem.protein) || 0
    };

    setDailyMeals(prev => ({
      ...prev,
      [selectedMealSlot]: [...(prev[selectedMealSlot] || []), newItem]
    }));

    setCustomItem({ name: '', calories: '', protein: '' });
  };

  // Remove Item
  const handleRemoveItem = (slot, itemId) => {
    setDailyMeals(prev => ({
      ...prev,
      [slot]: prev[slot].filter(item => item.id !== itemId)
    }));
  };

  // Reset Meals
  const handleResetMeals = () => {
    setDailyMeals({
      breakfast: [],
      midMorning: [],
      lunch: [],
      eveningSnack: [],
      dinner: [],
      beforeSleep: []
    });
  };

  // Circular progress math
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (calorieProgressPct / 100) * circumference;

  return (
    <section id="calories" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full mb-3">
              <Utensils className="w-3.5 h-3.5" />
              <span>Daily Fuel Logger</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Daily Calorie & <span className="text-gradient-cyan">Macro Tracker</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Log your 6 daily meals with instant quick-add Kerala foods to stay in your surplus zone.
            </p>
          </div>

          <button
            onClick={handleResetMeals}
            className="glass-pill px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-rose-400 flex items-center space-x-1.5 hover:border-rose-500/30 transition-colors self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Clear Today's Log</span>
          </button>
        </div>

        {/* Progress Metrics Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Progress Ring Card */}
          <div className="lg:col-span-5 glass-card rounded-3xl p-6 border border-white/10 flex flex-col sm:flex-row items-center justify-around gap-6">
            
            {/* SVG Ring */}
            <div className="relative w-40 h-40 flex items-center justify-center shrink-0">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  className="stroke-slate-800"
                  strokeWidth="12"
                  fill="transparent"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  className="stroke-emerald-400 transition-all duration-700 ease-out"
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-white block tracking-tight">
                  {calorieProgressPct}%
                </span>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  Surplus Goal
                </span>
              </div>
            </div>

            {/* Consumed / Remaining Stats */}
            <div className="space-y-4 text-center sm:text-left w-full">
              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[11px] text-slate-400 uppercase font-semibold block">Total Consumed</span>
                <div className="flex items-baseline space-x-1 text-emerald-400">
                  <span className="text-2xl font-extrabold">{totalCaloriesConsumed}</span>
                  <span className="text-xs font-semibold text-slate-400">/ {bulkingTarget} kcal</span>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[11px] text-slate-400 uppercase font-semibold block">Calories Remaining</span>
                <div className="flex items-baseline space-x-1 text-cyan-400">
                  <span className="text-2xl font-extrabold">{caloriesRemaining}</span>
                  <span className="text-xs font-semibold text-slate-400">kcal short</span>
                </div>
              </div>

              <div className="bg-slate-900/60 p-3 rounded-2xl border border-white/5">
                <span className="text-[11px] text-slate-400 uppercase font-semibold block">Protein Consumed</span>
                <div className="flex items-baseline space-x-1 text-purple-400">
                  <span className="text-2xl font-extrabold">{totalProteinConsumed}g</span>
                  <span className="text-xs font-semibold text-slate-400">/ {proteinTarget}g</span>
                </div>
              </div>
            </div>

          </div>

          {/* Quick Add Foods Grid */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Quick-Add Kerala Foods to Log</span>
              </h3>
              <span className="text-xs text-slate-400">Tap to add into <span className="text-emerald-400 font-bold capitalize">{selectedMealSlot}</span></span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-56 overflow-y-auto pr-1">
              {quickAddFoods.map((food) => (
                <button
                  key={food.id}
                  onClick={() => handleQuickAdd(food)}
                  className="glass-pill p-2.5 rounded-xl text-left hover:border-emerald-500/40 hover:bg-slate-800/80 transition-all flex items-center space-x-2 group cursor-pointer"
                >
                  <span className="text-xl">{food.icon}</span>
                  <div className="truncate">
                    <span className="text-xs font-bold text-slate-200 block truncate group-hover:text-emerald-400">
                      {food.name}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      +{food.calories} kcal | +{food.protein}g P
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* 6 Meals Slots Section */}
        <div className="space-y-4">
          
          {/* Meal Slot Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {mealCategories.map((meal) => {
              const items = dailyMeals[meal.id] || [];
              const mealCalories = items.reduce((a, b) => a + (Number(b.calories) || 0), 0);
              const isActive = selectedMealSlot === meal.id;

              return (
                <button
                  key={meal.id}
                  onClick={() => setSelectedMealSlot(meal.id)}
                  className={`p-3.5 rounded-2xl text-left transition-all cursor-pointer ${
                    isActive
                      ? 'glass-card border-emerald-500/50 bg-emerald-500/10 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-500/40'
                      : 'glass-card border-white/5 hover:border-white/20 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xl">{meal.icon}</span>
                    <span className="text-xs font-bold text-emerald-400">
                      {mealCalories} kcal
                    </span>
                  </div>
                  <span className="text-xs font-bold text-white block truncate">{meal.label}</span>
                  <span className="text-[10px] text-slate-400 block truncate">{meal.subtitle}</span>
                </button>
              );
            })}
          </div>

          {/* Active Slot Detailed Log Card */}
          <div className="glass-card rounded-3xl p-6 border border-white/10 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <span className="capitalize">{selectedMealSlot} Log</span>
                </h3>
                <p className="text-xs text-slate-400">Add custom food items or select from quick add list above</p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-400 block">Logged for this meal</span>
                <span className="text-xl font-extrabold text-emerald-400">
                  {(dailyMeals[selectedMealSlot] || []).reduce((a, b) => a + (Number(b.calories) || 0), 0)} kcal
                </span>
              </div>
            </div>

            {/* Food items list for selected meal */}
            <div className="space-y-2.5">
              {(dailyMeals[selectedMealSlot] || []).length === 0 ? (
                <div className="text-center py-8 border border-dashed border-slate-800 rounded-2xl">
                  <Utensils className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="text-xs text-slate-400 font-medium">No foods logged for this meal slot yet.</p>
                  <p className="text-[11px] text-slate-500 mt-1">Tap a quick-add chip above or use the custom form below!</p>
                </div>
              ) : (
                (dailyMeals[selectedMealSlot] || []).map((item) => (
                  <div
                    key={item.id}
                    className="glass-pill p-3.5 rounded-2xl flex items-center justify-between border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-900 flex items-center justify-center text-xs font-bold text-emerald-400">
                        ✓
                      </div>
                      <div>
                        <span className="text-sm font-bold text-white block">{item.name}</span>
                        <span className="text-xs text-slate-400">
                          {item.calories} kcal {item.protein ? `| ${item.protein}g protein` : ''}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveItem(selectedMealSlot, item.id)}
                      className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Remove food item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Custom Item Form */}
            <form onSubmit={handleAddCustomItem} className="pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
              <div className="sm:col-span-5">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Custom Food Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Pazham Pori (2 pcs)"
                  value={customItem.name}
                  onChange={(e) => setCustomItem(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Calories (kcal)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 250"
                  value={customItem.calories}
                  onChange={(e) => setCustomItem(prev => ({ ...prev, calories: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Protein (g)
                </label>
                <input
                  type="number"
                  placeholder="e.g. 8"
                  value={customItem.protein}
                  onChange={(e) => setCustomItem(prev => ({ ...prev, protein: e.target.value }))}
                  className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Item</span>
                </button>
              </div>
            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
