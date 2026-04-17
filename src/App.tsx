import React, { useState } from 'react';
import { View } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './views/Dashboard';
import PlaybookBuilder from './views/PlaybookBuilder';
import AgentPanel from './views/AgentPanel';
import SegmentsPage from './views/SegmentsPage';
import ToolLibrary from './views/ToolLibrary';
import { Search, Bell, HelpCircle } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'playbooks':
        return <PlaybookBuilder />;
      case 'agents':
        return <AgentPanel />;
      case 'segments':
        return <SegmentsPage />;
      case 'tool-library':
        return <ToolLibrary />;
      default:
        return <div className="flex items-center justify-center h-full text-slate-400 font-medium">Coming Soon</div>;
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary flex">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="flex-1 ml-[240px] min-h-screen flex flex-col">
        {/* Header */}
        <header className="h-[64px] bg-bg-secondary border-b border-border-subtle sticky top-0 z-10 flex items-center justify-between px-8 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="text-[14px] text-text-muted font-medium flex items-center gap-2">
              <span className="hover:text-text-main cursor-pointer transition-colors">Action Engine</span>
              <span className="text-gray-300">/</span>
              <span className="text-text-main font-semibold capitalize">{currentView === 'playbooks' ? 'Playbook Builder' : currentView}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-10 pr-4 py-1.5 bg-bg-primary border border-border-subtle rounded-md text-[13px] focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue outline-none transition-all" 
              />
            </div>

            <div className="flex items-center gap-2">
              <button className="p-2 text-text-muted hover:text-text-main transition-colors relative">
                <Bell className="w-5 h-5" />
                <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </button>
              <button className="p-2 text-text-muted hover:text-text-main transition-colors">
                <HelpCircle className="w-5 h-5" />
              </button>
            </div>
            
            <div className="w-px h-6 bg-border-subtle" />
            
            <div className="flex items-center gap-3 bg-bg-primary border border-border-subtle px-3 py-1.5 rounded-lg cursor-pointer hover:bg-white transition-all group">
              <div className="w-6 h-6 rounded bg-brand-blue/10 flex items-center justify-center text-brand-blue font-bold text-[10px]">
                AE
              </div>
              <span className="text-[13px] font-semibold text-text-main group-hover:text-brand-blue transition-colors">Organization</span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-8">
           {renderView()}
        </div>
      </main>
    </div>
  );
}
