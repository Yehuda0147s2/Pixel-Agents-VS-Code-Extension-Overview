import React from 'react';
import { cn } from '@/src/lib/utils';
import Header, { Sidebar } from './components/Navigation';
import AgentsPanel from './components/AgentsPanel';
import CodeEditor from './components/CodeEditor';
import Explorer from './components/Explorer';
import AgentChat from './components/AgentChat';
import Terminal from './components/Terminal';

// Lazy load heavy view components
const ModelHub = React.lazy(() => import('./components/ModelHub'));
const ProjectBuilder = React.lazy(() => import('./components/ProjectBuilder'));
const Missions = React.lazy(() => import('./components/Missions'));
const Tests = React.lazy(() => import('./components/Tests'));
const Reports = React.lazy(() => import('./components/Reports'));
const Analytics = React.lazy(() => import('./components/Analytics'));
const SettingsView = React.lazy(() => import('./components/Settings'));
import { INITIAL_AGENTS, INITIAL_FILES } from './constants';
import { Agent, FileNode, ChatMessage } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu as AgentsPanelIcon, FileCode as CodeIcon, Terminal as TerminalIcon } from 'lucide-react';
import { healProject } from './services/healingService';
import { useToast } from './components/Toast';

export default function App() {
  const { toast } = useToast();
  const [view, setView] = React.useState('ide');
  const [agents, setAgents] = React.useState<Agent[]>(INITIAL_AGENTS);
  const [files, setFiles] = React.useState<FileNode[]>(INITIAL_FILES);
  const [isHealing, setIsHealing] = React.useState(false);
  const [showTerminal, setShowTerminal] = React.useState(true);

  const handleAddAgent = (agent: Agent) => {
    setAgents(prev => [...prev, agent]);
  };

  const handleHealProject = async () => {
    if (isHealing) return;
    setIsHealing(true);
    
    try {
      const fixes = await healProject(files);
      
      if (fixes.length === 0) {
        toast('No issues found. Project is healthy!', 'success');
      } else {
        // Apply fixes to the file tree
        setFiles(prev => {
          const newFiles = JSON.parse(JSON.stringify(prev)); // Deep clone
          
          fixes.forEach(fix => {
            const parts = fix.path.split('/');
            let current = newFiles[0]; // Assume root is the first element
            
            parts.forEach((part, index) => {
              const isLast = index === parts.length - 1;
              const existing = current.children?.find((c: any) => c.name === part);
              
              if (existing) {
                if (isLast) {
                  existing.content = fix.content;
                } else {
                  current = existing;
                }
              } else {
                // Create missing node
                const newNode: FileNode = {
                  id: Math.random().toString(36).substr(2, 9),
                  name: part,
                  type: isLast ? 'file' : 'directory',
                  children: isLast ? undefined : [],
                  content: isLast ? fix.content : undefined,
                  language: isLast ? 'javascript' : undefined
                };
                current.children?.push(newNode);
                if (!isLast) current = newNode;
              }
            });
          });
          
          return newFiles;
        });

        toast(`Agent fixed ${fixes.length} issues!`, 'success');
        
        // Add message to chat
        const healMsg: ChatMessage = {
          id: Date.now().toString(),
          sender: 'System',
          text: `🛡️ Self-Healing Agent has applied ${fixes.length} fixes to the project structure.`,
          timestamp: new Date(),
          isAgent: true
        };
        setMessages(prev => [...prev, healMsg]);
      }
    } catch (error) {
      console.error("Healing failed:", error);
      toast('Self-Healing failed. Please check your connection.', 'error');
    } finally {
      setIsHealing(false);
    }
  };
  const [activeFile, setActiveFile] = React.useState<FileNode | null>(INITIAL_FILES[0].children?.[0] || null);
  const [openFiles, setOpenFiles] = React.useState<FileNode[]>(activeFile ? [activeFile] : []);

  const handleFileSelect = (file: FileNode) => {
    setActiveFile(file);
    if (!openFiles.find(f => f.id === file.id)) {
      setOpenFiles(prev => [...prev, file]);
    }
  };

  const handleCloseFile = (fileId: string) => {
    const newOpenFiles = openFiles.filter(f => f.id !== fileId);
    setOpenFiles(newOpenFiles);
    if (activeFile?.id === fileId) {
      setActiveFile(newOpenFiles.length > 0 ? newOpenFiles[newOpenFiles.length - 1] : null);
    }
  };
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { id: '1', sender: 'Buddy', text: "I'll create the Flask routes! 🛠️", timestamp: new Date(), isAgent: true, agentId: 'buddy' },
    { id: '2', sender: 'Mia', text: "I'll handle the React components! ⚛️", timestamp: new Date(), isAgent: true, agentId: 'mia' },
    { id: '3', sender: 'Charlie', text: "Setting up database... 🗄️", timestamp: new Date(), isAgent: true, agentId: 'charlie' },
    { id: '4', sender: 'Devin', text: "Ready to build some APIs! 🚀", timestamp: new Date(), isAgent: true, agentId: 'devin' },
    { id: '5', sender: 'Studio', text: "IDE configuration is optimized and ready! 🏢", timestamp: new Date(), isAgent: true, agentId: 'studio' },
  ]);

  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'You',
      text,
      timestamp: new Date(),
      isAgent: false
    };
    setMessages(prev => [...prev, userMsg]);

    // Simulate agent response
    setTimeout(() => {
      const responses = [
        "On it! Adding login routes... 🔐",
        "Creating auth UI components... 🎨",
        "Updating database schema... 🗄️",
        "Running tests now! 🧪"
      ];
      const randomAgent = agents[Math.floor(Math.random() * agents.length)];
      const agentMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: randomAgent.name,
        text: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        isAgent: true,
        agentId: randomAgent.id
      };
      setMessages(prev => [...prev, agentMsg]);
    }, 1000);
  };

  const handleProjectGenerated = (name: string, newFiles: FileNode[]) => {
    setFiles(newFiles);
    const firstFile = newFiles[0].children?.[0] || newFiles[0];
    handleFileSelect(firstFile);
    setView('ide');
    
    const agentsMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'System',
      text: `🚀 Project "${name}" has been successfully generated by Buddy, Mia, and Charlie!`,
      timestamp: new Date(),
      isAgent: true
    };
    setMessages(prev => [...prev, agentsMsg]);
  };

  return (
    <div className="h-screen flex flex-col bg-zinc-100 text-zinc-900 overflow-hidden font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar activeView={view} onViewChange={setView} />
        
        <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">
          <AnimatePresence mode="wait">
            <React.Suspense fallback={
              <div className="flex-1 flex items-center justify-center bg-zinc-50">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                  <p className="text-zinc-400 font-bold text-[10px] uppercase tracking-widest">Loading Module...</p>
                </div>
              </div>
            }>
              {view === 'ide' ? (
                <motion.div 
                  key="ide"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex-1 flex flex-col md:flex-row overflow-hidden"
                >
                  {/* Left: Agents Panel */}
                  <AgentsPanel agents={agents} onAddAgent={handleAddAgent} />

                  {/* Center: Editor & Bottom Panels */}
                  <div className="flex-1 flex flex-col min-w-0">
                    <div className="flex-1 flex overflow-hidden">
                      <CodeEditor 
                        activeFile={activeFile} 
                        openFiles={openFiles}
                        onFileSelect={handleFileSelect}
                        onCloseFile={handleCloseFile}
                        onToggleTerminal={() => setShowTerminal(!showTerminal)}
                        showTerminal={showTerminal}
                      />
                      
                      {/* Right: Chat & Explorer Stack */}
                      <div className="w-80 border-l border-zinc-200 flex flex-col shrink-0 bg-white hidden lg:flex">
                        <div className="flex-1 overflow-hidden">
                          <Explorer 
                            files={files} 
                            onFileSelect={handleFileSelect} 
                            onHealProject={handleHealProject}
                            isHealing={isHealing}
                            activeFileId={activeFile?.id} 
                          />
                        </div>
                        <div className="h-[40%] border-t border-zinc-200 overflow-hidden">
                          <AgentChat 
                            messages={messages} 
                            agents={agents} 
                            onSendMessage={handleSendMessage} 
                          />
                        </div>
                      </div>
                    </div>

                    {/* Bottom: Terminal */}
                    <AnimatePresence>
                      {showTerminal && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 192, opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="border-t border-zinc-200 shrink-0 hidden md:block overflow-hidden"
                        >
                          <Terminal />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ) : view === 'hub' ? (
                <motion.div 
                  key="hub"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <ModelHub />
                </motion.div>
              ) : view === 'builder' ? (
                <motion.div 
                  key="builder"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex-1 flex"
                >
                  <ProjectBuilder onProjectGenerated={handleProjectGenerated} />
                </motion.div>
              ) : view === 'missions' ? (
                <motion.div 
                  key="missions"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <Missions />
                </motion.div>
              ) : view === 'tests' ? (
                <motion.div 
                  key="tests"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <Tests />
                </motion.div>
              ) : view === 'reports' ? (
                <motion.div 
                  key="reports"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <Reports />
                </motion.div>
              ) : view === 'analytics' ? (
                <motion.div 
                  key="analytics"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <Analytics />
                </motion.div>
              ) : view === 'settings' ? (
                <motion.div 
                  key="settings"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex"
                >
                  <SettingsView />
                </motion.div>
              ) : (
                <motion.div 
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex-1 flex items-center justify-center bg-zinc-50"
                >
                  <div className="text-center space-y-4">
                    <div className="w-20 h-20 bg-zinc-200 rounded-3xl mx-auto flex items-center justify-center text-zinc-400">
                      <CodeIcon size={40} />
                    </div>
                    <h2 className="text-xl font-bold text-zinc-900 uppercase tracking-widest">Coming Soon</h2>
                    <p className="text-zinc-500">The {view} module is currently being developed by our agents.</p>
                    <button 
                      onClick={() => setView('ide')}
                      className="px-6 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm uppercase tracking-wider"
                    >
                      Back to IDE
                    </button>
                  </div>
                </motion.div>
              )}
            </React.Suspense>
          </AnimatePresence>
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden h-16 bg-white border-t border-zinc-200 flex items-center justify-around px-4 shrink-0">
         <button onClick={() => setView('ide')} className={cn("p-2", view === 'ide' ? "text-indigo-600" : "text-zinc-400")}><AgentsPanelIcon size={24} /></button>
         <button onClick={() => setView('builder')} className={cn("p-2", view === 'builder' ? "text-indigo-600" : "text-zinc-400")}><CodeIcon size={24} /></button>
         <button onClick={() => setView('hub')} className={cn("p-2", view === 'hub' ? "text-indigo-600" : "text-zinc-400")}><TerminalIcon size={24} /></button>
      </div>
    </div>
  );
}
