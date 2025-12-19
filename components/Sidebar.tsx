
import React from 'react';
import { View } from '../types';
import { Icons } from '../constants';

interface SidebarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: Icons.Dashboard },
    { id: 'flights', label: 'Flight Board', Icon: Icons.Flight },
    { id: 'officers', label: 'Officer Portal', Icon: Icons.Officers },
    { id: 'emergency', label: 'Emergency Hub', Icon: Icons.Emergency },
    { id: 'ai-analysis', label: 'AI Operations', Icon: Icons.AI },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen text-white flex flex-col fixed left-0 top-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <Icons.Flight />
        </div>
        <h1 className="text-xl font-bold tracking-tight">SkyCommand</h1>
      </div>
      
      <nav className="flex-1 px-4 mt-4 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as View)}
            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 group ${
              currentView === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.Icon />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
          <img src="https://picsum.photos/seed/admin/40" className="w-8 h-8 rounded-full border border-slate-700" alt="Admin" />
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-white">Cmdr. Stark</span>
            <span className="text-[10px] text-slate-500">Super Admin</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
