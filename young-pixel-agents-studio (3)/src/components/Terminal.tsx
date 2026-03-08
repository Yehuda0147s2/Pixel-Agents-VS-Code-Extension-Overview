import React from 'react';
import { Terminal as TerminalIcon, Plus, X, Maximize2, Trash2, Palette, History, ChevronRight, Search } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useToast } from './Toast';
import { motion, AnimatePresence } from 'motion/react';

interface Log {
  type: 'user' | 'system' | 'error' | 'success' | 'agent';
  text: string;
  agentName?: string;
}

interface TerminalTab {
  id: string;
  name: string;
  logs: Log[];
  history: string[];
  historyIndex: number;
}

const THEMES = {
  dark: {
    bg: 'bg-[#09090b]',
    header: 'bg-[#121217]',
    text: 'text-zinc-300',
    prompt: 'text-emerald-500',
    accent: 'text-primary',
    cursor: 'bg-primary',
  },
  matrix: {
    bg: 'bg-black',
    header: 'bg-[#051005]',
    text: 'text-green-500',
    prompt: 'text-green-400',
    accent: 'text-green-600',
    cursor: 'bg-green-500',
  },
  cyberpunk: {
    bg: 'bg-[#000b1e]',
    header: 'bg-[#001535]',
    text: 'text-cyan-400',
    prompt: 'text-fuchsia-500',
    accent: 'text-yellow-400',
    cursor: 'bg-fuchsia-500',
  },
  light: {
    bg: 'bg-zinc-50',
    header: 'bg-zinc-100',
    text: 'text-zinc-800',
    prompt: 'text-indigo-600',
    accent: 'text-indigo-500',
    cursor: 'bg-indigo-600',
  }
};

type ThemeKey = keyof typeof THEMES;

