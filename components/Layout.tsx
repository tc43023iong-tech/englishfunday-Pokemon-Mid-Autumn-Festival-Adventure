
import React from 'react';
import { View } from '../types';

interface LayoutProps {
  currentView: View;
  onViewChange: (view: View) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onViewChange, children }) => {
  const navItems = [
    { id: View.CHAT, label: 'Chat', icon: '💬' },
    { id: View.MEMORY, label: 'Memory', icon: '🎴' },
    { id: View.SENTENCES, label: 'Sentences', icon: '📝' },
    { id: View.RIDDLES, label: 'Riddles', icon: '🏮' },
    { id: View.SEARCH, label: 'Search', icon: '🔍' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#fffaf0]">
      {/* Top Header */}
      <header className="p-4 flex items-center justify-between bg-white/80 backdrop-blur-md border-b-4 border-amber-200 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="bg-amber-400 p-1.5 rounded-full shadow-lg">
            <img 
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png" 
              alt="Pikachu" 
              className="w-10 h-10 animate-bounce"
            />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black text-amber-700 leading-none">
              English Fun Day: Moon Adventure
            </h1>
            <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest mt-0.5">Pokemon Mid-Autumn</p>
          </div>
        </div>
        <div className="hidden md:flex gap-2">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`px-4 py-2 rounded-2xl transition-all duration-300 flex items-center gap-2 border-b-4 ${
                currentView === item.id 
                  ? 'bg-coral-500 bg-[#ff7f50] text-white border-[#d2691e] scale-105 shadow-md' 
                  : 'bg-white text-amber-700 border-amber-100 hover:bg-amber-50'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-black text-sm">{item.label}</span>
            </button>
          ))}
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 container mx-auto p-4 md:p-10">
        <div className="max-w-6xl mx-auto kawaii-card p-6 md:p-12 shadow-[0_25px_60px_-15px_rgba(251,191,36,0.15)] bg-white border-2 border-amber-50">
          {children}
        </div>
      </main>

      {/* Bottom Nav for Mobile */}
      <footer className="md:hidden grid grid-cols-5 bg-white border-t-4 border-amber-200 sticky bottom-0 z-50">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={`flex flex-col items-center py-4 transition-colors ${
              currentView === item.id ? 'bg-amber-400 text-white' : 'text-amber-200'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
          </button>
        ))}
      </footer>
    </div>
  );
};

export default Layout;