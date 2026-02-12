
import React, { useState } from 'react';
import { INTERNATIONAL_STANDINGS } from '../constants';

const InternationalStats: React.FC = () => {
  const leagues = Object.keys(INTERNATIONAL_STANDINGS);
  const [activeLeague, setActiveLeague] = useState(leagues[0]);

  return (
    <div className="glass rounded-3xl overflow-hidden neon-border">
      <div className="p-6 bg-white/5 border-b border-white/10">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-black text-xs uppercase tracking-[0.2em] text-white flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#00d2ff] rounded-full"></span>
            Classificações UEFA
          </h3>
          <span className="text-[10px] font-bold text-slate-500 uppercase">Época 23/24</span>
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {leagues.map((league) => (
            <button
              key={league}
              onClick={() => setActiveLeague(league)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all whitespace-nowrap ${
                activeLeague === league 
                ? 'bg-[#00d2ff] text-black' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {league}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-slate-500 uppercase text-[9px] font-black tracking-widest border-b border-white/5 bg-black/20">
              <th className="px-6 py-4">Pos</th>
              <th className="px-6 py-4">Equipa</th>
              <th className="px-6 py-4 text-center">J</th>
              <th className="px-6 py-4 text-center">Pts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {INTERNATIONAL_STANDINGS[activeLeague].map((team) => (
              <tr key={team.name} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-black text-slate-500 group-hover:text-white">{team.position}</td>
                <td className="px-6 py-4 font-bold text-slate-200">{team.name}</td>
                <td className="px-6 py-4 text-center text-slate-500 font-medium">{team.played}</td>
                <td className="px-6 py-4 text-center font-black text-[#00d2ff]">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-white/5 text-center">
        <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-[#00d2ff] transition-colors">
          Ver Estatísticas Completas
        </button>
      </div>
    </div>
  );
};

export default InternationalStats;
