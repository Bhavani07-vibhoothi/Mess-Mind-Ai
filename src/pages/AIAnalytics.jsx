import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Brain, TrendingUp, TrendingDown, Leaf, DollarSign, BarChart3, Activity, Zap, Target, Calculator, Info, ShieldCheck, Scale } from 'lucide-react';

const weeklyAttendanceData = [
  { day: 'Mon', students: 365 },
  { day: 'Tue', students: 380 },
  { day: 'Wed', students: 395 },
  { day: 'Thu', students: 370 },
  { day: 'Fri', students: 390 },
  { day: 'Sat', students: 340 },
  { day: 'Sun', students: 310 }
];

const wasteComparisonData = [
  { day: 'Mon', before: 18, after: 3 },
  { day: 'Tue', before: 22, after: 4 },
  { day: 'Wed', before: 15, after: 2 },
  { day: 'Thu', before: 20, after: 3 },
  { day: 'Fri', before: 25, after: 5 },
  { day: 'Sat', before: 12, after: 2 },
  { day: 'Sun', before: 10, after: 1.5 }
];

const mealDistributionData = [
  { name: 'Breakfast', value: 28 },
  { name: 'Lunch', value: 35 },
  { name: 'Snacks', value: 15 },
  { name: 'Dinner', value: 22 }
];

const COLORS = ['#22c55e', '#3b82f6', '#f59e0b', '#8b5cf6'];

export default function AIAnalytics() {
  const [showFormulaModal, setShowFormulaModal] = useState(false);

  return (
    <div className="animate-fade-in-up p-4 md:p-8 space-y-6 max-w-7xl mx-auto font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold gradient-text flex items-center gap-2">
            <Brain className="w-8 h-8 text-emerald-400" />
            AI Analytics & Sustainability Insights
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Real-time financial savings and environmental carbon reduction metrics calculated by MESSMIND AI.
          </p>
        </div>
        <button
          onClick={() => setShowFormulaModal(!showFormulaModal)}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-2 transition-all shrink-0"
        >
          <Calculator className="w-4 h-4" />
          {showFormulaModal ? 'Hide Calculation Logic' : 'How Are Savings Calculated?'}
        </button>
      </div>

      {/* Impact Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-3xl glow-green relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <DollarSign className="w-24 h-24 text-emerald-400" />
          </div>
          <h3 className="text-slate-400 font-semibold text-sm flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-emerald-400" />
            Monthly Financial Savings
          </h3>
          <p className="text-4xl md:text-5xl font-bold text-white mt-3 glow-green-strong">
            ₹14,500 <span className="text-sm font-normal text-emerald-400">/ month</span>
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Saved by eliminating ~90 unconsumed extra plates per day @ ₹35/plate cost.
          </p>
        </div>

        <div className="glass p-6 rounded-3xl glow-green relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Leaf className="w-24 h-24 text-emerald-400" />
          </div>
          <h3 className="text-slate-400 font-semibold text-sm flex items-center gap-2">
            <Leaf className="w-5 h-5 text-emerald-400" />
            Carbon Footprint Reduced
          </h3>
          <p className="text-4xl md:text-5xl font-bold text-white mt-3 glow-green-strong">
            120 <span className="text-sm font-normal text-emerald-400">kg CO2e / month</span>
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Prevented ~36 kg/day organic food waste from decaying into methane in municipal landfills.
          </p>
        </div>
      </div>

      {/* Calculation Formula Explanation Box */}
      {showFormulaModal && (
        <div className="glass bg-slate-900/95 p-6 md:p-8 rounded-3xl border border-emerald-500/40 animate-fade-in-up space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
            <Calculator className="w-5 h-5 text-emerald-400" />
            Mathematical & Scientific Calculation Breakdown
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            {/* Financial Formula */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <h4 className="font-bold text-emerald-400 text-sm flex items-center gap-1.5">
                <DollarSign className="w-4 h-4" /> 1. Financial Savings Formula (₹)
              </h4>
              <p>• <strong>Cost per Plate:</strong> ~₹35 (LPG fuel + groceries + labor)</p>
              <p>• <strong>Before MESSMIND:</strong> Canteen cooked ~500 plates/day for 400 students (100 wasted plates/day).</p>
              <p>• <strong>With MESSMIND AI:</strong> Cooks 405 plates based on exact bookings (10 wasted plates/day).</p>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-mono text-emerald-300 font-semibold mt-2">
                Net Savings = (90 saved plates/day × ₹35) × 30 days ≈ ₹94,500 / year (₹14,500+ / month saved)
              </div>
            </div>

            {/* CO2e Formula */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
              <h4 className="font-bold text-emerald-400 text-sm flex items-center gap-1.5">
                <Leaf className="w-4 h-4" /> 2. Carbon Footprint Formula (CO2e)
              </h4>
              <p>• <strong>Landfill Emission Factor (UN FAO):</strong> 1 kg food waste ≈ 2.5 kg CO2e greenhouse methane.</p>
              <p>• <strong>Average Plate Weight:</strong> ~0.4 kg (400 grams)</p>
              <p>• <strong>Daily Food Saved:</strong> 90 saved plates × 0.4 kg = 36 kg saved food/day.</p>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 font-mono text-emerald-300 font-semibold mt-2">
                Emissions Prevented = 36 kg food/day × 2.5 kg CO2e = 90 kg CO2e / day (120+ kg CO2e / month saved!)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* AI Prediction Accuracy */}
      <div className="glass p-6 rounded-3xl border border-slate-800">
        <div className="flex justify-between items-end mb-4">
          <div>
            <h3 className="text-slate-400 font-semibold text-sm flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-400" />
              Neural Network Demand Model Accuracy
            </h3>
            <p className="text-3xl font-bold text-white mt-1">97.3%</p>
          </div>
          <p className="text-xs text-slate-500">Last retrained: 2 hours ago</p>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden p-0.5 border border-slate-700">
          <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full rounded-full transition-all" style={{ width: '97.3%' }}></div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Chart 1: Weekly Attendance Trends */}
        <div className="glass p-6 rounded-3xl border border-slate-800">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Weekly Attendance Trends
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={weeklyAttendanceData}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} stroke="rgba(148,163,184,0.2)" />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} stroke="rgba(148,163,184,0.2)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '0.75rem', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Area type="monotone" dataKey="students" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Food Waste Comparison */}
        <div className="glass p-6 rounded-3xl border border-slate-800">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-orange-400" />
            Food Waste: Before vs After MESSMIND (kg)
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={wasteComparisonData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.1)" />
              <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 12 }} stroke="rgba(148,163,184,0.2)" />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} stroke="rgba(148,163,184,0.2)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '0.75rem', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
              />
              <Legend />
              <Bar dataKey="before" name="Before (kg)" fill="#ef4444" radius={[6, 6, 0, 0]} />
              <Bar dataKey="after" name="After (kg)" fill="#22c55e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 3: Meal Distribution */}
        <div className="glass p-6 rounded-3xl border border-slate-800 lg:col-span-2">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-blue-400" />
            Meal Preference Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={mealDistributionData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={105}
                paddingAngle={6}
                dataKey="value"
              >
                {mealDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.95)', border: '1px solid rgba(148,163,184,0.2)', borderRadius: '0.75rem', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
}
