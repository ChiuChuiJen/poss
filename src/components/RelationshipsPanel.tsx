import React from 'react';
import { Relationship } from '../types';
import { Heart, Users, Swords } from 'lucide-react';

export const RelationshipsPanel: React.FC<{ relationships: Relationship[] }> = ({ relationships }) => {
  if (relationships.length === 0) {
    return <div className="p-8 text-center text-slate-400">目前沒有任何人際關係...</div>;
  }

  const getIcon = (type: string) => {
    if (type === 'romantic') return <Heart size={16} className="text-rose-500" />;
    if (type === 'rival') return <Swords size={16} className="text-amber-500" />;
    return <Users size={16} className="text-blue-500" />;
  };

  const getTypeLabel = (type: string) => {
    if (type === 'romantic') return '伴侶';
    if (type === 'rival') return '宿敵';
    return '朋友';
  };

  return (
    <div className="p-4 flex flex-col gap-3 h-[600px] overflow-y-auto bg-white">
      {relationships.map(rel => (
        <div key={rel.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white rounded-lg shadow-sm">
              {getIcon(rel.type)}
            </div>
            <div>
              <div className="font-medium text-slate-800">{rel.name}</div>
              <div className="text-xs text-slate-500">{getTypeLabel(rel.type)}</div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-medium text-slate-600">好感度 {rel.level}</span>
            <div className="w-20 bg-slate-200 rounded-full h-1.5">
              <div className={`h-1.5 rounded-full transition-all duration-500 ${rel.type === 'rival' ? 'bg-amber-500' : 'bg-rose-400'}`} style={{ width: `${rel.level}%` }}></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
