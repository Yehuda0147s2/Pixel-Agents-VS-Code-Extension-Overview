import React from 'react';
import { Search, Files, Puzzle, Play, FlaskConical, BarChart3, Trophy, Settings, Bell, User, Cpu, TrendingUp, FileText } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useToast } from './Toast';

export default React.memo(function Header() {
  const { toast } = useToast();

  return (
    <header className="h-14 border-b border-zinc-200 bg-white flex items-center justify-between px-6 shrink-0 z-50">
      <div className="flex items-center gap-4">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-light ring-4 ring-primary-muted">
          Y
        </div>
        <h1 className="font-bold text-zinc-900 tracking-tight hidden md:block text-lg">
          YOUNG PIXEL AGENTS STUDIO <span className="text-zinc-400 font-medium ml-1 text-sm">v2.0</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1 bg-zinc-100 p-1 rounded-xl border border-zinc-200">
          <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-zinc-600 hover:text-zinc-900 transition-colors">Docs</button>
          <button className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest bg-white text-primary rounded-lg shadow-sm border border-zinc-200">Support</button>
        </div>
        <div className="h-6 w-px bg-zinc-200 mx-1" />
        <button 
          onClick={() => toast('No new notifications.', 'info')}
          className="p-2 hover:bg-zinc-100 rounded-xl transition-all text-zinc-500 hover:text-zinc-900 relative"
        >
          <Bell size={18} />
          <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
        </button>
        <button 
          onClick={() => toast('Quick settings opened.', 'info')}
          className="p-2 hover:bg-zinc-100 rounded-xl transition-all text-zinc-500 hover:text-zinc-900"
        >
          <Settings size={18} />
        </button>
        <div 
          onClick={() => toast('User profile settings.', 'info')}
          className="w-9 h-9 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-600 ml-1 cursor-pointer hover:bg-white hover:shadow-md hover:border-primary-light transition-all group"
        >
          <User size={18} className="group-hover:text-primary transition-colors" />
        </div>
      </div>
    </header>
  );
});

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar = React.memo(function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const items = [
    { id: 'ide', icon: Files, label: 'IDE' },
    { id: 'builder', icon: Puzzle, label: 'Builder' },
    { id: 'hub', icon: Cpu, label: 'AI Hub' },
    { id: 'analytics', icon: TrendingUp, label: 'Analytics' },
    { id: 'tests', icon: FlaskConical, label: 'Tests' },
    { id: 'reports', icon: FileText, label: 'Reports' },
    { id: 'missions', icon: Trophy, label: 'Missions' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="w-16 md:w-56 border-r border-zinc-200 bg-zinc-50/50 flex flex-col shrink-0">
      <div className="p-4 space-y-1">
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-4 px-3 hidden md:block">Studio Controls</p>
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 p-3 rounded-xl transition-all group relative",
              activeView === item.id 
                ? "bg-white shadow-md text-primary border border-zinc-200" 
                : "text-zinc-500 hover:bg-white hover:shadow-sm hover:text-zinc-900 border border-transparent"
            )}
          >
            {activeView === item.id && (
              <div className="absolute left-0 top-3 bottom-3 w-1 bg-primary rounded-full -ml-px" />
            )}
            <item.icon size={20} className={cn("transition-transform group-hover:scale-110", activeView === item.id ? "text-primary" : "text-zinc-400 group-hover:text-zinc-600")} />
            <span className="text-sm font-bold hidden md:block tracking-tight">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto p-4 border-t border-zinc-200 bg-white/50">
        <div className="space-y-6">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-3 hidden md:block">Team Progress</p>
          <div className="space-y-4 px-3">
            {[
              { name: 'Buddy', color: 'bg-emerald-500', val: 80 },
              { name: 'Mia', color: 'bg-orange-500', val: 95 },
              { name: 'Charlie', color: 'bg-blue-500', val: 45 },
            ].map(p => (
              <div key={p.name} className="space-y-2 hidden md:block">
                <div className="flex justify-between text-[10px] font-bold text-zinc-500 uppercase tracking-tighter">
                  <span>{p.name}</span>
                  <span>{p.val}%</span>
                </div>
                <div className="h-1.5 w-full bg-zinc-200 rounded-full overflow-hidden shadow-inner">
                  <div className={cn("h-full rounded-full transition-all duration-1000 shadow-sm", p.color)} style={{ width: `${p.val}%` }} />
                </div>
              </div>
            ))}
            {/* Mobile dots */}
            <div className="flex flex-col gap-3 md:hidden items-center">
               <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm" />
               <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-sm" />
               <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