export default function Terminal() {
  const { toast } = useToast();
  const [tabs, setTabs] = React.useState<TerminalTab[]>([
    {
      id: '1',
      name: 'Main',
      logs: [
        { type: 'system', text: 'Welcome to Young Pixel Agents Studio Terminal v2.0' },
        { type: 'system', text: 'Type "help" to see available commands.' },
      ],
      history: [],
      historyIndex: -1,
    }
  ]);
  const [activeTabId, setActiveTabId] = React.useState('1');
  const [theme, setTheme] = React.useState<ThemeKey>('dark');
  const [input, setInput] = React.useState('');
  const [showHistorySearch, setShowHistorySearch] = React.useState(false);
  const [historySearchTerm, setHistorySearchTerm] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const activeTab = tabs.find(t => t.id === activeTabId) || tabs[0];
  const currentTheme = THEMES[theme];

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeTab.logs]);

  const addTab = () => {
    const newId = Math.random().toString(36).substr(2, 9);
    const newTab: TerminalTab = {
      id: newId,
      name: `Session ${tabs.length + 1}`,
      logs: [{ type: 'system', text: `New terminal session started (${newId})` }],
      history: [],
      historyIndex: -1,
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newId);
    toast('New terminal session opened.', 'info');
  };

  const removeTab = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (tabs.length === 1) {
      toast('Cannot close the last terminal session.', 'error');
      return;
    }
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
  };

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    let newLogs: Log[] = [...activeTab.logs, { type: 'user', text: cmd }];

    switch (trimmedCmd) {
      case 'help':
        newLogs.push({ type: 'system', text: 'Available commands: help, clear, ls, whoami, date, theme [name], agents, exit' });
        break;
      case 'clear':
        newLogs = [];
        break;
      case 'ls':
        newLogs.push({ type: 'system', text: 'app.py  requirements.txt  static/  templates/  README.md' });
        break;
      case 'whoami':
        newLogs.push({ type: 'system', text: 'developer@young-pixel-agents' });
        break;
      case 'date':
        newLogs.push({ type: 'system', text: new Date().toLocaleString() });
        break;
      case 'agents':
        newLogs.push({ type: 'agent', text: 'Buddy: Building API routes...', agentName: 'Buddy' });
        newLogs.push({ type: 'agent', text: 'Mia: Designing UI components...', agentName: 'Mia' });
        newLogs.push({ type: 'agent', text: 'Charlie: Running database migrations...', agentName: 'Charlie' });
        break;
      case 'theme matrix':
        setTheme('matrix');
        newLogs.push({ type: 'success', text: 'Theme changed to Matrix' });
        break;
      case 'theme cyberpunk':
        setTheme('cyberpunk');
        newLogs.push({ type: 'success', text: 'Theme changed to Cyberpunk' });
        break;
      case 'theme dark':
        setTheme('dark');
        newLogs.push({ type: 'success', text: 'Theme changed to Dark' });
        break;
      case 'theme light':
        setTheme('light');
        newLogs.push({ type: 'success', text: 'Theme changed to Light' });
        break;
      case 'exit':
        toast('Terminal session ended.', 'info');
        break;
      default:
        if (trimmedCmd.startsWith('theme ')) {
          newLogs.push({ type: 'error', text: `Unknown theme. Available: dark, matrix, cyberpunk, light` });
        } else if (trimmedCmd !== '') {
          newLogs.push({ type: 'error', text: `Command not found: ${trimmedCmd}` });
        }
    }

    setTabs(tabs.map(t => t.id === activeTabId ? { 
      ...t, 
      logs: newLogs, 
      history: [cmd, ...t.history].slice(0, 50),
      historyIndex: -1 
    } : t));
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 'r') {
      e.preventDefault();
      setShowHistorySearch(prev => !prev);
      setHistorySearchTerm('');
      return;
    }

    if (showHistorySearch) {
      if (e.key === 'Escape') {
        setShowHistorySearch(false);
      }
      return;
    }

    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIndex = activeTab.historyIndex + 1;
      if (nextIndex < activeTab.history.length) {
        const cmd = activeTab.history[nextIndex];
        setInput(cmd);
        setTabs(tabs.map(t => t.id === activeTabId ? { ...t, historyIndex: nextIndex } : t));
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = activeTab.historyIndex - 1;
      if (nextIndex >= 0) {
        const cmd = activeTab.history[nextIndex];
        setInput(cmd);
        setTabs(tabs.map(t => t.id === activeTabId ? { ...t, historyIndex: nextIndex } : t));
      } else if (nextIndex === -1) {
        setInput('');
        setTabs(tabs.map(t => t.id === activeTabId ? { ...t, historyIndex: -1 } : t));
      }
    }
  };

  const cycleTheme = () => {
    const keys = Object.keys(THEMES) as ThemeKey[];
    const currentIndex = keys.indexOf(theme);
    const nextIndex = (currentIndex + 1) % keys.length;
    setTheme(keys[nextIndex]);
    toast(`Theme changed to ${keys[nextIndex]}`, 'info');
  };

  return (
    <div className={cn("h-full flex flex-col font-mono text-[11px] transition-colors duration-300", currentTheme.bg, currentTheme.text)}>
      {/* Terminal Header */}
      <div className={cn("h-10 border-b border-zinc-800/50 flex items-center justify-between px-4 shrink-0", currentTheme.header)}>
        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            <TerminalIcon size={14} className={currentTheme.accent} />
            <span className="font-bold uppercase tracking-widest text-[9px] opacity-60">Terminal</span>
          </div>
          
          <div className="flex gap-1">
            <AnimatePresence mode="popLayout">
              {tabs.map((tab) => (
                <motion.button 
                  key={tab.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={() => setActiveTabId(tab.id)}
                  className={cn(
                    "group flex items-center gap-2 px-3 py-1 rounded-md text-[9px] font-bold uppercase tracking-widest transition-all shrink-0",
                    activeTabId === tab.id 
                      ? "bg-primary text-white shadow-lg shadow-primary/20" 
                      : "text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50"
                  )}
                >
                  {tab.name}
                  <X 
                    size={10} 
                    className="opacity-0 group-hover:opacity-100 hover:text-rose-400 transition-all" 
                    onClick={(e) => removeTab(e, tab.id)}
                  />
                </motion.button>
              ))}
            </AnimatePresence>
            <button 
              onClick={addTab}
              className="p-1 text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800/50 rounded transition-all"
            >
              <Plus size={12} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0 ml-4">
          <button 
            onClick={cycleTheme}
            className="p-1.5 hover:bg-zinc-800/50 rounded-lg text-zinc-500 hover:text-zinc-300 transition-colors"
            title="Cycle Theme"
          >
            <Palette size={14} />
          </button>
          <button 
            onClick={() => setShowHistorySearch(!showHistorySearch)}
            className={cn(
              "p-1.5 rounded-lg transition-colors",
              showHistorySearch ? "bg-primary text-white" : "hover:bg-zinc-800/50 text-zinc-500 hover:text-zinc-300"
            )}
            title="Search History (Ctrl+R)"
          >
            <Search size={14} />
          </button>
          <button 
            onClick={() => toast('Command history: ' + activeTab.history.join(', '), 'info')}
            className="p-1.5 hover:bg-zinc-800/50 rounded-lg text-zinc-500 hover:text-zinc-300 transition-colors"
            title="View History"
          >
            <History size={14} />
          </button>
          <div className="w-px h-4 bg-zinc-800 mx-1" />
          <button 
            onClick={() => {
              setTabs(tabs.map(t => t.id === activeTabId ? { ...t, logs: [] } : t));
              toast('Terminal cleared.', 'info');
            }}
            className="p-1.5 hover:bg-zinc-800/50 rounded-lg text-zinc-500 hover:text-rose-400 transition-colors"
            title="Clear Terminal"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* History Search Overlay */}
      <AnimatePresence>
        {showHistorySearch && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={cn("absolute top-10 left-0 right-0 z-50 p-4 border-b border-zinc-800/50 shadow-2xl", currentTheme.header)}
          >
            <div className="flex items-center gap-3 mb-3">
              <Search size={14} className={currentTheme.accent} />
              <input 
                autoFocus
                type="text" 
                placeholder="Search command history..."
                value={historySearchTerm}
                onChange={e => setHistorySearchTerm(e.target.value)}
                className="flex-1 bg-transparent border-none focus:ring-0 text-[11px] font-mono outline-none"
              />
              <button onClick={() => setShowHistorySearch(false)} className="p-1 hover:bg-zinc-800 rounded text-zinc-500">
                <X size={14} />
              </button>
            </div>
            <div className="max-h-40 overflow-y-auto space-y-1 custom-scrollbar">
              {activeTab.history
                .filter(cmd => cmd.toLowerCase().includes(historySearchTerm.toLowerCase()))
                .map((cmd, i) => (
                  <button 
                    key={i}
                    onClick={() => {
                      setInput(cmd);
                      setShowHistorySearch(false);
                      inputRef.current?.focus();
                    }}
                    className="w-full text-left px-3 py-1.5 hover:bg-zinc-800 rounded text-[10px] opacity-70 hover:opacity-100 transition-all flex items-center gap-2"
                  >
                    <ChevronRight size={10} className={currentTheme.accent} />
                    {cmd}
                  </button>
                ))}
              {activeTab.history.length === 0 && (
                <p className="text-center py-4 text-zinc-600 italic">No command history yet.</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terminal Body */}
      <div 
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        className="flex-1 overflow-y-auto p-5 space-y-1 custom-scrollbar cursor-text"
      >
        {activeTab.logs.map((log, i) => (
          <div key={i} className="flex gap-3 group animate-in fade-in slide-in-from-left-1 duration-200">
            <span className={cn(
              "shrink-0 font-bold w-4 text-center",
              log.type === 'user' && currentTheme.prompt,
              log.type === 'system' && "text-zinc-600",
              log.type === 'error' && "text-rose-500",
              log.type === 'success' && "text-emerald-500",
              log.type === 'agent' && "text-primary"
            )}>
              {log.type === 'user' ? '➜' : log.type === 'agent' ? '🤖' : '•'}
            </span>
            <span className={cn(
               "leading-relaxed tracking-tight break-all",
               log.type === 'system' && "italic opacity-60",
               log.type === 'error' && "font-bold",
               log.type === 'user' && "font-medium"
            )}>
              {log.type === 'user' && <span className="mr-2 opacity-50">developer@studio:~$</span>}
              {log.text}
            </span>
          </div>
        ))}

        {/* Input Line */}
        <div className="flex gap-3 items-start pt-1">
          <span className={cn("font-bold w-4 text-center", currentTheme.prompt)}>➜</span>
          <div className="flex-1 flex flex-wrap items-center gap-2">
            <span className={cn("font-bold opacity-50", currentTheme.accent)}>developer@studio:~$</span>
            <div className="flex-1 relative min-w-[100px]">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent border-none focus:ring-0 p-0 m-0 outline-none text-inherit font-mono"
                autoFocus
                spellCheck={false}
              />
              {input === '' && (
                <motion.div 
                  animate={{ opacity: [1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className={cn("absolute left-0 top-0 w-2 h-4", currentTheme.cursor)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Terminal Footer Status */}
      <div className={cn("h-6 border-t border-zinc-800/30 px-4 flex items-center justify-between opacity-40 text-[9px] font-bold uppercase tracking-widest shrink-0", currentTheme.header)}>
        <div className="flex items-center gap-4">
          <span>Session: {activeTab.name}</span>
          <span>Theme: {theme}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Connected
          </span>
        </div>
      </div>
    </div>
  );
}
