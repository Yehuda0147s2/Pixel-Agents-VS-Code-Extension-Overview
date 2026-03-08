import React from 'react';
import { Play, Plus, Layout, Database, Code, Shield, CheckCircle2, Clock, ArrowRight, Cpu, Sparkles, Send, X, Layers } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { generateProject } from '../services/projectService';
import { FileNode } from '../types';
import { useToast } from './Toast';

const WORKFLOWS = [
  {
    id: '1',
    name: 'Full-Stack Web App',
    progress: 30,
    status: 'Active',
    steps: [
      { title: 'Backend API', assigned: 'Buddy', model: 'DeepSeek', status: 'completed' },
      { title: 'Frontend UI', assigned: 'Mia', model: 'ChatGPT-4', status: 'running' },
      { title: 'Database', assigned: 'Charlie', model: 'Gemini', status: 'pending' },
      { title: 'Testing', assigned: 'All Agents', model: 'Auto', status: 'pending' },
    ]
  },
  {
    id: '2',
    name: 'ML API Service',
    progress: 0,
    status: 'Paused',
    steps: [
      { title: 'Data Processing', assigned: 'DeepSeek', model: 'DeepSeek', status: 'pending' },
      { title: 'Model Training', assigned: 'ChatGPT-4', model: 'ChatGPT-4', status: 'pending' },
      { title: 'API Endpoints', assigned: 'Claude', model: 'Claude', status: 'pending' },
    ]
  }
];

const TEMPLATES = [
  {
    id: 'flask-blog',
    icon: '📝',
    name: 'Flask Blog',
    description: 'Complete blog platform with auth and markdown.',
    tags: ['Flask', 'SQLite', 'Auth'],
    files: 24,
    size: '1.2MB'
  },
  {
    id: 'react-ecommerce',
    icon: '🛒',
    name: 'React E-Commerce',
    description: 'Full shopping platform with Stripe integration.',
    tags: ['React', 'Node.js', 'Stripe'],
    files: 42,
    size: '3.5MB'
  },
  {
    id: 'fastapi-crud',
    icon: '⚡',
    name: 'FastAPI CRUD',
    description: 'RESTful API with automatic documentation.',
    tags: ['FastAPI', 'MongoDB', 'Swagger'],
    files: 18,
    size: '0.8MB'
  },
  {
    id: 'django-cms',
    icon: '🌐',
    name: 'Django CMS',
    description: 'Content management with media library.',
    tags: ['Django', 'PostgreSQL', 'Redis'],
    files: 56,
    size: '4.1MB'
  }
];

