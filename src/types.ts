export interface Attributes {
  health: number;
  happiness: number;
  intelligence: number;
  appearance: number;
  wealth: number;
}

export interface LogEntry {
  id: string;
  ageInDays: number;
  ageDisplay: string;
  message: string;
  type: 'info' | 'good' | 'bad' | 'important';
}

export interface Relationship {
  id: string;
  name: string;
  type: 'friend' | 'romantic' | 'rival';
  level: number; // 0-100
}

export interface CareerState {
  careerId: string;
  levelIndex: number;
  experience: number;
}

export interface CharacterProfile {
  name: string;
  gender: '男' | '女';
  background: string;
  birthplace: string;
}

export interface GameState {
  totalDays: number;
  profile: CharacterProfile;
  attributes: Attributes;
  logs: LogEntry[];
  isRunning: boolean;
  speedMultiplier: number;
  isAuto: boolean;
  triggeredEvents: string[];
  relationships: Relationship[];
  career: CareerState | null;
  unlockedAchievements: string[];
}

export interface EventEffectResult {
  attributes?: Partial<Attributes>;
  relationships?: Relationship[];
  career?: CareerState | null;
}

export interface GameEvent {
  id: string;
  description: string | ((state: GameState) => string);
  condition: (state: GameState) => boolean;
  effect?: (state: GameState) => EventEffectResult;
  probability: number;
  type: 'info' | 'good' | 'bad' | 'important';
  isUnique?: boolean;
}

export interface CareerDef {
  id: string;
  name: string;
  levels: { title: string; salary: number; requiredIntelligence: number }[];
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  condition: (state: GameState) => boolean;
}
