import React from 'react';
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import javascript from 'react-syntax-highlighter/dist/esm/languages/prism/javascript';
import typescript from 'react-syntax-highlighter/dist/esm/languages/prism/typescript';
import css from 'react-syntax-highlighter/dist/esm/languages/prism/css';
import markup from 'react-syntax-highlighter/dist/esm/languages/prism/markup';
import markdown from 'react-syntax-highlighter/dist/esm/languages/prism/markdown';

// Register languages for PrismLight
SyntaxHighlighter.registerLanguage('python', python);
SyntaxHighlighter.registerLanguage('javascript', javascript);
SyntaxHighlighter.registerLanguage('typescript', typescript);
SyntaxHighlighter.registerLanguage('css', css);
SyntaxHighlighter.registerLanguage('html', markup);
SyntaxHighlighter.registerLanguage('markdown', markdown);

import { 
  FileCode, Sparkles, Search, Edit3, Save, RotateCcw, RotateCw, 
  Play, Bug, Check, X, Copy, Download, Code2, Settings2, Share2,
  Terminal as TerminalIcon
} from 'lucide-react';
import { FileNode } from '../types';
import { cn } from '@/src/lib/utils';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from 'motion/react';
import { useToast } from './Toast';

interface CodeEditorProps {
  activeFile: FileNode | null;
  openFiles: FileNode[];
  onFileSelect: (file: FileNode) => void;
  onCloseFile: (fileId: string) => void;
  onToggleTerminal?: () => void;
  showTerminal?: boolean;
}

