import React from 'react';
import { Flame, Heart, ShieldAlert, Sparkles } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 pt-12 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Main Footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Brand info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-400 p-0.5 shadow-lg shadow-emerald-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Flame className="w-6 h-6 text-emerald-400 fill-emerald-400/20" />
                </div>
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                BulkUp <span className="text-gradient-emerald">Kerala</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              The ultimate high-calorie health and weight gain dashboard tailored specifically for Kerala teenagers and students.
            </p>

            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Made for Kerala students</span>
            </div>
          </div>

          {/* Core Quotes / Principles */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Golden Weight Gain Rules</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="font-semibold text-slate-200">"Healthy weight gain takes time."</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="font-semibold text-slate-200">"Aim for 0.3–0.5 kg per week."</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                <span>Consistency in calorie surplus & full-cream milk/eggs beats extreme short bursts.</span>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>Health Disclaimer</span>
            </h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              BulkUp Kerala provides general fitness and nutritional guidance based on standard formulas (Mifflin-St Jeor). Always consult a certified doctor or registered nutritionist before starting any intense dietary or exercise regimen.
            </p>
          </div>

        </div>

        {/* Copyright bottom line */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} BulkUp Kerala. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Kerala teens & students</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
