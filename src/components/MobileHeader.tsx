import React from 'react';
import { Menu, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface MobileHeaderProps {
  onOpenSidebar: () => void;
  accentColor: string;
}

export const MobileHeader: React.FC<MobileHeaderProps> = ({ onOpenSidebar, accentColor }) => {
  return (
    <header className="lg:hidden sticky top-0 z-40 bg-[#040b14]/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenSidebar}
          className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-base font-bold text-white font-['Raleway'] leading-none">
            {PERSONAL_INFO.name}
          </h1>
          <p className="text-[11px] text-slate-400 mt-0.5">Full Stack & UI/UX</p>
        </div>
      </div>

      <div 
        className="px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1.5 shadow-md"
        style={{ backgroundColor: accentColor }}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>Hire Me</span>
      </div>
    </header>
  );
};
