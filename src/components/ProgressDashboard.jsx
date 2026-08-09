import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { LineChart, Plus, Trash2, TrendingUp, Target, Calendar, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function ProgressDashboard({ weightLogs, setWeightLogs, dailyMeals, userProfile }) {
  const [newEntry, setNewEntry] = useState({
    date: new Date().toISOString().split('T')[0],
    weight: userProfile.weight || 45.5
  });

  const handleAddWeightLog = (e) => {
    e.preventDefault();
    if (!newEntry.weight || !newEntry.date) return;

    const log = {
      id: Date.now().toString(),
      date: newEntry.date,
      weight: parseFloat(newEntry.weight)
    };

    setWeightLogs(prev => {
      const filtered = prev.filter(item => item.date !== log.date);
      const updated = [...filtered, log].sort((a, b) => new Date(a.date) - new Date(b.date));
      return updated;
    });

    setNewEntry(prev => ({ ...prev, weight: parseFloat(newEntry.weight) }));
  };

  const handleRemoveLog = (id) => {
    setWeightLogs(prev => prev.filter(item => item.id !== id));
  };

  // Chart 1: Weight Progression Data
  const weightLabels = weightLogs.map(w => w.date);
  const weightValues = weightLogs.map(w => w.weight);

  const weightChartData = {
    labels: weightLabels.length > 0 ? weightLabels : ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
    datasets: [
      {
        label: 'Actual Bodyweight (kg)',
        data: weightValues.length > 0 ? weightValues : [45.5, 46.0, 46.8, 47.5, 48.2],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        tension: 0.3,
        fill: true,
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#ffffff',
        pointRadius: 6,
        pointHoverRadius: 8
      },
      {
        label: 'Target Goal Baseline (50 kg)',
        data: Array(weightLabels.length || 5).fill(50),
        borderColor: 'rgba(6, 182, 212, 0.6)',
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false
      },
      {
        label: 'Upper Goal Baseline (53 kg)',
        data: Array(weightLabels.length || 5).fill(53),
        borderColor: 'rgba(168, 85, 247, 0.6)',
        borderDash: [3, 3],
        pointRadius: 0,
        fill: false
      }
    ]
  };

  const weightChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#cbd5e1',
          font: { size: 12, family: 'Plus Jakarta Sans' }
        }
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        min: 40,
        max: 56,
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      }
    }
  };

  // Chart 2: Calorie & Protein Trend
  const calorieTrendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Calorie Surplus (kcal)',
        data: [2520, 2480, 2550, 2600, 2650, 2500, 2700],
        backgroundColor: 'rgba(6, 182, 212, 0.6)',
        borderColor: '#06b6d4',
        borderRadius: 8
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#cbd5e1' } }
    },
    scales: {
      x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#94a3b8' } }
    }
  };

  return (
    <section id="progress" className="py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full mb-3">
              <LineChart className="w-3.5 h-3.5" />
              <span>Data-Driven Growth</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Weight & Calorie <span className="text-gradient-emerald">Progress Dashboard</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1">
              Track weekly bodyweight increases against your 50–53 kg target goals.
            </p>
          </div>
        </div>

        {/* Top Section: Main Weight Progress Chart & Weight Logger Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Line Chart */}
          <div className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-emerald-400" />
                  <span>Bodyweight Trajectory vs Target (50 kg & 53 kg)</span>
                </h3>
                <p className="text-xs text-slate-400">Targeting 0.3–0.5 kg gain per week</p>
              </div>

              <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Current: {weightLogs.length > 0 ? weightLogs[weightLogs.length - 1].weight : userProfile.weight} kg
              </span>
            </div>

            <div className="h-72 w-full pt-4">
              <Line data={weightChartData} options={weightChartOptions} />
            </div>
          </div>

          {/* Weight Log Entry Form & History */}
          <div className="lg:col-span-4 glass-card rounded-3xl p-6 border border-white/10 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white mb-1 flex items-center space-x-2">
                <Plus className="w-4 h-4 text-emerald-400" />
                <span>Log New Weight Entry</span>
              </h3>
              <p className="text-xs text-slate-400 mb-4">Log your weight once every Sunday morning</p>

              <form onSubmit={handleAddWeightLog} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Log Date
                  </label>
                  <input
                    type="date"
                    value={newEntry.date}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="35"
                    max="100"
                    placeholder="e.g. 46.5"
                    value={newEntry.weight}
                    onChange={(e) => setNewEntry(prev => ({ ...prev, weight: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl glass-input text-xs font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-bold text-xs hover:shadow-lg hover:shadow-emerald-500/20 transition-all flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Save Weight Entry</span>
                </button>
              </form>
            </div>

            {/* History logs */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 block">Recent Weight History:</span>
              <div className="max-h-32 overflow-y-auto space-y-1.5 pr-1">
                {weightLogs.map((log) => (
                  <div key={log.id} className="glass-pill p-2 rounded-xl flex items-center justify-between text-xs">
                    <span className="text-slate-400">{log.date}</span>
                    <span className="font-bold text-emerald-400">{log.weight} kg</span>
                    <button
                      onClick={() => handleRemoveLog(log.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Secondary Bar Chart: Weekly Calorie Intake Trend */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white">Weekly Kerala Calorie Intake Breakdown</h3>
              <p className="text-xs text-slate-400">Consistency in keeping +400 kcal surplus creates real progress</p>
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <Bar data={calorieTrendData} options={barOptions} />
          </div>
        </div>

      </div>
    </section>
  );
}
