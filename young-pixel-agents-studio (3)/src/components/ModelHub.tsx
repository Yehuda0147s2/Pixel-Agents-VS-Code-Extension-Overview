import React from 'react';
import { Cpu, Check, AlertCircle, Zap, Shield, Globe, Key, Plus, Trash2, Edit2, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { APIKey } from '../types';
import { useToast } from './Toast';

const MODELS = [
  { id: 'gpt4', name: 'ChatGPT-4', status: 'Online', code: 98, speed: 'Fast', selected: true, icon: Zap },
  { id: 'deepseek', name: 'DeepSeek', status: 'Online', code: 96, speed: 'Fast', selected: false, icon: Shield },
  { id: 'gemini', name: 'Gemini Pro', status: 'Online', code: 95, speed: 'Fast', selected: false, icon: Globe },
  { id: 'claude', name: 'Claude', status: 'Online', code: 97, speed: 'Med', selected: false, icon: Zap },
  { id: 'llama3', name: 'LLaMA 3', status: 'Online', code: 94, speed: 'Fast', selected: false, icon: Shield },
  { id: 'custom', name: 'Custom', status: 'Configure', code: 0, speed: '-', selected: false, icon: Key, setup: true },
];

export default function ModelHub() {
  const { toast } = useToast();
  const [apiKeys, setApiKeys] = React.useState<APIKey[]>(() => {
    const saved = localStorage.getItem('agent_studio_api_keys');
    return saved ? JSON.parse(saved) : [
      { id: 'system', name: 'System Default', provider: 'Gemini', key: '••••••••••••', isDefault: true }
    ];
  });
  const [showKeyModal, setShowKeyModal] = React.useState(false);
  const [newKey, setNewKey] = React.useState<Partial<APIKey>>({ provider: 'Gemini' });
  
  const [agentAssignments, setAgentAssignments] = React.useState([
    { name: 'Buddy', role: 'Full-Stack Developer', primary: 'ChatGPT-4', secondary: 'DeepSeek', strategy: 'Failover' },
    { name: 'Mia', role: 'Frontend Specialist', primary: 'Claude', secondary: 'ChatGPT-4', strategy: 'Round Robin' },
    { name: 'Charlie', role: 'Backend Expert', primary: 'DeepSeek', secondary: 'LLaMA 3', strategy: 'Performance' },
  ]);

  const [autoSwitchEnabled, setAutoSwitchEnabled] = React.useState(true);
  const [loadBalancingEnabled, setLoadBalancingEnabled] = React.useState(true);
  const [selectedModelId, setSelectedModelId] = React.useState('gpt4');

  const updateAssignment = (agentName: string, field: string, value: string) => {
    setAgentAssignments(prev => prev.map(a => 
      a.name === agentName ? { ...a, [field]: value } : a
    ));
    toast(`Updated ${field} for ${agentName}`, 'info');
  };

  React.useEffect(() => {
    localStorage.setItem('agent_studio_api_keys', JSON.stringify(apiKeys));
  }, [apiKeys]);

  const addKey = () => {
    if (!newKey.name || !newKey.key) return;
    const key: APIKey = {
      id: Math.random().toString(36).substr(2, 9),
      name: newKey.name,
      provider: newKey.provider as any,
      key: newKey.key,
      isDefault: false
    };
    setApiKeys([...apiKeys, key]);
    setNewKey({ provider: 'Gemini' });
    setShowKeyModal(false);
    toast('API Key added successfully', 'success');
  };

  const deleteKey = (id: string) => {
    if (id === 'system') return;
    setApiKeys(apiKeys.filter(k => k.id !== id));
    toast('API Key deleted', 'info');
  };

  const setDefaultKey = (id: string) => {
    setApiKeys(apiKeys.map(k => ({ ...k, isDefault: k.id === id })));
    toast('Default key updated', 'success');
  };

  const selectModel = (id: string) => {
    const model = MODELS.find(m => m.id === id);
    if (model?.setup) {
      setShowKeyModal(true);
      toast('Configuration required for this model', 'info');
    } else {
      setSelectedModelId(id);
      toast(`Switched to ${model?.name}`, 'success');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-10 bg-zinc-50/50 relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(var(--primary-rgb),0.05),transparent_50%)] pointer-events-none" />
      <div className="max-w-6xl mx-auto space-y-12 relative z-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-4xl font-black text-zinc-900 tracking-tighter uppercase">AI Model Hub</h2>
            <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-[0.2em] mt-2">Manage and assign neural engines to your agent team</p>
          </div>
          <button 
            onClick={() => setShowKeyModal(true)}
            className="px-6 py-3 bg-zinc-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-zinc-800 transition-all shadow-2xl shadow-zinc-900/20 flex items-center gap-3 group"
          >
            <Key size={18} className="group-hover:rotate-12 transition-transform" />
            Manage API Keys
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-2xl shadow-zinc-200/50">
            <div className="flex items-center justify-between mb-10">
              <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Active API Keys</h3>
              <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-[0.2em]">
                {apiKeys.length} Active Credentials
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {apiKeys.map(key => (
                <div key={key.id} className={cn(
                  "p-6 rounded-[2rem] border transition-all flex items-center justify-between group relative overflow-hidden",
                  key.isDefault ? "border-primary/30 bg-primary/5" : "border-zinc-100 bg-zinc-50 hover:border-zinc-200"
                )}>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                      key.isDefault ? "bg-primary text-white" : "bg-white text-zinc-400"
                    )}>
                      <Key size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-zinc-900 uppercase tracking-tight text-sm">{key.name}</h4>
                      <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1">{key.provider} • {key.key.substr(0, 4)}••••</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative z-10 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    {!key.isDefault && (
                      <button 
                        onClick={() => setDefaultKey(key.id)}
                        className="p-2.5 bg-white hover:bg-primary hover:text-white text-primary rounded-xl transition-all shadow-lg border border-zinc-100"
                        title="Set as Default"
                      >
                        <Check size={16} />
                      </button>
                    )}
                    {key.id !== 'system' && (
                      <button 
                        onClick={() => deleteKey(key.id)}
                        className="p-2.5 bg-white hover:bg-rose-500 hover:text-white text-rose-500 rounded-xl transition-all shadow-lg border border-zinc-100"
                        title="Delete Key"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-10 rounded-[3rem] bg-primary text-white relative overflow-hidden flex flex-col justify-center shadow-2xl shadow-primary/30">
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-3xl flex items-center justify-center mb-8 backdrop-blur-md">
                <Zap size={32} className="text-white" />
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tighter uppercase leading-none">Neural<br/>Switching</h3>
              <p className="text-white/70 mb-10 font-medium text-sm leading-relaxed">Agents automatically optimize between models for cost, speed, and reasoning depth.</p>
              <div className="flex -space-x-4">
                {MODELS.slice(0, 4).map((m, i) => (
                  <div key={i} className="w-12 h-12 rounded-2xl bg-white border-4 border-primary flex items-center justify-center text-primary shadow-2xl transition-transform hover:scale-110 hover:z-20 cursor-pointer">
                    <m.icon size={20} />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-2xl bg-white/20 border-4 border-primary flex items-center justify-center text-white font-black text-xs backdrop-blur-md">
                  +2
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-black/10 blur-[60px] rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MODELS.map((model, i) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => selectModel(model.id)}
              className={cn(
                "p-8 rounded-[2.5rem] border-2 transition-all cursor-pointer group relative overflow-hidden",
                selectedModelId === model.id 
                  ? "border-primary bg-white shadow-2xl shadow-primary/10" 
                  : "border-zinc-200 bg-white hover:border-primary/30 hover:shadow-xl hover:shadow-zinc-200/50"
              )}
            >
              {selectedModelId === model.id && (
                <div className="absolute top-6 right-6">
                  <div className="bg-primary text-white p-1.5 rounded-full shadow-lg shadow-primary/30">
                    <Check size={14} />
                  </div>
                </div>
              )}
              
              <div className="flex items-center gap-6 mb-8">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-2xl",
                  selectedModelId === model.id ? "bg-primary text-white" : "bg-zinc-100 text-zinc-400 group-hover:bg-primary/10 group-hover:text-primary"
                )}>
                  <model.icon size={32} />
                </div>
                <div>
                  <h3 className="font-black text-zinc-900 uppercase tracking-tight text-lg">{model.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <div className={cn("w-2 h-2 rounded-full", model.status === 'Online' ? "bg-emerald-500 shadow-lg shadow-emerald-500/50" : "bg-amber-500 shadow-lg shadow-amber-500/50")} />
                    <span className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em]">{model.status}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Accuracy</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full" style={{ width: `${model.code}%` }} />
                    </div>
                    <span className="text-xs font-black text-zinc-900">{model.code}%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Speed</span>
                  <span className="text-xs font-black text-zinc-900 uppercase tracking-tight">{model.speed}</span>
                </div>
              </div>

              <button 
                onClick={(e) => { e.stopPropagation(); selectModel(model.id); }}
                className={cn(
                  "w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all shadow-xl",
                  selectedModelId === model.id 
                    ? "bg-primary/10 text-primary shadow-primary/5" 
                    : "bg-zinc-100 text-zinc-400 hover:bg-primary hover:text-white hover:shadow-primary/20"
                )}
              >
                {selectedModelId === model.id ? 'Active Engine' : model.setup ? 'Setup Required' : 'Select Engine'}
              </button>
            </motion.div>
          ))}
        </div>

        <div className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-2xl shadow-zinc-200/50">
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="p-2.5 bg-zinc-900 rounded-xl shadow-lg shadow-zinc-900/20">
                <Cpu size={20} className="text-white" />
              </div>
              <h3 className="text-xl font-black text-zinc-900 uppercase tracking-tight">Agent Assignments</h3>
            </div>
            <div className="flex items-center gap-3 px-4 py-2 bg-zinc-50 rounded-2xl border border-zinc-100">
              <div className={cn(
                "w-2.5 h-2.5 rounded-full animate-pulse",
                autoSwitchEnabled ? "bg-emerald-500 shadow-lg shadow-emerald-500/50" : "bg-zinc-300"
              )} />
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">
                {autoSwitchEnabled ? 'Auto-Switch Active' : 'Manual Mode'}
              </span>
            </div>
          </div>
          
          <div className="space-y-6">
            {agentAssignments.map(agent => (
              <div key={agent.name} className="flex flex-col md:flex-row md:items-center justify-between p-6 rounded-[2rem] bg-zinc-50 border border-zinc-100 gap-6 group hover:border-primary/30 hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all">
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-zinc-200 flex items-center justify-center text-primary font-black text-xl shadow-xl transition-transform group-hover:scale-110">
                    {agent.name[0]}
                  </div>
                  <div>
                    <h4 className="font-black text-zinc-900 uppercase tracking-tight text-lg">{agent.name}</h4>
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1">{agent.role}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-8">
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Primary Model</p>
                    <select 
                      value={agent.primary}
                      onChange={(e) => updateAssignment(agent.name, 'primary', e.target.value)}
                      className="bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-[10px] font-black text-zinc-700 uppercase tracking-[0.1em] focus:ring-4 ring-primary/10 outline-none hover:border-primary/30 transition-all shadow-sm"
                    >
                      {MODELS.filter(m => !m.setup).map(m => (
                        <option key={m.id} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-center pt-6">
                    <ArrowRight size={18} className="text-zinc-300" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">Secondary (Failover)</p>
                    <select 
                      value={agent.secondary}
                      onChange={(e) => updateAssignment(agent.name, 'secondary', e.target.value)}
                      className="bg-white border border-zinc-200 rounded-xl px-4 py-2.5 text-[10px] font-black text-zinc-700 uppercase tracking-[0.1em] focus:ring-4 ring-primary/10 outline-none hover:border-primary/30 transition-all shadow-sm"
                    >
                      {MODELS.filter(m => !m.setup).map(m => (
                        <option key={m.id} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] ml-1">LB Strategy</p>
                    <select 
                      value={agent.strategy}
                      onChange={(e) => updateAssignment(agent.name, 'strategy', e.target.value)}
                      className="bg-primary/5 border border-primary/10 rounded-xl px-4 py-2.5 text-[10px] font-black text-primary uppercase tracking-[0.1em] focus:ring-4 ring-primary/10 outline-none hover:border-primary/30 transition-all shadow-sm"
                    >
                      <option value="Failover">Failover (1st → 2nd)</option>
                      <option value="Round Robin">Round Robin (Split)</option>
                      <option value="Performance">Performance (Fastest)</option>
                      <option value="Cost-Save">Cost-Save (Cheapest)</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div 
              onClick={() => { setAutoSwitchEnabled(!autoSwitchEnabled); toast(`Auto-Switch ${!autoSwitchEnabled ? 'Enabled' : 'Disabled'}`, 'info'); }}
              className={cn(
                "flex items-center justify-between p-6 rounded-[2rem] border transition-all cursor-pointer select-none group",
                autoSwitchEnabled ? "bg-primary/5 border-primary/30 shadow-xl shadow-primary/5" : "bg-zinc-50 border-zinc-100 hover:border-zinc-200"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                  autoSwitchEnabled ? "bg-primary text-white" : "bg-white text-zinc-400"
                )}>
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-zinc-900 uppercase tracking-tight">Auto-Switch Logic</p>
                  <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1">Optimization based on complexity</p>
                </div>
              </div>
              <div 
                className={cn(
                  "w-14 h-7 rounded-full relative transition-all p-1 shadow-inner",
                  autoSwitchEnabled ? "bg-primary" : "bg-zinc-200"
                )}
              >
                <div className={cn(
                  "w-5 h-5 bg-white rounded-full transition-all shadow-lg",
                  autoSwitchEnabled ? "translate-x-7" : "translate-x-0"
                )} />
              </div>
            </div>

            <div 
              onClick={() => { setLoadBalancingEnabled(!loadBalancingEnabled); toast(`Load Balancing ${!loadBalancingEnabled ? 'Enabled' : 'Disabled'}`, 'info'); }}
              className={cn(
                "flex items-center justify-between p-6 rounded-[2rem] border transition-all cursor-pointer select-none group",
                loadBalancingEnabled ? "bg-primary/5 border-primary/30 shadow-xl shadow-primary/5" : "bg-zinc-50 border-zinc-100 hover:border-zinc-200"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-110",
                  loadBalancingEnabled ? "bg-primary text-white" : "bg-white text-zinc-400"
                )}>
                  <Shield size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-zinc-900 uppercase tracking-tight">Load Balancing</p>
                  <p className="text-[9px] font-black text-zinc-400 uppercase tracking-[0.2em] mt-1">Distributed request handling</p>
                </div>
              </div>
              <div 
                className={cn(
                  "w-14 h-7 rounded-full relative transition-all p-1 shadow-inner",
                  loadBalancingEnabled ? "bg-primary" : "bg-zinc-200"
                )}
              >
                <div className={cn(
                  "w-5 h-5 bg-white rounded-full transition-all shadow-lg",
                  loadBalancingEnabled ? "translate-x-7" : "translate-x-0"
                )} />
              </div>
            </div>
          </div>
        </div>

        {/* Key Modal */}
        <AnimatePresence>
          {showKeyModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
                  <h3 className="text-lg font-bold text-zinc-900">Add New API Key</h3>
                  <button onClick={() => setShowKeyModal(false)} className="p-2 hover:bg-zinc-200 rounded-full text-zinc-400">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Key Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. My Gemini Key"
                      value={newKey.name || ''}
                      onChange={e => setNewKey({ ...newKey, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-100 border-none rounded-xl text-sm focus:ring-2 ring-indigo-500/20 transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Provider</label>
                    <select 
                      value={newKey.provider}
                      onChange={e => setNewKey({ ...newKey, provider: e.target.value as any })}
                      className="w-full px-4 py-2.5 bg-zinc-100 border-none rounded-xl text-sm focus:ring-2 ring-indigo-500/20 transition-all font-bold text-zinc-700"
                    >
                      <option>Gemini</option>
                      <option>OpenAI</option>
                      <option>Anthropic</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">API Key</label>
                    <input 
                      type="password" 
                      placeholder="sk-..."
                      value={newKey.key || ''}
                      onChange={e => setNewKey({ ...newKey, key: e.target.value })}
                      className="w-full px-4 py-2.5 bg-zinc-100 border-none rounded-xl text-sm focus:ring-2 ring-indigo-500/20 transition-all"
                    />
                  </div>
                </div>
                <div className="p-6 bg-zinc-50 flex gap-3">
                  <button 
                    onClick={() => setShowKeyModal(false)}
                    className="flex-1 py-2.5 bg-white border border-zinc-200 text-zinc-600 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-100 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={addKey}
                    className="flex-1 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                  >
                    Save Key
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
