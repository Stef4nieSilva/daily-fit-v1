import React from 'react';
import { Dumbbell, BarChart3, Calendar, Droplet, User } from 'lucide-react';

const Navbar = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'treinos', label: 'Treinos', icon: Dumbbell },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'calendario', label: 'Calendário', icon: Calendar },
    { id: 'habitos', label: 'Hábitos', icon: Droplet },
    { id: 'perfil', label: 'Perfil', icon: User }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-dark-surface border-t border-dark-border z-50">
      <div className="flex justify-around items-center h-16 max-w-screen-xl mx-auto px-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors min-w-[60px] ${
                isActive 
                  ? 'text-primary' 
                  : 'text-gray-400 hover:text-gray-300'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;
