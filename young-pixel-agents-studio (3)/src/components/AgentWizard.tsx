import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, ArrowLeft, Check, Sparkles, User, Cpu, Palette, Zap } from 'lucide-react';
import { Agent, AgentSkill } from '../types';
import { cn } from '@/src/lib/utils';
import { useToast } from './Toast';

interface AgentWizardProps {
  isOpen: boolean;
  onClose: () => void;
  onAddAgent: (agent: Agent) => void;
}

const SKILLS: AgentSkill[] = ['API', 'Web', 'React', 'TS', 'DB', 'Auth', 'Flask', 'Python', 'UI', 'Testing'];
const COLORS = [
  { name: 'Emerald', class: 'bg-emerald-500', text: 'text-emerald-500' },
  { name: 'Indigo', class: 'bg-indigo-500', text: 'text-indigo-500' },
  { name: 'Orange', class: 'bg-orange-500', text: 'text-orange-500' },
  { name: 'Blue', class: 'bg-blue-500', text: 'text-blue-500' },
  { name: 'Rose', class: 'bg-rose-500', text: 'text-rose-500' },
  { name: 'Violet', class: 'bg-violet-500', text: 'text-violet-500' },
];

const AVATARS = ['🤖', '👩‍💻', '👨‍💻', '🕵️', '🚀', '🧠', '⚡', '🎨'];

export default function AgentWizard({ isOpen, onClose, onAddAgent }: AgentWizardProps) {
  const { toast } = useToast();
  const [step, setStep] = React.useState(1);
  const [formData, setFormData] = React.useState<Partial<Agent>>({
    name: '',
    avatar: AVATARS[0],
    color: COLORS[0].class,
    skills: [],
    level: 1,
    progress: 0,
    status: 'Idle'
  });

  const handleNext = () => {
    if (step === 1 && !formData.name) {
      toast('Please enter an agent name', 'error');
      return;
    }
    if (step === 2 && (!formData.skills || formData.skills.length === 0)) {
      toast('Please select at least one skill', 'error');
      return;
    }
    setStep(prev => prev + 1);
  };

  const handleBack = () => setStep(prev => prev - 1);

  const toggleSkill = (skill: AgentSkill) => {
    setFormData(prev => {
      const skills = prev.skills || [];
      if (skills.includes(skill)) {
        return { ...prev, skills: skills.filter(s => s !== skill) };
      }
      return { ...prev, skills: [...skills, skill] };
    });
  };

  const handleFinish = () => {
    const newAgent: Agent = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name || 'New Agent',
      level: formData.level || 1,
      avatar: formData.avatar || '🤖',
      skills: formData.skills as AgentSkill[] || [],
      progress: 0,
      status: 'Idle',
      color: formData.color || 'bg-indigo-500'
    };
    onAddAgent(newAgent);
    toast(`Agent ${newAgent.name} has been deployed!`, 'success');
    onClose();
    // Reset wizard
    setTimeout(() => {
      setStep(1);
      setFormData({
        name: '',
        avatar: AVATARS[0],
        color: COLORS[0].class,
        skills: [],
        level: 1,
        progress: 0,
        status: 'Idle'
      });
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-indigo-600" />
            <h3 className="text-lg font-bold text-zinc-900">Agent Deployment Wizard</h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-zinc-200 rounded-full text-zinc-400 transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-zinc-100 flex">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={cn(
                "flex-1 transition-all duration-500",
                step >= i ? "bg-indigo-600" : "bg-zinc-200"
              )} 
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Agent Identity</label>
                  <div className="flex items-center gap-6">
                    <div className={cn(
                      "w-24 h-24 rounded-3xl flex items-center justify-center text-4xl shadow-xl transition-all border-4 border-white ring-4 ring-zinc-50",
                      formData.color
                    )}>
                      {formData.avatar}
                    </div>
                    <div className="flex-1 space-y-4">
                      <input 
                        type="text" 
                        placeholder="Enter agent name..."
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-zinc-100 border-none rounded-2xl text-lg font-bold focus:ring-2 ring-indigo-500/20 transition-all"
                      />
                      <div className="flex gap-2">
                        {COLORS.map(c => (
                          <button
                            key={c.name}
                            onClick={() => setFormData({ ...formData, color: c.class })}
                            className={cn(
                              "w-6 h-6 rounded-full transition-all ring-offset-2",
                              c.class,
                              formData.color === c.class ? "ring-2 ring-zinc-400 scale-110" : "hover:scale-110"
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Select Avatar</label>
                  <div className="grid grid-cols-4 gap-3">
                    {AVATARS.map(a => (
                      <button
                        key={a}
                        onClick={() => setFormData({ ...formData, avatar: a })}
                        className={cn(
                          "p-4 rounded-2xl text-2xl bg-zinc-50 border-2 transition-all",
                          formData.avatar === a ? "border-indigo-500 bg-indigo-50" : "border-transparent hover:bg-zinc-100"
                        )}
                      >
                        {a}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Core Skills</label>
                  <p className="text-sm text-zinc-500">Select the specialized skills for this agent.</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SKILLS.map(skill => (
                      <button
                        key={skill}
                        onClick={() => toggleSkill(skill)}
                        className={cn(
                          "p-3 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all flex items-center justify-center gap-2",
                          formData.skills?.includes(skill) 
                            ? "border-indigo-500 bg-indigo-50 text-indigo-600" 
                            : "border-zinc-100 bg-white text-zinc-500 hover:border-zinc-200"
                        )}
                      >
                        {formData.skills?.includes(skill) && <Check size={14} />}
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-indigo-600 text-white relative overflow-hidden">
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
                      <Zap size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold">Skill Synergy</h4>
                      <p className="text-xs text-indigo-100">Combining skills increases agent efficiency by 15%.</p>
                    </div>
                  </div>
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl rounded-full -translate-y-1/2 translate-x-1/2" />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto shadow-lg shadow-emerald-100">
                      <Check size={40} />
                    </div>
                    <h4 className="text-xl font-bold text-zinc-900">Ready for Deployment</h4>
                    <p className="text-sm text-zinc-500">Review your agent configuration before finalizing.</p>
                  </div>

                  <div className="p-6 rounded-3xl border border-zinc-200 bg-zinc-50/50 space-y-4">
                    <div className="flex items-center gap-4">
                      <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-md", formData.color)}>
                        {formData.avatar}
                      </div>
                      <div>
                        <h5 className="font-bold text-lg text-zinc-900">{formData.name}</h5>
                        <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Level 1 Agent</p>
                      </div>
                    </div>
                    <div className="h-px bg-zinc-200" />
                    <div className="space-y-2">
                      <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Assigned Skills</p>
                      <div className="flex flex-wrap gap-2">
                        {formData.skills?.map(s => (
                          <span key={s} className="px-2 py-1 bg-white border border-zinc-200 rounded-lg text-[10px] font-bold text-zinc-600 uppercase tracking-wider">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-zinc-100 bg-zinc-50/50 flex gap-3">
          {step > 1 && (
            <button 
              onClick={handleBack}
              className="px-6 py-3 bg-white border border-zinc-200 text-zinc-600 rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-100 transition-all flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              Back
            </button>
          )}
          <button 
            onClick={step === 3 ? handleFinish : handleNext}
            className="flex-1 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 flex items-center justify-center gap-2"
          >
            {step === 3 ? (
              <>
                <Check size={18} />
                Deploy Agent
              </>
            ) : (
              <>
                Next Step
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
