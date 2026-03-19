import React from 'react';

interface AttributeBarProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  colorClass: string;
  statusText?: string;
}

export const AttributeBar: React.FC<AttributeBarProps> = ({ label, value, icon, colorClass, statusText }) => {
  return (
    <div className="flex flex-col gap-1.5 mb-5">
      <div className="flex justify-between items-end text-sm font-medium text-slate-700">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-bold">{label}</span>
          {statusText && (
            <span className="text-xs px-2 py-0.5 bg-slate-100 text-slate-500 rounded-md ml-1">
              {statusText}
            </span>
          )}
        </div>
        <span className="text-base font-bold">{Math.round(value)}</span>
      </div>
      <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden border border-slate-200/50">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${colorClass}`}
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        ></div>
      </div>
    </div>
  );
};
