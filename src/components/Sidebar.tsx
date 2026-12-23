import React from 'react';
import { 
  Home, 
  Layers, 
  Wrench, 
  History as HistoryIcon, 
  Code, 
  Settings as SettingsIcon, 
  Download, 
  Zap,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activeDownloadsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, activeDownloadsCount }) => {
  const menuItems = [
    { id: 'home', label: 'Accueil', icon: Home },
    { id: 'batch', label: 'Téléchargement Lot', icon: Layers, badge: 'Nouveau' },
    { id: 'studio', label: 'Mini-Studio', icon: Wrench },
    { id: 'history', label: 'Historique', icon: HistoryIcon },
    { id: 'api', label: 'API & Extensions', icon: Code },
    { id: 'settings', label: 'Paramètres', icon: SettingsIcon },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-white/5 flex flex-col justify-between hidden md:flex shrink-0 select-none">
      <div>
        {/* Logo Header */}
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center neon-glow-blue">
            <Download className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-tight gradient-text">ASSANE GRABBER</h1>
            <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" /> Pro v3.4 Engine
            </p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-4 space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-white border border-blue-500/30 neon-glow-blue'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 font-semibold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info / Active Downloads widget */}
      <div className="p-4 m-4 rounded-2xl glass-input border border-white/10 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 flex items-center gap-1.5 font-medium">
            <Zap className="w-3.5 h-3.5 text-yellow-400" /> Téléchargements
          </span>
          <span className="bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full font-bold">
            {activeDownloadsCount} actif{activeDownloadsCount > 1 ? 's' : ''}
          </span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full w-3/4 animate-pulse"></div>
        </div>
        <div className="flex items-center justify-between pt-1 text-[11px] text-slate-400">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" /> Sécurisé SSL
          </span>
          <span>By Assane</span>
        </div>
      </div>
    </aside>
  );
};
