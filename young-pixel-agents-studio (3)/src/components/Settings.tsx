import React from 'react';
import { Settings, Shield, Bell, Globe, User, Database, Code, Zap, Trash2, Save, Palette, Type as FontIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { useToast } from './Toast';
import { useTheme } from '../context/ThemeContext';

export default function SettingsView() {
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [isSaving, setIsSaving] = React.useState(false);
  const [encryptionEnabled, setEncryptionEnabled] = React.useState(true);
  const [persistenceEnabled, setPersistenceEnabled] = React.useState(true);

  const colors: { id: any, name: string, hex: string }[] = [
    { id: 'indigo', name: 'Indigo', hex: '#4f46e5' },
    { id: 'emerald', name: 'Emerald', hex: '#10b981' },
    { id: 'rose', name: 'Rose', hex: '#f43f5e' },
    { id: 'amber', name: 'Amber', hex: '#f59e0b' },
    { id: 'blue', name: 'Blue', hex: '#3b82f6' },
    { id: 'violet', name: 'Violet', hex: '#8b5cf6' },
  ];

  const fonts: { id: any, name: string, desc: string }[] = [
    { id: 'sans', name: 'Modern Sans', desc: 'Clean and highly legible' },
    { id: 'mono', name: 'Technical Mono', desc: 'Precise and developer-focused' },
    { id: 'serif', name: 'Elegant Serif', desc: 'Sophisticated and editorial' },
  ];

  const handleSave = () => {
    setIsSaving(true);
    toast('Saving studio settings...', 'info');
    setTimeout(() => {
      setIsSaving(false);
      toast('Settings saved successfully!', 'success');
    }, 1000);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset the studio? This will clear all local data.')) {
      toast('Studio reset initiated...', 'info');
      setTimeout(() => {
        toast('Studio has been reset to defaults.', 'success');
      }, 1000);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-zinc-50">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900 tracking-tight">Studio Settings</h2>
          <p className="text-zinc-500 font-medium">Configure your environment and agent preferences</p>
        </div>

        <div className="space-y-6">
          <section className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <User size={20} className="text-primary" />
              <h3 className="text-lg font-bold text-zinc-900">Profile Settings</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Studio Name</label>
                <input type="text" defaultValue="Young Pixel Agents Studio" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 ring-primary/20 transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Admin Email</label>
                <input type="email" defaultValue="admin@pixelagents.ai" className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-100 rounded-xl text-sm focus:ring-2 ring-primary/20 transition-all" />
              </div>
            </div>
          </section>

          <section className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 mb-2">
              <Palette size={20} className="text-primary" />
              <h3 className="text-lg font-bold text-zinc-900">Theme Customization</h3>
            </div>
            
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Primary Color</label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setTheme({ primaryColor: c.id })}
                      className={cn(
                        "flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all group",
                        theme.primaryColor === c.id 
                          ? "border-primary bg-primary-muted" 
                          : "border-zinc-100 bg-zinc-50 hover:border-zinc-200"
                      )}
                    >
                      <div className="w-8 h-8 rounded-full shadow-sm group-hover:scale-110 transition-transform" style={{ backgroundColor: c.hex }} />
                      <span className={cn(
                        "text-[9px] font-bold uppercase tracking-tighter",
                        theme.primaryColor === c.id ? "text-primary" : "text-zinc-500"
                      )}>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Typography</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {fonts.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setTheme({ fontFamily: f.id })}
                      className={cn(
                        "flex flex-col items-start gap-1 p-4 rounded-2xl border-2 transition-all text-left",
                        theme.fontFamily === f.id 
                          ? "border-primary bg-primary-muted" 
                          : "border-zinc-100 bg-zinc-50 hover:border-zinc-200"
                      )}
                    >
                      <span className={cn(
                        "text-sm font-bold",
                        theme.fontFamily === f.id ? "text-primary" : "text-zinc-900"
                      )}>{f.name}</span>
                      <span className="text-[10px] text-zinc-500 font-medium leading-tight">{f.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Shield size={20} className="text-emerald-600" />
              <h3 className="text-lg font-bold text-zinc-900">Security & Privacy</h3>
            </div>
            <div className="space-y-4">
              <div 
                onClick={() => { setEncryptionEnabled(!encryptionEnabled); toast(`Encryption ${!encryptionEnabled ? 'Enabled' : 'Disabled'}`, 'info'); }}
                className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 cursor-pointer select-none hover:border-emerald-100 transition-all"
              >
                <div>
                  <p className="text-sm font-bold text-zinc-900">End-to-End Encryption</p>
                  <p className="text-xs text-zinc-500">Encrypt all agent communications and generated code</p>
                </div>
                <div className={cn(
                  "w-12 h-6 rounded-full relative transition-all",
                  encryptionEnabled ? "bg-emerald-500" : "bg-zinc-300"
                )}>
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                    encryptionEnabled ? "right-1" : "left-1"
                  )} />
                </div>
              </div>
              <div 
                onClick={() => { setPersistenceEnabled(!persistenceEnabled); toast(`Persistence ${!persistenceEnabled ? 'Enabled' : 'Disabled'}`, 'info'); }}
                className="flex items-center justify-between p-4 bg-zinc-50 rounded-2xl border border-zinc-100 cursor-pointer select-none hover:border-emerald-100 transition-all"
              >
                <div>
                  <p className="text-sm font-bold text-zinc-900">Local Data Persistence</p>
                  <p className="text-xs text-zinc-500">Store project data in browser local storage</p>
                </div>
                <div className={cn(
                  "w-12 h-6 rounded-full relative transition-all",
                  persistenceEnabled ? "bg-emerald-500" : "bg-zinc-300"
                )}>
                  <div className={cn(
                    "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
                    persistenceEnabled ? "right-1" : "left-1"
                  )} />
                </div>
              </div>
            </div>
          </section>

          <section className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap size={20} className="text-amber-600" />
              <h3 className="text-lg font-bold text-zinc-900">Agent Performance</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest ml-1">Max Concurrent Agents</label>
                <input type="range" min="1" max="10" defaultValue="3" className="w-full accent-primary" />
                <div className="flex justify-between text-[10px] font-bold text-zinc-400">
                  <span>1 Agent</span>
                  <span>10 Agents</span>
                </div>
              </div>
            </div>
          </section>

          <div className="flex gap-4">
            <button 
              onClick={handleSave}
              disabled={isSaving}
              className={cn(
                "flex-1 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200 flex items-center justify-center gap-2",
                isSaving && "opacity-50 cursor-not-allowed"
              )}
            >
              <Save size={18} />
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
            <button 
              onClick={handleReset}
              className="px-6 py-4 bg-red-50 text-red-600 rounded-2xl font-bold text-sm uppercase tracking-wider hover:bg-red-100 transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={18} />
              Reset Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
