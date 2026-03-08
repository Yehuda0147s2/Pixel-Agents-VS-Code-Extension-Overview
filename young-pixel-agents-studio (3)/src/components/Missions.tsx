import React from 'react';
import { Trophy, Star, Target, Zap, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { useToast } from './Toast';

const MISSIONS = [
  {
    id: '1',
    title: 'Hello World!',
    description: 'Generate your first project using the AI Project Generator.',
    reward: '500 XP',
    status: 'completed',
    icon: Star,
    color: 'text-amber-500 bg-amber-50'
  },
  {
    id: '2',
    title: 'Multi-Agent Master',
    description: 'Run a workflow with all 3 agents assigned to different tasks.',
    reward: '1200 XP',
    status: 'in-progress',
    progress: 66,
    icon: Target,
    color: 'text-indigo-500 bg-indigo-50'
  },
  {
    id: '3',
    title: 'Optimization Guru',
    description: 'Enable Load Balancing and Auto-Switch for all agents.',
    reward: '800 XP',
    status: 'locked',
    icon: Zap,
    color: 'text-emerald-500 bg-emerald-50'
  }
];

export default function Missions() {
  const { toast } = useToast();

  const handleMissionAction = (mission: typeof MISSIONS[0]) => {
    if (mission.status === 'completed') {
      toast(`Reward of ${mission.reward} claimed!`, 'success');
    } else if (mission.status === 'in-progress') {
      toast(`Mission "${mission.title}" is active. Keep going!`, 'info');
    } else {
      toast(`Mission "${mission.title}" is currently locked.`, 'error');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-zinc-50/50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary-rgb),0.05),transparent_50%)] pointer-events-none" />
      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase">Missions & Achievements</h2>
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Level up your agents and unlock elite features</p>
          </div>
          <div className="flex items-center gap-6 px-8 py-4 bg-white border border-zinc-200 rounded-3xl shadow-2xl shadow-zinc-200/50 backdrop-blur-sm">
            <div className="text-right">
              <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em]">Global Rank</p>
              <p className="text-2xl font-black text-zinc-900 tracking-tighter">#42</p>
            </div>
            <div className="w-px h-10 bg-zinc-100" />
            <div className="text-right">
              <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em]">Total XP</p>
              <p className="text-2xl font-black text-primary tracking-tighter">14,250</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: 'elite', title: 'Elite Architect', desc: 'Unlocked after 10 successful builds', progress: 80, icon: Trophy, color: 'text-amber-500 bg-amber-50', locked: false },
            { id: 'ninja', title: 'Code Ninja', desc: 'Unlocked after 500 lines of code', progress: 45, icon: Star, color: 'text-indigo-500 bg-indigo-50', locked: false },
            { id: 'god', title: 'System God', desc: 'Requires Level 50 Agents', progress: 0, icon: Lock, color: 'text-zinc-400 bg-zinc-100', locked: true },
          ].map((badge) => (
            <motion.div 
              key={badge.id}
              whileHover={!badge.locked ? { y: -8, scale: 1.02 } : {}}
              onClick={() => !badge.locked && toast(`${badge.title} progress: ${badge.progress}%`, 'info')}
              className={cn(
                "p-8 rounded-[2.5rem] bg-white border border-zinc-200 shadow-xl shadow-zinc-200/30 flex flex-col items-center text-center transition-all group relative overflow-hidden",
                badge.locked ? "opacity-50 grayscale cursor-not-allowed" : "cursor-pointer hover:border-primary/30 hover:shadow-primary/10"
              )}
            >
              {!badge.locked && <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />}
              <div className={cn("w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-2xl relative z-10 transition-transform group-hover:scale-110", badge.color)}>
                <badge.icon size={40} />
              </div>
              <h4 className="font-black text-zinc-900 mb-2 uppercase tracking-tight relative z-10">{badge.title}</h4>
              <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-6 relative z-10">{badge.desc}</p>
              <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden p-0.5 shadow-inner relative z-10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${badge.progress}%` }}
                  className={cn("h-full rounded-full shadow-sm", badge.locked ? "bg-zinc-300" : "bg-primary")} 
                />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-black text-zinc-900 uppercase tracking-tighter">Active Missions</h3>
          <div className="space-y-4">
            {MISSIONS.map((mission, i) => (
              <motion.div
                key={mission.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-8 rounded-[2rem] border transition-all flex items-center justify-between group relative overflow-hidden",
                  mission.status === 'completed' 
                    ? "bg-emerald-50/30 border-emerald-100 shadow-lg shadow-emerald-500/5" 
                    : "bg-white border-zinc-200 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5"
                )}
              >
                <div className="flex items-center gap-8 relative z-10">
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110", mission.color)}>
                    <mission.icon size={32} />
                  </div>
                  <div>
                    <div className="flex items-center gap-4 mb-2">
                      <h4 className="font-black text-zinc-900 text-lg uppercase tracking-tight">{mission.title}</h4>
                      {mission.status === 'completed' && (
                        <span className="px-3 py-1 bg-emerald-500 text-white text-[9px] font-black rounded-lg uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/20">Completed</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-zinc-500 max-w-md leading-relaxed">{mission.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-12 relative z-10">
                  {mission.status === 'in-progress' && (
                    <div className="text-right">
                      <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-2">Mission Progress</p>
                      <div className="flex items-center gap-4">
                        <div className="w-32 h-2 bg-zinc-100 rounded-full overflow-hidden p-0.5 shadow-inner">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${mission.progress}%` }} />
                        </div>
                        <span className="text-xs font-black text-zinc-900">{mission.progress}%</span>
                      </div>
                    </div>
                  )}
                  <div className="text-right">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mb-1">Reward</p>
                    <p className="text-xl font-black text-primary tracking-tighter">{mission.reward}</p>
                  </div>
                  <button 
                    onClick={() => handleMissionAction(mission)}
                    className={cn(
                      "w-14 h-14 rounded-2xl transition-all flex items-center justify-center shadow-xl group-hover:scale-110",
                      mission.status === 'completed' 
                        ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                        : "bg-zinc-100 text-zinc-400 group-hover:bg-primary group-hover:text-white group-hover:shadow-primary/20"
                    )}
                  >
                    {mission.status === 'completed' ? <CheckCircle2 size={24} /> : <ArrowRight size={24} />}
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
