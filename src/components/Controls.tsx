import React from 'react';
import { Play, Pause, FastForward, RotateCcw } from 'lucide-react';

interface ControlsProps {
  isRunning: boolean;
  speedMultiplier: number;
  isAuto: boolean;
  isDead: boolean;
  onTogglePlay: () => void;
  onSetSpeed: (speed: number) => void;
  onToggleAuto: () => void;
  onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  isRunning,
  speedMultiplier,
  isAuto,
  isDead,
  onTogglePlay,
  onSetSpeed,
  onToggleAuto,
  onReset,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center gap-2">
        <button
          onClick={onTogglePlay}
          disabled={isDead}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isDead
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : isRunning
              ? 'bg-amber-100 text-amber-700 hover:bg-amber-200'
              : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
        >
          {isRunning ? <Pause size={18} /> : <Play size={18} />}
          {isRunning ? '暫停' : '開始'}
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
        >
          <RotateCcw size={18} />
          重置
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-50 p-1 rounded-lg border border-gray-200">
          {[1, 2, 5, 10].map((speed) => (
            <button
              key={speed}
              onClick={() => onSetSpeed(speed)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                speedMultiplier === speed
                  ? 'bg-white shadow-sm text-indigo-600 border border-gray-200'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>

        {/* <button
          onClick={onToggleAuto}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
            isAuto
              ? 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          <FastForward size={18} />
          {isAuto ? '自動進程: 開' : '自動進程: 關'}
        </button> */}
      </div>
    </div>
  );
};
