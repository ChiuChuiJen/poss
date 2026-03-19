import React from 'react';
import { CareerState } from '../types';
import { careers } from '../data/gameData';
import { Briefcase } from 'lucide-react';

export const CareerPanel: React.FC<{ career: CareerState | null }> = ({ career }) => {
  if (!career) {
    return (
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
          <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
          職業
        </h2>
        <div className="text-slate-500 text-sm flex items-center gap-2">
          <Briefcase size={16} />
          目前無業
        </div>
      </div>
    );
  }

  const careerDef = careers.find(c => c.id === career.careerId);
  if (!careerDef) return null;
  const currentLevel = careerDef.levels[career.levelIndex];

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <h2 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
        <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
        職業
      </h2>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <span className="font-medium text-slate-700">{careerDef.name}</span>
          <span className="text-sm bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md font-medium">{currentLevel.title}</span>
        </div>
        <div className="text-sm text-slate-500 flex justify-between">
          <span>薪水 (每月): +{currentLevel.salary} 財富</span>
          <span>經驗: {career.experience} / 12</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1">
          <div className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${Math.min(100, (career.experience / 12) * 100)}%` }}></div>
        </div>
      </div>
    </div>
  );
};
