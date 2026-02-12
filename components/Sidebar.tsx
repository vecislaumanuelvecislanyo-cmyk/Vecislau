
import React from 'react';
import { CATEGORIES } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar Panel */}
      <aside className={`fixed top-0 left-0 h-full w-80 glass z-50 sidebar-transition transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} shadow-2xl overflow-y-auto`}>
        <div className="p-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-2xl font-bold tracking-tighter text-white">
              VECIS<span className="neon-blue">LAU</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="space-y-6">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">Categorias</div>
            {CATEGORIES.map((category) => (
              <a 
                key={category} 
                href={`#${category.toLowerCase().replace(' ', '-')}`}
                className="block text-lg font-medium text-slate-300 hover:text-white hover:neon-blue transition-all"
                onClick={onClose}
              >
                {category}
              </a>
            ))}
          </nav>

          <div className="mt-16 border-t border-white/10 pt-8 space-y-4">
            <div className="text-xs font-semibold uppercase tracking-widest text-slate-500">Privacidade & Termos</div>
            <a href="#" className="block text-sm text-slate-400 hover:text-white">Sobre Nós</a>
            <a href="#" className="block text-sm text-slate-400 hover:text-white">Publicidade</a>
            <a href="#" className="block text-sm text-slate-400 hover:text-white">Contacto</a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
