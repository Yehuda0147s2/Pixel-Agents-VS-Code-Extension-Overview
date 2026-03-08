import React from 'react';
import { BarChart3, TrendingUp, Users, Code, Zap, Download, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useToast } from './Toast';

const DATA = [
  { name: 'Mon', lines: 400, commits: 24, agents: 3 },
  { name: 'Tue', lines: 300, commits: 13, agents: 2 },
  { name: 'Wed', lines: 200, commits: 98, agents: 3 },
  { name: 'Thu', lines: 278, commits: 39, agents: 3 },
  { name: 'Fri', lines: 189, commits: 48, agents: 2 },
  { name: 'Sat', lines: 239, commits: 38, agents: 1 },
  { name: 'Sun', lines: 349, commits: 43, agents: 3 },
];

export default function Reports() {
  const { toast } = useToast();

  const handleExport = () => {
    toast('Preparing PDF export...', 'info');
    setTimeout(() => {
      toast('Report exported successfully!', 'success');
    }, 1500);
  };

  const handleDateRange = () => {
    toast('Date range selection opened.', 'info');
  };

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-zinc-50/50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary-rgb),0.05),transparent_50%)] pointer-events-none" />
      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase">System Analytics</h2>
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Real-time performance metrics for your agent studio</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={handleDateRange}
              className="px-6 py-3 bg-white border border-zinc-200 text-zinc-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all flex items-center gap-3 shadow-xl shadow-zinc-200/50"
            >
              <Calendar size={18} className="text-primary" />
              Last 7 Days
            </button>
            <button 
              onClick={handleExport}
              className="px-6 py-3 bg-zinc-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-900/20 flex items-center gap-3 group"
            >
              <Download size={18} className="group-hover:translate-y-0.5 transition-transform" />
              Export Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Total Lines Generated', val: '12,450', change: '+12%', icon: Code, color: 'text-indigo-600 bg-indigo-50', trend: 'up' },
            { label: 'Avg. Response Time', val: '1.4s', change: '-8%', icon: Zap, color: 'text-emerald-600 bg-emerald-50', trend: 'up' },
            { label: 'Agent Efficiency', val: '94.2%', change: '-2%', icon: Users, color: 'text-amber-600 bg-amber-50', trend: 'down' },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-[2.5rem] bg-white border border-zinc-200 shadow-xl shadow-zinc-200/30 group hover:border-primary/30 transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110", stat.color)}>
                  <stat.icon size={28} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 font-black text-xs px-3 py-1 rounded-full",
                  stat.trend === 'up' ? "text-emerald-600 bg-emerald-50" : "text-rose-600 bg-rose-50"
                )}>
                  {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stat.change}
                </div>
              </div>
              <p className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
              <p className="text-4xl font-black text-zinc-900 tracking-tighter">{stat.val}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-2xl shadow-zinc-200/50"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Code Production Trend</h3>
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Lines</span>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DATA}>
                  <defs>
                    <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" stopOpacity={1} />
                      <stop offset="100%" stopColor="var(--primary)" stopOpacity={0.6} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 800, fill: '#a1a1aa' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 800, fill: '#a1a1aa' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }}
                    cursor={{ fill: '#f8fafc', radius: 8 }}
                  />
                  <Bar dataKey="lines" fill="url(#barGradient)" radius={[8, 8, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-2xl shadow-zinc-200/50"
          >
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Agent Collaboration</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Commits</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Active</span>
                </div>
              </div>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 800, fill: '#a1a1aa' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 800, fill: '#a1a1aa' }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px' }}
                  />
                  <Line type="monotone" dataKey="commits" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                  <Line type="monotone" dataKey="agents" stroke="#f59e0b" strokeWidth={4} dot={{ r: 6, fill: '#f59e0b', strokeWidth: 3, stroke: '#fff' }} activeDot={{ r: 8, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
