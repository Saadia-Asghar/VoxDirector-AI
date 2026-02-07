
import React from 'react';
import { Mic, Layout as LayoutIcon, User, Settings, ShieldCheck, PlayCircle, Zap } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onViewChange: (view: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  const navItems = [
    { id: 'STUDIO', label: 'Studio', icon: LayoutIcon },
    { id: 'PLUGIN', label: 'Live Plugin', icon: Zap },
    { id: 'RECORDING', label: 'Capture', icon: Mic },
    { id: 'PROFILE', label: 'Voice ID', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-slate-200">
      {/* Sidebar */}
      <aside className="w-64 glass border-r border-white/5 flex flex-col z-20">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <PlayCircle className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight gradient-text">VoxStream</h1>
          </div>
          
          <nav className="space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeView === item.id 
                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]' 
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </div>
        
        <div className="mt-auto p-6 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5 text-xs text-slate-500">
            <div className="flex items-center gap-2 mb-2 text-indigo-400 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Safety Verified</span>
            </div>
            Consent-based voice cloning active. Audio watermarking enabled.
          </div>
          <button className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-300">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none" />
        <div className="p-8 max-w-6xl mx-auto relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
