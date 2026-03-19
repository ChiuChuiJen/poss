import React, { useState, useEffect, useCallback } from 'react';
import { Heart, Smile, Brain, Sparkles, Coins, Activity, Clock, User, Save, Download, BookOpen, Users, Trophy } from 'lucide-react';
import { GameState } from './types';
import { getInitialState, processTick } from './engine/gameEngine';
import { formatAge, getDetailedAge } from './utils/time';
import { AttributeBar } from './components/AttributeBar';
import { EventLog } from './components/EventLog';
import { Controls } from './components/Controls';
import { CareerPanel } from './components/CareerPanel';
import { RelationshipsPanel } from './components/RelationshipsPanel';
import { AchievementsPanel } from './components/AchievementsPanel';

const TICK_INTERVAL_MS = 10000;
const SAVE_KEY = 'life_simulator_save';

export default function App() {
  const [state, setState] = useState<GameState>(getInitialState());
  const [activeTab, setActiveTab] = useState<'log' | 'relationships' | 'achievements'>('log');

  // Auto-load on mount
  useEffect(() => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load save", e);
      }
    }
  }, []);

  // Auto-save every 5 seconds if game has started
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.totalDays > 0) {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [state]);

  const handleManualSave = () => {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    alert('遊戲已成功存檔！');
  };

  const handleManualLoad = () => {
    const saved = localStorage.getItem(SAVE_KEY);
    if (saved) {
      try {
        setState(JSON.parse(saved));
        alert('讀檔成功！');
      } catch (e) {
        alert('讀檔失敗，檔案可能已損毀。');
      }
    } else {
      alert('沒有找到存檔紀錄。');
    }
  };

  const tick = useCallback(() => {
    setState((prevState) => processTick(prevState));
  }, []);

  useEffect(() => {
    if (!state.isRunning || !state.isAuto) return;

    const interval = setInterval(() => {
      tick();
    }, TICK_INTERVAL_MS / state.speedMultiplier);

    return () => clearInterval(interval);
  }, [state.isRunning, state.speedMultiplier, state.isAuto, tick]);

  const handleTogglePlay = () => {
    if (state.attributes.health <= 0) return;
    setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  };

  const handleSetSpeed = (speed: number) => {
    setState((prev) => ({ ...prev, speedMultiplier: speed }));
  };

  const handleToggleAuto = () => {
    setState((prev) => ({ ...prev, isAuto: !prev.isAuto }));
  };

  const handleReset = () => {
    setState(getInitialState());
  };

  const getAttributeStatus = (type: string, value: number) => {
    if (type === 'health') {
      if (value >= 90) return '極佳';
      if (value >= 70) return '良好';
      if (value >= 50) return '普通';
      if (value >= 30) return '虛弱';
      return '垂危';
    }
    if (type === 'happiness') {
      if (value >= 90) return '狂喜';
      if (value >= 70) return '開心';
      if (value >= 50) return '平靜';
      if (value >= 30) return '抑鬱';
      return '崩潰';
    }
    if (type === 'intelligence') {
      if (value >= 90) return '天才';
      if (value >= 70) return '聰明';
      if (value >= 50) return '凡人';
      if (value >= 30) return '遲鈍';
      return '愚笨';
    }
    if (type === 'appearance') {
      if (value >= 90) return '迷人';
      if (value >= 70) return '清秀';
      if (value >= 50) return '普通';
      if (value >= 30) return '抱歉';
      return '醜陋';
    }
    if (type === 'wealth') {
      if (value >= 90) return '富豪';
      if (value >= 70) return '富裕';
      if (value >= 50) return '小康';
      if (value >= 30) return '貧窮';
      return '破產';
    }
    return '';
  };

  const getLifeStage = (totalDays: number) => {
    const years = Math.floor(totalDays / 365);
    if (years < 6) return '學齡前兒童';
    if (years <= 12) return '小學生';
    if (years <= 15) return '國中生';
    if (years <= 18) return '高中生';
    if (years <= 22) return '大學生';
    if (years <= 60) return '社會人士';
    return '退休人士';
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        
        <header className="flex flex-col md:flex-row flex-wrap items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
              <Activity size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800">模擬人生</h1>
              <p className="text-sm text-slate-500 font-medium">Life Simulator</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 order-3 md:order-none w-full md:w-auto justify-center">
            <button onClick={handleManualSave} className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
              <Save size={16} />
              <span>存檔</span>
            </button>
            <button onClick={handleManualLoad} className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition-colors">
              <Download size={16} />
              <span>讀檔</span>
            </button>
          </div>
          
          <div className="flex flex-col items-center md:items-end bg-indigo-50/80 px-6 py-3 rounded-2xl border border-indigo-100 shadow-sm order-2 md:order-none">
            <div className="flex items-center gap-1.5 text-sm text-indigo-600 font-bold uppercase tracking-wider mb-1">
              <Clock size={16} />
              <span>當前年齡</span>
            </div>
            <div className="flex items-baseline gap-2">
              <div className="text-3xl font-black text-indigo-700 tracking-tight">
                {formatAge(state.totalDays)}
              </div>
              <div className="text-sm font-medium text-indigo-500/80">
                {getDetailedAge(state.totalDays)}
              </div>
            </div>
          </div>
        </header>

        <Controls
          isRunning={state.isRunning}
          speedMultiplier={state.speedMultiplier}
          isAuto={state.isAuto}
          isDead={state.attributes.health <= 0}
          onTogglePlay={handleTogglePlay}
          onSetSpeed={handleSetSpeed}
          onToggleAuto={handleToggleAuto}
          onReset={handleReset}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold mb-4 text-slate-800 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                基本資訊
              </h2>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl font-bold">
                  {state.profile.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-800">{state.profile.name}</div>
                  <div className="text-sm text-slate-500">{state.profile.gender} · {state.profile.birthplace}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm font-medium rounded-lg">
                  出身：{state.profile.background}
                </div>
                <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-sm font-medium rounded-lg">
                  階段：{getLifeStage(state.totalDays)}
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h2 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                屬性面板
              </h2>
              
              <AttributeBar
                label="健康"
                value={state.attributes.health}
                icon={<Heart size={16} className="text-rose-500" />}
                colorClass="bg-rose-500"
                statusText={getAttributeStatus('health', state.attributes.health)}
              />
              <AttributeBar
                label="快樂"
                value={state.attributes.happiness}
                icon={<Smile size={16} className="text-amber-500" />}
                colorClass="bg-amber-500"
                statusText={getAttributeStatus('happiness', state.attributes.happiness)}
              />
              <AttributeBar
                label="智力"
                value={state.attributes.intelligence}
                icon={<Brain size={16} className="text-blue-500" />}
                colorClass="bg-blue-500"
                statusText={getAttributeStatus('intelligence', state.attributes.intelligence)}
              />
              <AttributeBar
                label="外貌"
                value={state.attributes.appearance}
                icon={<Sparkles size={16} className="text-fuchsia-500" />}
                colorClass="bg-fuchsia-500"
                statusText={getAttributeStatus('appearance', state.attributes.appearance)}
              />
              <AttributeBar
                label="財富"
                value={state.attributes.wealth}
                icon={<Coins size={16} className="text-emerald-500" />}
                colorClass="bg-emerald-500"
                statusText={getAttributeStatus('wealth', state.attributes.wealth)}
              />
            </div>

            <CareerPanel career={state.career} />

            {state.attributes.health <= 0 && (
              <div className="bg-slate-800 text-white p-6 rounded-2xl shadow-lg border border-slate-700 animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-xl font-bold mb-2 text-rose-400">人生結束</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  你的人生旅程已經畫下句點。享年 {formatAge(state.totalDays)}。
                  回顧你的一生，有歡笑也有淚水。點擊重置按鈕，開啟新的人生吧！
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-2 flex flex-col bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex flex-col sm:flex-row w-full border-b border-slate-200 bg-slate-50/50">
              <div className="flex flex-1">
                <button 
                  onClick={() => setActiveTab('log')} 
                  className={`flex-1 py-3 px-2 sm:px-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'log' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
                >
                  <BookOpen size={16} />
                  <span>人生經歷</span>
                </button>
                <button 
                  onClick={() => setActiveTab('relationships')} 
                  className={`flex-1 py-3 px-2 sm:px-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'relationships' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
                >
                  <Users size={16} />
                  <span>人際關係</span>
                </button>
                <button 
                  onClick={() => setActiveTab('achievements')} 
                  className={`flex-1 py-3 px-2 sm:px-4 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'achievements' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100'}`}
                >
                  <Trophy size={16} />
                  <span>成就</span>
                </button>
              </div>
              {!state.isAuto && state.isRunning && (
                <div className="p-2 flex items-center justify-center border-t sm:border-t-0 sm:border-l border-slate-200">
                  <button 
                    onClick={tick}
                    className="w-full sm:w-auto px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-sm whitespace-nowrap"
                  >
                    手動推進
                  </button>
                </div>
              )}
            </div>
            
            {activeTab === 'log' && <EventLog logs={state.logs} />}
            {activeTab === 'relationships' && <RelationshipsPanel relationships={state.relationships} />}
            {activeTab === 'achievements' && <AchievementsPanel unlocked={state.unlockedAchievements} />}
          </div>
        </div>
      </div>
    </div>
  );
}