export default function CodeEditor({ 
  activeFile, 
  openFiles, 
  onFileSelect, 
  onCloseFile, 
  onToggleTerminal, 
  showTerminal 
}: CodeEditorProps) {
  const { toast } = useToast();
  const [code, setCode] = React.useState(activeFile?.content || '');
  const [isEditing, setIsEditing] = React.useState(false);
  const [isAssisting, setIsAssisting] = React.useState(false);
  const [aiResponse, setAiResponse] = React.useState<string | null>(null);
  const [showSearch, setShowSearch] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState('');

  React.useEffect(() => {
    if (activeFile?.content) {
      setCode(activeFile.content);
      setIsEditing(false);
    }
  }, [activeFile]);

  const handleAIAssist = async () => {
    if (!code || isAssisting) return;
    setIsAssisting(true);
    toast('AI is analyzing your code...', 'info');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Review and improve this code. Provide the full improved code block: \n\n${code}`,
        config: {
          systemInstruction: "You are a senior code reviewer. Provide only the improved code, no explanations."
        }
      });
      
      const improvedCode = response.text?.replace(/```[a-z]*\n/g, '').replace(/```/g, '').trim();
      if (improvedCode) {
        setAiResponse(improvedCode);
        toast('AI has suggested improvements!', 'success');
      }
    } catch (error) {
      console.error("AI Assist failed:", error);
      toast('AI Assist failed. Please check your connection.', 'error');
    } finally {
      setIsAssisting(false);
    }
  };

  const applyAIChange = () => {
    if (aiResponse) {
      setCode(aiResponse);
      setAiResponse(null);
      toast('AI changes applied successfully.', 'success');
    }
  };

  const handleToolbarAction = (action: string) => {
    switch (action) {
      case 'Save':
        setIsEditing(false);
        toast('File saved successfully.', 'success');
        break;
      case 'Copy':
        navigator.clipboard.writeText(code);
        toast('Code copied to clipboard.', 'success');
        break;
      case 'Download':
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = activeFile?.name || 'code.txt';
        a.click();
        URL.revokeObjectURL(url);
        toast('Downloading file...', 'info');
        break;
      case 'Search':
        setShowSearch(!showSearch);
        break;
      case 'Edit':
        setIsEditing(!isEditing);
        break;
      default:
        toast(`${action} action triggered.`, 'info');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white relative">
      {/* Tab Bar */}
      <div className="h-9 bg-zinc-100/50 border-b border-zinc-200 flex items-center overflow-x-auto no-scrollbar shrink-0">
        <AnimatePresence mode="popLayout">
          {openFiles.map((file) => (
            <motion.div
              key={file.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={() => onFileSelect(file)}
              className={cn(
                "group h-full flex items-center gap-2 px-3 border-r border-zinc-200 cursor-pointer transition-all min-w-[120px] max-w-[200px] relative",
                activeFile?.id === file.id ? "bg-white" : "hover:bg-zinc-200/50"
              )}
            >
              {activeFile?.id === file.id && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />
              )}
              <FileCode size={14} className={cn(activeFile?.id === file.id ? "text-primary" : "text-zinc-400")} />
              <span className={cn(
                "text-[11px] font-medium truncate flex-1",
                activeFile?.id === file.id ? "text-zinc-900" : "text-zinc-500"
              )}>
                {file.name}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseFile(file.id);
                }}
                className="p-0.5 rounded-md hover:bg-zinc-200 opacity-0 group-hover:opacity-100 transition-all text-zinc-400 hover:text-zinc-600"
              >
                <X size={12} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Toolbar */}
      <div className="h-10 border-b border-zinc-200 flex items-center justify-between px-3 bg-zinc-50/50 shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-0.5">
            {[
              { Icon: Save, label: 'Save' },
              { Icon: RotateCcw, label: 'Undo' },
              { Icon: RotateCw, label: 'Redo' },
              { Icon: Search, label: 'Search' },
              { Icon: Edit3, label: 'Edit', active: isEditing },
              { Icon: Code2, label: 'Format' },
              { Icon: Copy, label: 'Copy' },
              { Icon: Download, label: 'Download' },
            ].map(({ Icon, label, active }, i) => (
              <button 
                key={i} 
                onClick={() => handleToolbarAction(label)}
                className={cn(
                  "p-1.5 rounded transition-all",
                  active ? "bg-primary-light text-primary" : "hover:bg-zinc-200 text-zinc-500"
                )}
                title={label}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleAIAssist}
            disabled={isAssisting}
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 bg-primary-muted text-primary rounded-md hover:bg-primary-light transition-all text-[10px] font-bold uppercase tracking-wider border border-primary-light",
              isAssisting && "animate-pulse opacity-50"
            )}
          >
            <Sparkles size={12} />
            {isAssisting ? 'Thinking...' : 'AI Assist'}
          </button>
          <div className="h-4 w-px bg-zinc-200" />
          <div className="flex items-center gap-0.5">
            {[
              { Icon: Play, label: 'Run', color: 'text-emerald-600', hover: 'hover:bg-emerald-50' },
              { Icon: Bug, label: 'Debug', color: 'text-red-600', hover: 'hover:bg-red-50' },
              { Icon: TerminalIcon, label: 'Terminal', active: showTerminal, color: 'text-zinc-500', hover: 'hover:bg-zinc-100' },
              { Icon: Share2, label: 'Share', color: 'text-zinc-500', hover: 'hover:bg-zinc-100' },
              { Icon: Settings2, label: 'Settings', color: 'text-zinc-500', hover: 'hover:bg-zinc-100' },
            ].map(({ Icon, label, color, hover, active }, i) => (
              <button 
                key={i} 
                onClick={() => label === 'Terminal' ? onToggleTerminal?.() : handleToolbarAction(label)}
                className={cn(
                  "p-1.5 rounded transition-all", 
                  color, 
                  hover,
                  active && "bg-zinc-200 text-zinc-900"
                )}
                title={label}
              >
                <Icon size={14} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Search Bar Overlay */}
      <AnimatePresence>
        {showSearch && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-10 left-0 right-0 z-30 bg-white border-b border-zinc-200 p-2 shadow-sm flex items-center gap-2"
          >
            <Search size={14} className="text-zinc-400 ml-2" />
            <input 
              autoFocus
              type="text" 
              placeholder="Search in file..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm"
            />
            <button onClick={() => setShowSearch(false)} className="p-1 hover:bg-zinc-100 rounded text-zinc-400">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto relative font-mono text-sm group custom-scrollbar">
        {activeFile ? (
          <div className="h-full relative">
            {isEditing ? (
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full p-6 bg-white border-none focus:ring-0 resize-none font-mono text-[13px] leading-relaxed text-zinc-800"
                spellCheck={false}
              />
            ) : (
              <SyntaxHighlighter
                language={activeFile.language || 'javascript'}
                style={oneLight}
                customStyle={{
                  margin: 0,
                  padding: '1.5rem',
                  fontSize: '13px',
                  backgroundColor: 'transparent',
                  height: '100%',
                }}
                showLineNumbers
                lineNumberStyle={{ minWidth: '3em', paddingRight: '1em', color: '#cbd5e1', textAlign: 'right' }}
              >
                {code}
              </SyntaxHighlighter>
            )}

            {/* AI Suggestion Overlay */}
            <AnimatePresence>
              {aiResponse && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 right-6 left-6 bg-white border border-primary-light rounded-2xl shadow-2xl overflow-hidden z-20"
                >
                  <div className="p-4 bg-primary-muted border-b border-primary-light flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary">
                      <Sparkles size={16} />
                      <span className="text-xs font-bold uppercase tracking-widest">AI Improvement Suggested</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => setAiResponse(null)}
                        className="px-3 py-1.5 text-zinc-400 hover:text-zinc-600 text-[10px] font-bold uppercase tracking-wider transition-colors"
                      >
                        Discard
                      </button>
                      <button 
                        onClick={applyAIChange}
                        className="px-4 py-1.5 bg-primary text-white rounded-lg text-[10px] font-bold uppercase tracking-wider hover:bg-primary/90 transition-all flex items-center gap-2 shadow-lg shadow-primary-light"
                      >
                        <Check size={14} />
                        Apply Changes
                      </button>
                    </div>
                  </div>
                  <div className="max-h-60 overflow-auto p-4 bg-zinc-50/50">
                    <SyntaxHighlighter
                      language={activeFile.language || 'javascript'}
                      style={oneLight}
                      customStyle={{ margin: 0, padding: 0, background: 'transparent', fontSize: '11px' }}
                    >
                      {aiResponse}
                    </SyntaxHighlighter>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-zinc-400 gap-4">
            <div className="w-16 h-16 rounded-full bg-zinc-50 flex items-center justify-center">
              <FileCode size={32} />
            </div>
            <p className="text-sm font-medium">Select a file to start coding</p>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="h-6 border-t border-zinc-200 bg-zinc-50 flex items-center justify-between px-3 shrink-0">
        <div className="flex items-center gap-4 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          <span>Ln {code.split('\n').length}, Col {code.length}</span>
          <span>UTF-8</span>
          <span>{activeFile?.language || 'Plain Text'}</span>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
          <span className="flex items-center gap-1 text-emerald-500">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            0 Issues
          </span>
          <span>{isEditing ? 'Editing...' : 'Saved'}</span>
        </div>
      </div>
    </div>
  );
}
