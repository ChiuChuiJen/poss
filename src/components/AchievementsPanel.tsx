import React from 'react';
import { achievements } from '../data/gameData';

export const AchievementsPanel: React.FC<{ unlocked: string[] }> = ({ unlocked }) => {
  return (
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 h-[600px] overflow-y-auto bg-white">
      {achievements.map(ach => {
        const isUnlocked = unlocked.includes(ach.id);
        return (
          <div key={ach.id} className={`p-4 rounded-xl border flex items-start gap-3 transition-all duration-300 ${isUnlocked ? 'bg-amber-50 border-amber-200 shadow-sm' : 'bg-slate-50 border-slate-100 opacity-60 grayscale'}`}>
            <div className="text-2xl">{ach.icon}</div>
            <div>
              <div className={`font-bold ${isUnlocked ? 'text-amber-900' : 'text-slate-600'}`}>{ach.title}</div>
              <div className={`text-xs mt-1 ${isUnlocked ? 'text-amber-700' : 'text-slate-500'}`}>{ach.description}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
