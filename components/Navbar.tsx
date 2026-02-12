
import React from 'react';

interface NavbarProps {
  onMenuToggle: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-30 glass border-b border-white/5 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={onMenuToggle}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors group"
            >
              <div className="space-y-1.5">
                <div className="w-6 h-0.5 bg-white group-hover:bg-[#00d2ff] transition-colors"></div>
                <div className="w-4 h-0.5 bg-white group-hover:bg-[#00d2ff] transition-colors"></div>
                <div className="w-6 h-0.5 bg-white group-hover:bg-[#00d2ff] transition-colors"></div>
              </div>
            </button>
            <h1 className="text-2xl font-black tracking-tighter cursor-pointer hover:opacity-80 transition-opacity">
              VECIS<span className="neon-blue">LAU</span>
            </h1>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#" className="text-white hover:neon-blue transition-colors">DIRETO</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">GIRABOLA</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">NBA</a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors">MERCADO</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block px-4 py-2 text-xs font-bold border border-[#00d2ff]/30 text-[#00d2ff] rounded uppercase tracking-wider hover:bg-[#00d2ff]/10 transition-all">
              Premium
            </button>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
