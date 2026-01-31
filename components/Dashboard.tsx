
import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  Calendar, TrendingUp, Sun, Moon, Zap, Target, 
  MoreHorizontal, Download, Filter, Info 
} from 'lucide-react';

const MOCK_DATA = [
  { date: 'Mon', mood: 7, stress: 4, focus: 8, sleep: 7.5 },
  { date: 'Tue', mood: 6, stress: 6, focus: 6, sleep: 6.0 },
  { date: 'Wed', mood: 8, stress: 3, focus: 9, sleep: 8.0 },
  { date: 'Thu', mood: 5, stress: 7, focus: 5, sleep: 5.5 },
  { date: 'Fri', mood: 9, stress: 2, focus: 9, sleep: 8.5 },
  { date: 'Sat', mood: 8, stress: 3, focus: 7, sleep: 9.0 },
  { date: 'Sun', mood: 9, stress: 2, focus: 8, sleep: 8.5 },
];

const MOOD_DATA = [
  { name: 'Happy', value: 65, color: '#6366f1' },
  { name: 'Calm', value: 20, color: '#818cf8' },
  { name: 'Anxious', value: 10, color: '#c7d2fe' },
  { name: 'Sad', value: 5, color: '#e0e7ff' },
];

const Dashboard: React.FC = () => {
  const [activeRange, setActiveRange] = useState('Week');

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-outfit font-bold text-slate-900">Your Well-being Dashboard</h1>
            <p className="text-slate-500 mt-1">Holistic view of your emotional and cognitive health.</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-lg border border-slate-200 shadow-sm self-start">
            {['Day', 'Week', 'Month'].map(range => (
              <button
                key={range}
                onClick={() => setActiveRange(range)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  activeRange === range 
                  ? 'bg-indigo-600 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard icon={<Sun className="text-amber-500" />} label="Avg Mood" value="8.2" unit="/10" trend="+12%" />
          <MetricCard icon={<Zap className="text-indigo-500" />} label="Stress Level" value="2.4" unit="/10" trend="-5%" color="green" />
          <MetricCard icon={<Moon className="text-blue-500" />} label="Sleep Quality" value="7.8" unit="hrs" trend="+0.5" />
          <MetricCard icon={<Target className="text-emerald-500" />} label="Focus Score" value="92" unit="%" trend="+8%" />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Trend Chart */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <TrendingUp className="text-indigo-600" size={20} />
                <h3 className="font-bold text-slate-900">Emotional Trend</h3>
              </div>
              <button className="text-slate-400 hover:text-slate-600"><Download size={18} /></button>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_DATA}>
                  <defs>
                    <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                  />
                  <Area type="monotone" dataKey="mood" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorMood)" />
                  <Area type="monotone" dataKey="stress" stroke="#94a3b8" strokeWidth={2} fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Distribution Chart */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-slate-900">Mood Distribution</h3>
              <Info size={18} className="text-slate-400" />
            </div>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={MOOD_DATA}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {MOOD_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-slate-800">85%</span>
                <span className="text-xs text-slate-500">Positive</span>
              </div>
            </div>
            <div className="mt-auto space-y-3">
              {MOOD_DATA.map((mood) => (
                <div key={mood.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{backgroundColor: mood.color}} />
                    <span className="text-sm text-slate-600">{mood.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">{mood.value}%</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* AI Insights & Daily Goals */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-xl shadow-indigo-200 overflow-hidden relative">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">AI Personal Insight</h3>
              <p className="text-indigo-100 leading-relaxed mb-6">
                Your focus levels have increased by 15% this week concurrently with improved sleep consistency. Keeping your room temperature at 68°F (20°C) seems to be your "sweet spot" for restorative rest.
              </p>
              <button className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors">
                Deep Dive Analysis
              </button>
            </div>
            <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-indigo-500 rounded-full blur-3xl opacity-50" />
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Today's Focus Plan</h3>
            <div className="space-y-4">
              <GoalItem label="Guided Meditation (10 min)" completed />
              <GoalItem label="Deep Work Session" completed />
              <GoalItem label="Mood Check-in" completed={false} />
              <GoalItem label="Hydration Goal (2L)" completed={false} />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const MetricCard: React.FC<{icon: React.ReactNode, label: string, value: string, unit: string, trend: string, color?: string}> = ({
  icon, label, value, unit, trend, color = 'indigo'
}) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-indigo-50 transition-colors">
        {icon}
      </div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {trend}
      </span>
    </div>
    <div className="space-y-1">
      <p className="text-sm text-slate-500 font-medium">{label}</p>
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        <span className="text-sm text-slate-400 font-medium">{unit}</span>
      </div>
    </div>
  </div>
);

const GoalItem: React.FC<{label: string, completed: boolean}> = ({ label, completed }) => (
  <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group">
    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
      completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-transparent group-hover:border-indigo-300'
    }`}>
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
      </svg>
    </div>
    <span className={`font-medium ${completed ? 'text-slate-400 line-through' : 'text-slate-700'}`}>{label}</span>
  </div>
);

export default Dashboard;
