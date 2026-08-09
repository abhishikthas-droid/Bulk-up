import React, { useState } from 'react';
import { User, Settings, Save, RotateCcw, Check, Sparkles, Scale, HeartPulse, Sliders } from 'lucide-react';
import { StatCards } from './StatCards';

export function ProfileSection({ userProfile, setUserProfile }) {
  const [formData, setFormData] = useState(userProfile);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'sex' || name === 'activityLevel' || name === 'dietType' ? value : Number(value) || value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUserProfile(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleResetDefault = () => {
    const defaultProfile = {
      age: 15,
      sex: 'male',
      height: 173,
      weight: 45.5,
      goalWeight: 51.5,
      activityLevel: 'moderate',
      mealsPerDay: 6,
      dietType: 'non-veg'
    };
    setFormData(defaultProfile);
    setUserProfile(defaultProfile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <section id="profile" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
              <User className="w-3.5 h-3.5" />
              <span>Personalized Profile</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              User Profile & <span className="text-gradient-emerald">Health Targets</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Customized for 15-year-old Kerala students targeting healthy 50–53 kg weight gain.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={handleResetDefault}
              className="glass-pill px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white flex items-center space-x-1.5 hover:border-slate-600 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>Reset Defaults</span>
            </button>
          </div>
        </div>

        {/* Dynamic Statistic Cards */}
        <StatCards userProfile={userProfile} />

        {/* Profile Setup Form Container */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 shadow-2xl relative">
          <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-cyan-400 shadow-inner">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Adjust Your Body Parameters</h3>
                <p className="text-xs text-slate-400">Updates formulas and target calorie metrics instantly</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-semibold animate-in fade-in">
                <Check className="w-4 h-4" />
                <span>Profile Saved & Updated!</span>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              
              {/* Age */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Age (Years)
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  min="10"
                  max="25"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                />
              </div>

              {/* Sex */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Biological Sex
                </label>
                <select
                  name="sex"
                  value={formData.sex}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                >
                  <option value="male" className="bg-slate-900 text-white">Male</option>
                  <option value="female" className="bg-slate-900 text-white">Female</option>
                </select>
              </div>

              {/* Height */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Height (cm)
                </label>
                <input
                  type="number"
                  name="height"
                  value={formData.height}
                  onChange={handleChange}
                  min="120"
                  max="220"
                  step="0.5"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                />
              </div>

              {/* Current Weight */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Current Weight (kg)
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  min="30"
                  max="120"
                  step="0.1"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                />
              </div>

              {/* Goal Weight */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Target Goal Weight (kg)
                </label>
                <input
                  type="number"
                  name="goalWeight"
                  value={formData.goalWeight}
                  onChange={handleChange}
                  min="40"
                  max="100"
                  step="0.5"
                  required
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                />
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Activity Level
                </label>
                <select
                  name="activityLevel"
                  value={formData.activityLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                >
                  <option value="sitting" className="bg-slate-900 text-white">Mostly sitting (School / Study)</option>
                  <option value="moderate" className="bg-slate-900 text-white">Moderate (Walking / Light Play)</option>
                  <option value="active" className="bg-slate-900 text-white">Active (Daily Sports / Gym)</option>
                </select>
              </div>

              {/* Meals per Day */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Meals Per Day
                </label>
                <select
                  name="mealsPerDay"
                  value={formData.mealsPerDay}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                >
                  <option value={4} className="bg-slate-900 text-white">4 Meals / Day</option>
                  <option value={5} className="bg-slate-900 text-white">5 Meals / Day</option>
                  <option value={6} className="bg-slate-900 text-white">6 Meals / Day (Recommended)</option>
                </select>
              </div>

              {/* Diet Type */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Diet Preference
                </label>
                <select
                  name="dietType"
                  value={formData.dietType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl glass-input text-sm font-semibold"
                >
                  <option value="non-veg" className="bg-slate-900 text-white">Non-Vegetarian (Includes Fish/Egg/Chicken)</option>
                  <option value="vegetarian" className="bg-slate-900 text-white">Vegetarian (Milk/Paneer/Dals)</option>
                </select>
              </div>

            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold text-sm hover:shadow-lg hover:shadow-emerald-500/25 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </section>
  );
}
