import React from 'react';
import { Folder, File, ChevronRight, ChevronDown, Plus, Search, Puzzle, RefreshCw, Layers, ShieldAlert, Sparkles, Zap } from 'lucide-react';
import { FileNode } from '../types';
import { cn } from '@/src/lib/utils';
import { useToast } from './Toast';
import { motion, AnimatePresence } from 'motion/react';

interface ExplorerProps {
  files: FileNode[];
  onFileSelect: (file: FileNode) => void;
  onHealProject?: () => void;
  isHealing?: boolean;
  activeFileId?: string;
}

interface FileItemProps {
  node: FileNode;
  depth: number;
  isExpanded: boolean;
  isActive: boolean;
  onToggle: (id: string) => void;
  onSelect: (node: FileNode) => void;
}

const FileItem = React.memo(({ node, depth, isExpanded, isActive, onToggle, onSelect }: FileItemProps) => {
  const isDir = node.type === 'directory';
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -5 }}
      animate={{ opacity: 1, x: 0 }}
      className={cn(
        "flex items-center gap-1.5 py-1 px-2 cursor-pointer hover:bg-zinc-100 rounded-md transition-all group relative",
        isActive && "bg-primary-muted text-primary font-medium"
      )}
      style={{ paddingLeft: `${depth * 12 + 8}px` }}
      onClick={() => isDir ? onToggle(node.id) : onSelect(node)}
    >
      {isActive && <div className="absolute left-0 top-1 bottom-1 w-0.5 bg-primary rounded-full" />}
      <span className="text-zinc-400 group-hover:text-zinc-600">
        {isDir ? (
          isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
        ) : (
          <File size={14} className={cn(isActive ? "text-primary" : "text-zinc-400")} />
        )}
      </span>
      {isDir && <Folder size={14} className={cn(isExpanded ? "text-amber-400 fill-amber-400" : "text-amber-300 fill-amber-100")} />}
      <span className="text-[11px] truncate tracking-tight">{node.name}</span>
    </motion.div>
  );
});

export default React.memo(function Explorer({ files, onFileSelect, onHealProject, isHealing, activeFileId }: ExplorerProps) {
  const { toast } = useToast();
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({ 'root': true });
  const [activeTab, setActiveTab] = React.useState('Explorer');

  const toggle = (id: string) => {
    setExpanded(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const collapseAll = () => {
    setExpanded({ 'root': true });
    toast('All directories collapsed.', 'info');
  };

  const refreshWorkspace = () => {
    toast('Workspace refreshed.', 'success');
  };

  const renderTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map(node => {
      const isDir = node.type === 'directory';
      const isExpanded = expanded[node.id];
      const isActive = activeFileId === node.id;

      return (
        <div key={node.id}>
          <FileItem 
            node={node}
            depth={depth}
            isExpanded={!!isExpanded}
            isActive={isActive}
            onToggle={toggle}
            onSelect={onFileSelect}
          />
          <AnimatePresence>
            {isDir && isExpanded && node.children && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="border-l border-zinc-100 ml-[14px] overflow-hidden"
              >
                {renderTree(node.children, depth + 1)}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    });
  };

  return (
    <div className="h-full flex flex-col bg-zinc-50/50">
      <div className="flex border-b border-zinc-200 bg-white">
        {['Explorer', 'Search', 'Extensions'].map((tab) => (
          <button
            key={tab}
            onClick={() => { setActiveTab(tab); toast(`${tab} tab selected.`, 'info'); }}
            className={cn(
              "flex-1 py-2.5 text-[10px] font-bold uppercase tracking-widest border-b-2 transition-all",
              activeTab === tab ? "border-primary text-primary bg-zinc-50/30" : "border-transparent text-zinc-400 hover:text-zinc-600"
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      
      <div className="p-3 flex items-center justify-between border-b border-zinc-100 bg-white/50">
        <div className="flex items-center gap-2">
          <Layers size={14} className="text-zinc-400" />
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Workspace</span>
        </div>
        <div className="flex gap-1">
          <button 
            onClick={refreshWorkspace}
            className="p-1.5 hover:bg-zinc-200 rounded-lg text-zinc-400 hover:text-zinc-600 transition-colors"
            title="Refresh Workspace"
          >
            <RefreshCw size={12} />
          </button>
          <button 
            onClick={collapseAll}
            className="p-1.5 hover:bg-zinc-200 rounded-lg text-zinc-400 hover:text-zinc-600 transition-colors"
            title="Collapse All"
          >
            <ChevronRight size={12} className="rotate-90" />
          </button>
          <button 
            onClick={() => toast('New file creation coming soon!', 'info')}
            className="p-1.5 hover:bg-zinc-200 rounded-lg text-zinc-400 hover:text-zinc-600 transition-colors"
            title="New File"
          >
            <Plus size={12} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-1 custom-scrollbar">
        {renderTree(files)}
      </div>

      {/* Self-Healing Agent Section */}
      <div className="p-3 border-t border-zinc-200 bg-white space-y-3">
        <div className="flex items-center justify-between text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <ShieldAlert size={12} className="text-amber-500" />
            <span>Agent Diagnostics</span>
          </div>
          <span className="text-emerald-500">Healthy</span>
        </div>
        
        <button 
          onClick={onHealProject}
          disabled={isHealing}
          className={cn(
            "w-full py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-sm",
            isHealing 
              ? "bg-amber-50 text-amber-600 border border-amber-100 animate-pulse" 
              : "bg-primary text-white hover:bg-primary/90 shadow-primary-light"
          )}
        >
          {isHealing ? (
            <>
              <Zap size={12} className="animate-bounce" />
              Healing Project...
            </>
          ) : (
            <>
              <Sparkles size={12} />
              Self-Healing Fix
            </>
          )}
        </button>

        <div className="space-y-1.5 text-[10px] text-zinc-500 font-medium">
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1"><File size={10} /> Files</span>
            <span className="text-zinc-900">{files[0]?.children?.length || 0}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="flex items-center gap-1"><Zap size={10} /> Health</span>
            <span className="text-emerald-500 font-bold">98%</span>
          </div>
        </div>
      </div>
    </div>
  );
});
