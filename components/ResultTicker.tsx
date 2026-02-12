
import React from 'react';
import { MOCK_RESULTS } from '../constants';

const ResultTicker: React.FC = () => {
  return (
    <div className="w-full bg-slate-900 border-b border-white/5 py-3 overflow-hidden whitespace-nowrap relative group">
      <div className="flex animate-scroll gap-8 items-center px-4">
        {/* Render twice for seamless loop */}
        {[...MOCK_RESULTS, ...MOCK_RESULTS].map((match, idx) => (
          <div key={`${match.id}-${idx}`} className="flex items-center gap-4 px-6 py-2 border-r border-white/10 last:border-0 hover:bg-white/5 transition-colors rounded cursor-pointer">
            <div className="flex flex-col text-[10px] font-bold text-slate-500">
              <span>{match.league}</span>
              <span className={match.status === 'LIVE' ? 'text-red-500' : ''}>{match.status}</span>
            </div>
            <div className="flex items-center gap-3 font-semibold text-sm">
              <span className="truncate max-w-[80px]">{match.homeTeam}</span>
              <div className="flex items-center bg-black/40 px-2 py-1 rounded">
                <span>{match.homeScore}</span>
                <span className="mx-1 text-slate-600">-</span>
                <span>{match.awayScore}</span>
              </div>
              <span className="truncate max-w-[80px]">{match.awayTeam}</span>
            </div>
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          width: fit-content;
          animation: scroll 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default ResultTicker;
