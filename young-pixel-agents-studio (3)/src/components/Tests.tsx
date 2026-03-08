import React from 'react';
import { FlaskConical, CheckCircle2, XCircle, Clock, Play, Plus, Search, Filter, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { useToast } from './Toast';

const TEST_SUITES = [
  { id: '1', name: 'Auth Module Unit Tests', status: 'passed', passed: 12, failed: 0, time: '1.2s', lastRun: '2m ago' },
  { id: '2', name: 'API Integration Tests', status: 'failed', passed: 45, failed: 2, time: '8.4s', lastRun: '15m ago' },
  { id: '3', name: 'Database Migration Tests', status: 'passed', passed: 8, failed: 0, time: '0.5s', lastRun: '1h ago' },
  { id: '4', name: 'Frontend E2E Tests', status: 'running', passed: 15, failed: 0, time: 'Running...', lastRun: 'Just now' },
];

export default function Tests() {
  const { toast } = useToast();
  const [isRunningAll, setIsRunningAll] = React.useState(false);

  const handleRunAll = () => {
    setIsRunningAll(true);
    toast('Starting all test suites...', 'info');
    setTimeout(() => {
      setIsRunningAll(false);
      toast('All tests completed successfully!', 'success');
    }, 2000);
  };

  const handleRunSuite = (name: string) => {
    toast(`Running suite: ${name}`, 'info');
    setTimeout(() => {
      toast(`Suite "${name}" finished.`, 'success');
    }, 1000);
  };

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-zinc-50/50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary-rgb),0.05),transparent_50%)] pointer-events-none" />
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase">Test Suites</h2>
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Automated quality assurance and code coverage</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => toast('Search functionality coming soon!', 'info')}
              className="px-6 py-3 bg-white border border-zinc-200 text-zinc-700 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-50 transition-all flex items-center gap-3 shadow-xl shadow-zinc-200/50"
            >
              <Search size={18} className="text-primary" />
              Search
            </button>
            <button 
              onClick={handleRunAll}
              disabled={isRunningAll}
              className={cn(
                "px-6 py-3 bg-zinc-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-900/20 flex items-center gap-3 group",
                isRunningAll && "opacity-50 cursor-not-allowed"
              )}
            >
              <Play size={18} className={cn("group-hover:scale-110 transition-transform", isRunningAll && "animate-spin")} />
              {isRunningAll ? 'Running...' : 'Run All Tests'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { label: 'Total Tests', val: '82', color: 'text-zinc-900 bg-white' },
            { label: 'Passed', val: '78', color: 'text-emerald-600 bg-emerald-50' },
            { label: 'Failed', val: '2', color: 'text-rose-600 bg-rose-50' },
            { label: 'Coverage', val: '94%', color: 'text-primary bg-primary/5' },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className={cn("p-8 rounded-[2rem] border border-zinc-200 shadow-xl shadow-zinc-200/30 flex flex-col items-center text-center", stat.color)}
            >
              <p className="text-[9px] font-black uppercase tracking-[0.2em] mb-2 opacity-60">{stat.label}</p>
              <p className="text-4xl font-black tracking-tighter">{stat.val}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-white rounded-[2.5rem] border border-zinc-200 overflow-hidden shadow-2xl shadow-zinc-200/50">
          <div className="p-8 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/30">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-primary rounded-xl shadow-lg shadow-primary/20">
                <FlaskConical size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Active Test Suites</h3>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => toast('Filter tests opened.', 'info')}
                className="p-3 hover:bg-zinc-200 rounded-xl text-zinc-400 hover:text-zinc-900 transition-all"
              >
                <Filter size={20} />
              </button>
              <button 
                onClick={() => toast('Create new test suite.', 'info')}
                className="p-3 hover:bg-zinc-200 rounded-xl text-zinc-400 hover:text-zinc-900 transition-all"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
          <div className="divide-y divide-zinc-100">
            {TEST_SUITES.map((suite, i) => (
              <motion.div
                key={suite.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-8 flex items-center justify-between group hover:bg-zinc-50/50 transition-all relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-8 relative z-10">
                  <div className={cn(
                    "w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110",
                    suite.status === 'passed' ? "bg-emerald-50 text-emerald-500 shadow-emerald-500/10" :
                    suite.status === 'failed' ? "bg-rose-50 text-rose-500 shadow-rose-500/10" :
                    "bg-primary/5 text-primary shadow-primary/10"
                  )}>
                    {suite.status === 'passed' ? <CheckCircle2 size={32} /> :
                     suite.status === 'failed' ? <XCircle size={32} /> :
                     <Clock size={32} className="animate-spin" />}
                  </div>
                  <div>
                    <h4 className="font-black text-zinc-900 text-lg mb-2 uppercase tracking-tight">{suite.name}</h4>
                    <div className="flex items-center gap-6">
                      <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Clock size={12} />
                        Last run: {suite.lastRun}
                      </span>
                      <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Zap size={12} />
                        Duration: {suite.time}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-12 relative z-10">
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-[9px] font-black text-emerald-500 uppercase tracking-[0.2em] mb-1">Passed</p>
                      <p className="text-xl font-black text-zinc-900 tracking-tighter">{suite.passed}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-rose-500 uppercase tracking-[0.2em] mb-1">Failed</p>
                      <p className="text-xl font-black text-zinc-900 tracking-tighter">{suite.failed}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleRunSuite(suite.name)}
                    className="w-14 h-14 bg-zinc-100 text-zinc-400 rounded-2xl hover:bg-zinc-900 hover:text-white transition-all shadow-lg group-hover:scale-110 flex items-center justify-center"
                  >
                    <Play size={24} fill="currentColor" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
