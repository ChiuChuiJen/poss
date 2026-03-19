import React, { useMemo } from 'react';
import { LogEntry } from '../types';
import { Calendar, ChevronRight } from 'lucide-react';

interface EventLogProps {
  logs: LogEntry[];
}

export const EventLog: React.FC<EventLogProps> = ({ logs }) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'good':
        return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'bad':
        return 'bg-rose-50 text-rose-800 border-rose-200';
      case 'important':
        return 'bg-indigo-50 text-indigo-800 border-indigo-200 font-semibold';
      default:
        return 'bg-slate-50 text-slate-800 border-slate-200';
    }
  };

  const groupedLogs = useMemo(() => {
    const groups: { [year: number]: LogEntry[] } = {};
    logs.forEach(log => {
      // Use ageInDays if available, fallback to parsing ageDisplay (for backward compatibility if needed)
      const year = log.ageInDays !== undefined ? Math.floor(log.ageInDays / 365) : 0;
      if (!groups[year]) {
        groups[year] = [];
      }
      groups[year].push(log);
    });
    
    // Sort years descending
    return Object.entries(groups)
      .map(([year, entries]) => ({ year: parseInt(year), entries }))
      .sort((a, b) => b.year - a.year);
  }, [logs]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/50 h-[600px] relative">
      {logs.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-3">
          <Calendar size={48} className="opacity-20" />
          <p>人生尚未開始...</p>
        </div>
      ) : (
        <div className="relative border-l-2 border-indigo-100 ml-3 md:ml-4 space-y-8 pb-8">
          {groupedLogs.map(({ year, entries }) => (
            <div key={year} className="relative">
              {/* Year Marker */}
              <div className="absolute -left-[21px] md:-left-[25px] top-0 bg-white border-2 border-indigo-200 text-indigo-600 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-bold text-sm md:text-base shadow-sm z-10">
                {year}歲
              </div>
              
              <div className="pl-8 md:pl-12 space-y-3 pt-1">
                {entries.map((log) => (
                  <div
                    key={log.id}
                    className={`p-3 md:p-4 rounded-xl border flex flex-col gap-1.5 animate-in fade-in slide-in-from-right-4 duration-300 shadow-sm ${getTypeColor(
                      log.type
                    )}`}
                  >
                    <div className="flex items-center gap-1.5 text-xs opacity-70 font-medium uppercase tracking-wider">
                      <ChevronRight size={14} />
                      {log.ageDisplay}
                    </div>
                    <span className="text-sm md:text-base leading-relaxed">{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