export default function ProjectBuilder({ onProjectGenerated }: { onProjectGenerated: (name: string, files: FileNode[]) => void }) {
  const { toast } = useToast();
  const [showGenerator, setShowGenerator] = React.useState(false);
  const [showTemplates, setShowTemplates] = React.useState(false);
  const [prompt, setPrompt] = React.useState('');
  const [techStack, setTechStack] = React.useState('React, Tailwind, Lucide');
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [genStep, setGenStep] = React.useState(0);
  const [generationLogs, setGenerationLogs] = React.useState<string[]>([]);
  const [options, setOptions] = React.useState({
    files: true,
    db: true,
    api: true,
    ui: true,
    tests: true,
    docs: true,
    docker: false,
    cicd: false
  });

  const generationSteps = [
    "Buddy: Analyzing requirements and planning architecture... 🧠",
    "Mia: Designing UI components and layout... 🎨",
    "Charlie: Setting up data models and services... 🗄️",
    "Buddy: Generating core logic and API routes... 🛠️",
    "All Agents: Finalizing project structure and documentation... ✨"
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setGenStep(0);
    setGenerationLogs([]);

    const logInterval = setInterval(() => {
      const logs = [
        `✅ Creating project structure...`,
        `📂 Creating folders...`,
        `✅ 📄 app.py - Main Flask application`,
        `✅ 📄 config.py - Configuration files`,
        `✅ 📄 requirements.txt - Dependencies`,
        `✅ 📂 src/models/user.py - User model`,
        `🔄 📂 src/routes/api.py - API endpoints...`,
        `⏳ 📂 src/static/js/app.js - React app...`
      ];
      setGenerationLogs(prev => [...prev, logs[Math.floor(Math.random() * logs.length)]].slice(-10));
    }, 800);

    const interval = setInterval(() => {
      setGenStep(prev => (prev < generationSteps.length - 1 ? prev + 1 : prev));
    }, 2000);

    try {
      toast('AI Agents are brainstorming your project...', 'info');
      const project = await generateProject(prompt, techStack.split(',').map(s => s.trim()), options);
      clearInterval(interval);
      clearInterval(logInterval);
      setGenStep(generationSteps.length - 1);
      setTimeout(() => {
        onProjectGenerated(project.name, project.files);
        setShowGenerator(false);
        setIsGenerating(false);
        toast(`Project "${project.name}" generated successfully!`, 'success');
      }, 1000);
    } catch (error) {
      console.error("Generation failed:", error);
      clearInterval(interval);
      clearInterval(logInterval);
      setIsGenerating(false);
      toast("Project generation failed. Please check your API key.", 'error');
    }
  };

  const handleRunWorkflow = (name: string) => {
    toast(`Starting workflow: ${name}`, 'info');
    setTimeout(() => {
      toast(`Workflow "${name}" is now running.`, 'success');
    }, 1000);
  };

  const loadTemplate = (template: typeof TEMPLATES[0]) => {
    setPrompt(`Create a ${template.name}: ${template.description}`);
    setTechStack(template.tags.join(', '));
    setShowTemplates(false);
    setShowGenerator(true);
    toast(`Template "${template.name}" loaded!`, 'success');
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-zinc-50">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Project Builder</h2>
            <p className="text-zinc-500 font-medium">Design and run multi-agent workflows</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowTemplates(true)}
              className="px-4 py-2 bg-white border border-zinc-200 text-zinc-700 rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-50 transition-all flex items-center gap-2"
            >
              <Layers size={18} />
              Templates
            </button>
            <button 
              onClick={() => setShowGenerator(true)}
              className="px-4 py-2 bg-zinc-900 text-white rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-lg shadow-zinc-200 flex items-center gap-2"
            >
              <Sparkles size={18} />
              AI Project Generator
            </button>
          </div>
        </div>

        {/* Generator Modal */}
        <AnimatePresence>
          {showGenerator && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
              >
                <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
                  <div className="flex items-center gap-2">
                    <Sparkles size={20} className="text-primary" />
                    <h3 className="text-lg font-bold text-zinc-900">AI Project Generator</h3>
                  </div>
                  <button onClick={() => !isGenerating && setShowGenerator(false)} className="p-2 hover:bg-zinc-200 rounded-full text-zinc-400">
                    <X size={18} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                  {!isGenerating ? (
                    <div className="space-y-8">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">What do you want to build?</label>
                        <textarea 
                          placeholder="Describe your project in detail... (e.g. A task manager with drag and drop, user auth, and dark mode)"
                          value={prompt}
                          onChange={e => setPrompt(e.target.value)}
                          className="w-full h-32 px-4 py-3 bg-zinc-100 border-none rounded-2xl text-sm focus:ring-2 ring-primary/20 transition-all resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Tech Stack</label>
                          <input 
                            type="text" 
                            placeholder="React, Tailwind, Lucide, Framer Motion"
                            value={techStack}
                            onChange={e => setTechStack(e.target.value)}
                            className="w-full px-4 py-3 bg-zinc-100 border-none rounded-2xl text-sm focus:ring-2 ring-primary/20 transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest ml-1">Generation Options</label>
                          <div className="grid grid-cols-2 gap-2">
                            {Object.entries(options).map(([key, val]) => (
                              <label key={key} className="flex items-center gap-2 p-2 bg-zinc-50 rounded-xl border border-zinc-100 cursor-pointer hover:bg-zinc-100 transition-colors">
                                <input 
                                  type="checkbox" 
                                  checked={val} 
                                  onChange={() => setOptions(prev => ({ ...prev, [key]: !val }))}
                                  className="rounded text-primary focus:ring-primary"
                                />
                                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-wider">{key}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button 
                        onClick={handleGenerate}
                        className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 flex items-center justify-center gap-2"
                      >
                        <Send size={18} />
                        Generate Full Project
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      <div className="flex flex-col items-center justify-center text-center space-y-6">
                        <div className="relative">
                          <div className="w-20 h-20 rounded-full border-4 border-primary-muted border-t-primary animate-spin" />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Sparkles size={24} className="text-primary animate-pulse" />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="text-xl font-bold text-zinc-900">Agents are building...</h4>
                          <p className="text-zinc-500 font-medium max-w-sm mx-auto text-sm">
                            {generationSteps[genStep]}
                          </p>
                        </div>
                        <div className="w-full max-w-md h-2 bg-zinc-100 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-primary"
                            initial={{ width: '0%' }}
                            animate={{ width: `${((genStep + 1) / generationSteps.length) * 100}%` }}
                            transition={{ duration: 0.5 }}
                          />
                        </div>
                      </div>

                      <div className="bg-zinc-900 rounded-2xl p-4 font-mono text-[10px] text-zinc-400 h-48 overflow-y-auto custom-scrollbar">
                        <div className="flex items-center justify-between mb-2 border-b border-zinc-800 pb-2">
                          <span className="text-emerald-500 font-bold uppercase tracking-widest">Live Build Log</span>
                          <span className="animate-pulse">● LIVE</span>
                        </div>
                        <div className="space-y-1">
                          {generationLogs.map((log, i) => (
                            <div key={i} className="flex gap-2">
                              <span className="text-zinc-600">[{new Date().toLocaleTimeString()}]</span>
                              <span>{log}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Templates Modal */}
        <AnimatePresence>
          {showTemplates && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/60 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/50">
                  <div className="flex items-center gap-2">
                    <Layers size={20} className="text-primary" />
                    <h3 className="text-lg font-bold text-zinc-900">Project Templates</h3>
                  </div>
                  <button onClick={() => setShowTemplates(false)} className="p-2 hover:bg-zinc-200 rounded-full text-zinc-400">
                    <X size={18} />
                  </button>
                </div>

                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[70vh] overflow-y-auto">
                  {TEMPLATES.map((template) => (
                    <div 
                      key={template.id}
                      onClick={() => loadTemplate(template)}
                      className="p-6 bg-zinc-50 rounded-3xl border border-zinc-100 hover:border-primary-light hover:bg-primary-muted transition-all cursor-pointer group"
                    >
                      <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">{template.icon}</div>
                      <h4 className="font-bold text-zinc-900 mb-1">{template.name}</h4>
                      <p className="text-xs text-zinc-500 mb-4 line-clamp-2">{template.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.tags.map(tag => (
                          <span key={tag} className="px-2 py-0.5 bg-white border border-zinc-200 rounded-lg text-[10px] font-bold text-zinc-600 uppercase tracking-wider">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                        <span>{template.files} Files</span>
                        <span>{template.size}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="space-y-6">
          {WORKFLOWS.map((wf) => (
            <motion.div
              key={wf.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl border border-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="p-6 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-primary-light">
                    <Layout size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-900 uppercase tracking-tight">Workflow {wf.id}: {wf.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded",
                        wf.status === 'Paused' ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"
                      )}>
                        {wf.status || 'Active'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Progress</p>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-zinc-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-1000" style={{ width: `${wf.progress}%` }} />
                      </div>
                      <span className="text-sm font-bold text-zinc-900">{wf.progress}%</span>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleRunWorkflow(wf.name)}
                    className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary-light"
                  >
                    <Play size={20} fill="currentColor" />
                  </button>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {wf.steps.map((step, i) => (
                  <div key={i} className={cn(
                    "p-4 rounded-2xl border transition-all relative",
                    step.status === 'completed' ? "bg-emerald-50 border-emerald-100" : 
                    step.status === 'running' ? "bg-primary-muted border-primary-light ring-2 ring-primary/20" :
                    "bg-zinc-50 border-zinc-100"
                  )}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Step {i + 1}</span>
                      {step.status === 'completed' ? <CheckCircle2 size={14} className="text-emerald-500" /> :
                       step.status === 'running' ? <Clock size={14} className="text-primary animate-spin" /> : null}
                    </div>
                    <h4 className="font-bold text-zinc-900 mb-1">{step.title}</h4>
                    <p className="text-[10px] font-medium text-zinc-500 mb-3">Assigned to: <span className="text-zinc-900 font-bold">{step.assigned}</span></p>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-white rounded-lg border border-zinc-100 w-fit">
                      <Cpu size={10} className="text-zinc-400" />
                      <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-tighter">{step.model}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-8 rounded-3xl bg-zinc-900 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-2">Workflow Designer</h3>
            <p className="text-zinc-400 mb-6 font-medium">Visual drag-and-drop editor for complex agent orchestration</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-zinc-800 rounded-2xl border border-zinc-700 flex flex-col gap-3">
                <div className="flex items-center gap-2 text-primary">
                  <Shield size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Trigger</span>
                </div>
                <p className="text-xs font-bold">User Authentication</p>
                <div className="h-px bg-zinc-700" />
                <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                  <Cpu size={12} />
                  <span>Assigned: Buddy</span>
                </div>
              </div>
              <div className="p-4 bg-zinc-800 rounded-2xl border border-zinc-700 flex flex-col gap-3 relative">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-zinc-700">
                  <ArrowRight size={20} />
                </div>
                <div className="flex items-center gap-2 text-emerald-400">
                  <Database size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Process</span>
                </div>
                <p className="text-xs font-bold">Database Schema Sync</p>
                <div className="h-px bg-zinc-700" />
                <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                  <Cpu size={12} />
                  <span>Assigned: Charlie</span>
                </div>
              </div>
              <div className="p-4 bg-zinc-800 rounded-2xl border border-zinc-700 flex flex-col gap-3 relative">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-zinc-700">
                  <ArrowRight size={20} />
                </div>
                <div className="flex items-center gap-2 text-orange-400">
                  <Code size={16} />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Action</span>
                </div>
                <p className="text-xs font-bold">API Endpoint Generation</p>
                <div className="h-px bg-zinc-700" />
                <div className="flex items-center gap-2 text-[10px] text-zinc-500">
                  <Cpu size={12} />
                  <span>Assigned: Mia</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => toast('Workflow Designer is in development.', 'info')}
              className="px-6 py-3 bg-primary rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center gap-2"
            >
              <Plus size={18} />
              Open Designer
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </div>
  );
}
