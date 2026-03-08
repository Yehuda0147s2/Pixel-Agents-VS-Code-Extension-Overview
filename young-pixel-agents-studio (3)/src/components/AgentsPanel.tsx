import React from 'react';
import { Plus, Cpu, MoreVertical, Filter } from 'lucide-react';
import { Agent } from '../types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from './Toast';
import AgentWizard from './AgentWizard';

interface AgentsPanelProps {
  agents: Agent[];
  onAddAgent: (agent: Agent) => void;
}

export default function AgentsPanel({ agents, onAddAgent }: AgentsPanelProps) {
  const { toast } = useToast();
  const [showWizard, setShowWizard] = React.useState(false);

  return (
    <div className="w-full md:w-80 border-r border-zinc-200 bg-white/50 backdrop-blur-sm flex flex-col shrink-0 z-10">
      <div className="p-6 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/30">
        <div className="flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-primary rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            <div className="relative p-2.5 bg-primary rounded-lg shadow-xl shadow-primary/20">
              <Cpu size={18} className="text-white" />
            </div>
          </div>
          <div className="flex flex-col">
            <h2 className="font-black text-[11px] text-zinc-900 uppercase tracking-[0.2em] leading-none">Agents Panel</h2>
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-1">{agents.length} Active Units</span>
          </div>
        </div>
        <button 
          onClick={() => toast('Filters coming soon!', 'info')}
          className="p-2 hover:bg-zinc-200/50 rounded-xl text-zinc-400 transition-colors"
        >
          <Filter size={14} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-5 space-y-5 custom-scrollbar">
        <AnimatePresence>
          {agents.map((agent) => (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4, scale: 1.02 }}
              onClick={() => toast(`Agent ${agent.name} selected.`, 'info')}
              className="group p-5 rounded-3xl border border-zinc-200 hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10 transition-all cursor-pointer bg-white relative overflow-hidden"
            >
              <div className={cn("absolute top-0 left-0 w-2 h-full opacity-80", agent.color)} />
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-transform relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10">{agent.avatar}</span>
                  </div>
                  <div>
                    <h3 className="font-black text-zinc-900 text-sm tracking-tight uppercase">{agent.name}</h3>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Level {agent.level}</p>
                  </div>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); toast('Agent options menu.', 'info'); }}
                  className="p-1.5 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-all"
                >
                  <MoreVertical size={14} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {agent.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 bg-zinc-50 border border-zinc-100 rounded-lg text-[8px] font-bold text-zinc-500 uppercase tracking-tighter group-hover:border-primary/20 group-hover:text-primary transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-[9px] font-black text-zinc-400 uppercase tracking-widest">
                    <span>{agent.status}</span>
                    <span className="text-zinc-900">{agent.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden p-0.5 shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.progress}%` }}
                      className={cn("h-full rounded-full shadow-sm relative", agent.color)}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <div className="pt-4 space-y-4">
          <button 
            onClick={() => setShowWizard(true)}
            className="w-full py-5 border-2 border-dashed border-zinc-200 rounded-3xl text-zinc-400 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all flex flex-col items-center justify-center gap-2 font-black text-[10px] uppercase tracking-[0.2em] group"
          >
            <div className="p-2 bg-zinc-50 rounded-xl group-hover:bg-primary/10 transition-colors">
              <Plus size={20} />
            </div>
            Deploy New Agent
          </button>
          
          <button 
            onClick={() => toast('Redirecting to Model Hub...', 'info')}
            className="w-full py-5 bg-zinc-900 text-white rounded-3xl hover:bg-zinc-800 transition-all flex items-center justify-center gap-3 font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl shadow-zinc-200 group"
          >
            <Cpu size={18} className="group-hover:rotate-12 transition-transform" />
            AI Model Hub
          </button>
        </div>
      </div>

      <div className="p-6 border-t border-zinc-200 bg-zinc-50/50">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">System Load</span>
          <span className="text-[10px] font-black text-primary uppercase tracking-widest">Optimal</span>
        </div>
        <div className="flex gap-1.5 h-1">
          {[...Array(12)].map((_, i) => (
            <div key={i} className={cn("flex-1 rounded-full", i < 8 ? "bg-primary" : "bg-zinc-200")} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showWizard && (
          <AgentWizard 
            isOpen={showWizard} 
            onClose={() => setShowWizard(false)} 
            onAddAgent={onAddAgent} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
