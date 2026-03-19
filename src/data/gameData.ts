import { CareerDef, AchievementDef, GameState } from '../types';

export const careers: CareerDef[] = [
  {
    id: 'software_engineer',
    name: '軟體工程師',
    levels: [
      { title: '實習生', salary: 2, requiredIntelligence: 60 },
      { title: '初級工程師', salary: 5, requiredIntelligence: 65 },
      { title: '資深工程師', salary: 10, requiredIntelligence: 75 },
      { title: '技術總監', salary: 20, requiredIntelligence: 85 },
    ]
  },
  {
    id: 'doctor',
    name: '醫生',
    levels: [
      { title: '醫學生', salary: 1, requiredIntelligence: 70 },
      { title: '住院醫師', salary: 8, requiredIntelligence: 80 },
      { title: '主治醫師', salary: 15, requiredIntelligence: 85 },
      { title: '院長', salary: 30, requiredIntelligence: 90 },
    ]
  },
  {
    id: 'artist',
    name: '藝術家',
    levels: [
      { title: '街頭藝人', salary: 1, requiredIntelligence: 40 },
      { title: '自由接案者', salary: 3, requiredIntelligence: 50 },
      { title: '知名藝術家', salary: 8, requiredIntelligence: 60 },
      { title: '藝術大師', salary: 25, requiredIntelligence: 70 },
    ]
  }
];

export const achievements: AchievementDef[] = [
  { id: 'centenarian', title: '長命百歲', description: '活到 100 歲', icon: '🎂', condition: (s) => s.totalDays >= 365 * 100 },
  { id: 'wealthy', title: '財富自由', description: '財富達到 100', icon: '💰', condition: (s) => s.attributes.wealth >= 100 },
  { id: 'genius', title: '絕頂聰明', description: '智力達到 100', icon: '🧠', condition: (s) => s.attributes.intelligence >= 100 },
  { id: 'popular', title: '萬人迷', description: '結交 5 個以上的朋友', icon: '🤝', condition: (s) => s.relationships.filter(r => r.type === 'friend').length >= 5 },
  { id: 'ceo', title: '走上巔峰', description: '達到職業最高階', icon: '👑', condition: (s) => s.career !== null && s.career.levelIndex >= careers.find(c => c.id === s.career!.careerId)!.levels.length - 1 },
];

const firstNames = ['小明', '小華', '阿呆', '阿瓜', '美美', '麗麗', '建國', '志明', '春嬌', '雅婷', '冠宇', '宗翰', '佳穎', '怡君', '柏翰', '家豪'];
const lastNames = ['陳', '林', '黃', '張', '李', '王', '吳', '劉', '蔡', '楊', '許', '鄭', '謝', '郭', '洪'];

export const getRandomName = () => `${lastNames[Math.floor(Math.random() * lastNames.length)]}${firstNames[Math.floor(Math.random() * firstNames.length)]}`;
