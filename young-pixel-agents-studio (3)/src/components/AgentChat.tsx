import React from 'react';
import { Send, Sparkles, Terminal as TerminalIcon, Command, Cpu, Palette, Database, HelpCircle } from 'lucide-react';
import { ChatMessage, Agent } from '../types';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from './Toast';

interface AgentChatProps {
  messages: ChatMessage[];
  agents: Agent[];
  onSendMessage: (text: string) => void;
}

const COMMANDS = [
  { id: 'buddy-api', cmd: '/buddy build-api', desc: 'Generate backend API structure', agent: 'Buddy', icon: Cpu },
  { id: 'buddy-debug', cmd: '/buddy debug', desc: 'Scan current file for bugs', agent: 'Buddy', icon: Cpu },
  { id: 'mia-ui', cmd: '/mia design-ui', desc: 'Create UI component template', agent: 'Mia', icon: Palette },
  { id: 'mia-anim', cmd: '/mia animate', desc: 'Add motion to current view', agent: 'Mia', icon: Palette },
  { id: 'charlie-db', cmd: '/charlie setup-db', desc: 'Initialize database schema', agent: 'Charlie', icon: Database },
  { id: 'charlie-sec', cmd: '/charlie secure', desc: 'Audit security headers', agent: 'Charlie', icon: Database },
  { id: 'help', cmd: '/help', desc: 'Show available commands', agent: 'System', icon: HelpCircle },
];

export default function AgentChat({ messages, agents, onSendMessage }: AgentChatProps) {
  const { toast } = useToast();
  const [input, setInput] = React.useState('');
  const [showCommands, setShowCommands] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);
    setShowCommands(value.startsWith('/'));
  };

  const selectCommand = (cmd: string) => {
    setInput(cmd + ' ');
    setShowCommands(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (input.startsWith('/')) {
      const cmd = COMMANDS.find(c => input.startsWith(c.cmd));
      if (cmd) {
        toast(`Invoking ${cmd.agent}: ${cmd.desc}`, 'success');
      } else if (input.startsWith('/help')) {
        toast('Available commands: ' + COMMANDS.map(c => c.cmd).join(', '), 'info');
      }
    }

    onSendMessage(input);
    setInput('');
    setShowCommands(false);
  };

  const filteredCommands = COMMANDS.filter(c => 
    c.cmd.toLowerCase().includes(input.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-white relative">
      <div className="p-3 border-b border-zinc-200 flex items-center justify-between bg-zinc-50/50 shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-600" />
          <h2 className="font-bold text-xs text-zinc-800 uppercase tracking-tight">Agent Chat</h2>
        </div>
        <div className="flex items-center gap-1">
          <div className="flex -space-x-2">
            {agents.map(agent => (
              <div 
                key={agent.id} 
                onClick={() => toast(`Chatting with ${agent.name}`, 'info')}
                className={cn("w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[10px] cursor-pointer hover:scale-110 transition-transform", agent.color)}
              >
                {agent.avatar}
              </div>
            ))}
          </div>
          <div className="w-4" />
          <button 
            onClick={() => { setShowCommands(!showCommands); setInput(showCommands ? '' : '/'); }}
            className={cn(
              "p-1 rounded transition-all",
              showCommands ? "bg-indigo-100 text-indigo-600" : "hover:bg-zinc-200 text-zinc-500"
            )}
          >
            <Command size={14} />
          </button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const agent = msg.agentId ? agents.find(a => a.id === msg.agentId) : null;
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: msg.isAgent ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                className={cn(
                  "flex flex-col max-w-[85%]",
                  msg.isAgent ? "self-start" : "self-end items-end"
                )}
              >
                {msg.isAgent && (
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1 ml-1">
                    {msg.sender}
                  </span>
                )}
                <div
                  className={cn(
                    "px-3 py-2 rounded-2xl text-sm shadow-sm",
                    msg.isAgent 
                      ? "bg-zinc-100 text-zinc-800 rounded-tl-none border border-zinc-200" 
                      : "bg-indigo-600 text-white rounded-tr-none"
                  )}
                >
                  {msg.text}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Command Suggestions */}
      <AnimatePresence>
        {showCommands && filteredCommands.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-16 left-4 right-4 bg-white border border-zinc-200 rounded-2xl shadow-2xl overflow-hidden z-20"
          >
            <div className="p-2 border-b border-zinc-100 bg-zinc-50 flex items-center justify-between">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-2">Quick Commands</span>
              <button onClick={() => setShowCommands(false)} className="p-1 hover:bg-zinc-200 rounded">
                <Command size={10} className="text-zinc-400" />
              </button>
            </div>
            <div className="max-h-48 overflow-y-auto">
              {filteredCommands.map((c) => (
                <button
                  key={c.id}
                  onClick={() => selectCommand(c.cmd)}
                  className="w-full flex items-center gap-3 p-3 hover:bg-indigo-50 transition-colors text-left group"
                >
                  <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center text-zinc-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                    <c.icon size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-zinc-800 group-hover:text-indigo-700">{c.cmd}</p>
                    <p className="text-[10px] text-zinc-500">{c.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="p-3 border-t border-zinc-200 shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">
            <TerminalIcon size={14} />
          </div>
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Type / for commands..."
            className="w-full pl-9 pr-12 py-2.5 bg-zinc-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder:text-zinc-400"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200"
          >
            <Send size={14} />
          </button>
        </form>
      </div>
    </div>
  );
}
