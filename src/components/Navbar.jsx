import React, { useState } from 'react';
import { Flame, Utensils, Activity, LineChart, ShoppingBag, Menu, X, Dumbbell, User, Sparkles } from 'lucide-react';

export function Navbar({ activeSection, setActiveSection, userProfile, onOpenProfile }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home', icon: Flame },
    { id: 'profile', label: 'Profile & Goals', icon: User },
    { id: 'calories', label: 'Calorie Tracker', icon: Utensils },
    { id: 'mealplan', label: 'Kerala Diet Plan', icon: Sparkles },
    { id: 'workout', label: 'Exercises', icon: Dumbbell },
    { id: 'progress', label: 'Dashboard', icon: LineChart },
    { id: 'grocery', label: 'Grocery List', icon: ShoppingBag },
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-3 transition-all duration-300">
      <div className="max-w-7xl mx-auto glass-card rounded-2xl px-4 py-3 flex items-center justify-between border border-white/10 shadow-2xl">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Flame className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
            </div>
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-1.5">
              BulkUp <span className="text-gradient-emerald">Kerala</span>
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-widest text-emerald-400/80 -mt-1">
              Teen Fitness & Diet
            </span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all duration-200 ${
                  isActive
                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Profile Pill & Mobile Toggle */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenProfile}
            className="glass-pill px-3 py-1.5 rounded-xl flex items-center space-x-2 text-xs font-medium text-slate-200 hover:border-emerald-500/40 transition-colors"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="hidden sm:inline text-slate-400">Current:</span>
            <span className="font-bold text-emerald-400">{userProfile.weight} kg</span>
            <span className="text-slate-500">→</span>
            <span className="font-bold text-cyan-400">{userProfile.goalWeight} kg</span>
          </button>

          {/* Hamburger button for mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl glass-pill text-slate-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto glass-card rounded-2xl p-4 border border-white/10 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`p-3 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'text-slate-300 bg-slate-900/40 hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4 text-emerald-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
