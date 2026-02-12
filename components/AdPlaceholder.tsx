
import React from 'react';

interface AdProps {
  type: 'banner' | 'rectangle' | 'sidebar';
}

const AdPlaceholder: React.FC<AdProps> = ({ type }) => {
  const styles = {
    banner: 'w-full h-32',
    rectangle: 'w-full h-64',
    sidebar: 'w-full h-96'
  };

  return (
    <div className={`${styles[type]} bg-slate-900/50 border border-dashed border-white/20 rounded-xl flex flex-col items-center justify-center text-slate-600 text-xs font-bold uppercase tracking-widest relative group overflow-hidden`}>
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <svg className="w-8 h-8 mb-2 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      PUBLICIDADE
      <span className="mt-1 text-[8px] opacity-40">Google AdSense / Direct Partner</span>
    </div>
  );
};

export default AdPlaceholder;
