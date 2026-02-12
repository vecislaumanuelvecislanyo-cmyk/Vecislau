
import React from 'react';
// Fix: Import INTERNATIONAL_STANDINGS since GIRABOLA_TABLE is not exported from constants.tsx
import { INTERNATIONAL_STANDINGS } from '../constants';

const GirabolaWidget: React.FC = () => {
  // Fix: Retrieve the Girabola specific data from the standings record
  const girabolaTable = INTERNATIONAL_STANDINGS['Girabola'] || [];

  return (
    <div className="glass rounded-2xl overflow-hidden neon-border">
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
        <h3 className="font-bold text-lg uppercase tracking-wider flex items-center gap-2">
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
          Tabela Girabola
        </h3>
        <button className="text-xs text-[#00d2ff] hover:underline font-medium">Ver Tudo</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-slate-500 uppercase text-[10px] tracking-widest bg-white/5">
            <tr>
              <th className="px-6 py-4">#</th>
              <th className="px-6 py-4">Clube</th>
              <th className="px-6 py-4 text-center">J</th>
              <th className="px-6 py-4 text-center">PTS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {/* Fix: Map over the local girabolaTable variable instead of the non-existent GIRABOLA_TABLE */}
            {girabolaTable.map((team) => (
              <tr key={team.name} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-bold text-slate-400">{team.position}</td>
                <td className="px-6 py-4 font-medium">{team.name}</td>
                <td className="px-6 py-4 text-center text-slate-400">{team.played}</td>
                <td className="px-6 py-4 text-center font-bold text-[#00d2ff]">{team.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GirabolaWidget;
