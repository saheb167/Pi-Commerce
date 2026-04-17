import React from 'react';
import { LayoutDashboard, PlayCircle, Users, Mic2, Settings, Zap, Database } from 'lucide-react';
import { View } from '../types';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns', icon: PlayCircle },
    { id: 'segments', label: 'Segments', icon: Users },
    { id: 'agents', label: 'Voice AI', icon: Mic2 },
    { id: 'tool-library', label: 'Tool Library', icon: Database },
  ];

  return (
    <div className="w-[240px] bg-sidebar-bg h-screen flex flex-col fixed left-0 top-0 border-r border-white/5 shadow-2xl">
      <div className="p-6 pb-8 flex items-center gap-3">
        <div className="w-7 h-7 bg-brand-blue rounded flex items-center justify-center">
          <Zap className="w-4 h-4 text-white fill-white" />
        </div>
        <span className="font-bold text-lg tracking-tight text-white">Action Engine</span>
      </div>

      <nav className="flex-1 px-3 space-y-0.5">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id as View)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded text-[14px] transition-all group relative ${
              currentView === item.id
                ? 'text-white bg-white/5'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {currentView === item.id && (
              <div className="absolute right-0 top-1/4 bottom-1/4 w-[3px] bg-brand-blue rounded-l-full shadow-[0_0_10px_#2563EB]" />
            )}
            <item.icon className={`w-4 h-4 mr-0.5 ${currentView === item.id ? 'text-brand-blue' : 'text-gray-500 group-hover:text-gray-400'}`} />
            <span className="font-medium tracking-wide">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5 bg-black/10">
        <button
          onClick={() => onViewChange('settings')}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded text-[14px] transition-all group ${
            currentView === 'settings'
              ? 'text-white bg-white/5'
              : 'text-gray-400 hover:text-gray-200'
          }`}
        >
          <Settings className={`w-4 h-4 mr-0.5 ${currentView === 'settings' ? 'text-brand-blue' : 'text-gray-500 group-hover:text-gray-400'}`} />
          <span className="font-medium tracking-wide">Settings</span>
        </button>
        
        <div className="mt-4 px-4 py-3 bg-white/[0.03] rounded-lg flex items-center gap-3 border border-white/[0.02]">
          <div className="w-8 h-8 rounded bg-gray-700 flex-shrink-0 flex items-center justify-center text-[10px] font-bold text-gray-400">SS</div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-semibold text-white truncate">Saurabh Singh</p>
            <p className="text-[10px] text-gray-500 truncate leading-none mt-1 uppercase tracking-wider font-bold">Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
