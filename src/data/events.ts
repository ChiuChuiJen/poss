import { GameEvent, Relationship } from '../types';
import { getRandomName, careers } from './gameData';

export const events: GameEvent[] = [
  // --- Baby Stage (0-6 years) ---
  {
    id: 'birth',
    description: (state) => `你出生在${state.profile.birthplace}的一個${state.profile.background}。你是個${state.profile.gender}孩，父母為你取名為「${state.profile.name}」。`,
    condition: (state) => state.totalDays === 0,
    probability: 1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'first_word',
    description: '你說出了人生的第一個字！父母非常高興。',
    condition: (state) => state.totalDays > 300 && state.totalDays < 700,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 5, happiness: state.attributes.happiness + 5 } }),
    probability: 0.05,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'first_step',
    description: '你搖搖晃晃地邁出了人生的第一步！',
    condition: (state) => state.totalDays > 365 && state.totalDays < 700,
    effect: (state) => ({ attributes: { health: state.attributes.health + 5 } }),
    probability: 0.05,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'sick_baby',
    description: '你發燒了，整晚都在哭鬧，父母很擔心。',
    condition: (state) => state.totalDays > 30 && state.totalDays < 365 * 6,
    effect: (state) => ({ attributes: { health: state.attributes.health - 5, happiness: state.attributes.happiness - 5 } }),
    probability: 0.02,
    type: 'bad',
  },
  {
    id: 'baby_cute',
    description: '路人誇你長得很可愛，父母聽了很得意。',
    condition: (state) => state.totalDays > 365 && state.totalDays < 365 * 6,
    effect: (state) => ({ attributes: { appearance: state.attributes.appearance + 5, happiness: state.attributes.happiness + 2 } }),
    probability: 0.03,
    type: 'good',
  },
  {
    id: 'baby_fall',
    description: '學走路時摔了一跤，膝蓋破皮了大哭一場。',
    condition: (state) => state.totalDays > 365 && state.totalDays < 365 * 5,
    effect: (state) => ({ attributes: { health: state.attributes.health - 2, happiness: state.attributes.happiness - 5 } }),
    probability: 0.02,
    type: 'bad',
  },
  {
    id: 'kindergarten',
    description: '你開始上幼兒園了，認識了許多新朋友。',
    condition: (state) => state.totalDays >= 365 * 3 && state.totalDays < 365 * 4,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 2, happiness: state.attributes.happiness + 5 } }),
    probability: 0.1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'childhood_friend',
    description: (state) => {
      const name = getRandomName();
      return `你在公園玩耍時認識了 ${name}，你們成為了朋友。`;
    },
    condition: (state) => state.totalDays >= 365 * 4 && state.totalDays < 365 * 12,
    effect: (state) => {
      const newFriend: Relationship = { id: `rel_${Date.now()}`, name: getRandomName(), type: 'friend', level: 50 };
      return { relationships: [...state.relationships, newFriend], attributes: { happiness: state.attributes.happiness + 5 } };
    },
    probability: 0.05,
    type: 'good',
  },

  // --- Childhood Stage (6-12 years) ---
  {
    id: 'start_school',
    description: '你背上書包，正式成為一名小學生！',
    condition: (state) => state.totalDays >= 365 * 6 && state.totalDays < 365 * 7,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 10 } }),
    probability: 0.2,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'good_grades',
    description: '你在學校考試中取得了滿分，得到了老師的表揚！',
    condition: (state) => state.totalDays >= 365 * 6 && state.totalDays < 365 * 18 && state.attributes.intelligence > 60,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 5, intelligence: state.attributes.intelligence + 2 } }),
    probability: 0.01,
    type: 'good',
  },
  {
    id: 'school_rival',
    description: '班上來了一個新同學，處處跟你作對，你們成了宿敵。',
    condition: (state) => state.totalDays >= 365 * 8 && state.totalDays < 365 * 18,
    effect: (state) => {
      const rival: Relationship = { id: `rel_${Date.now()}`, name: getRandomName(), type: 'rival', level: 20 };
      return { relationships: [...state.relationships, rival], attributes: { happiness: state.attributes.happiness - 5 } };
    },
    probability: 0.02,
    type: 'bad',
    isUnique: true,
  },
  {
    id: 'child_bike',
    description: '學會了騎腳踏車！感受到風的自由，非常開心。',
    condition: (state) => state.totalDays >= 365 * 6 && state.totalDays < 365 * 10,
    effect: (state) => ({ attributes: { health: state.attributes.health + 5, happiness: state.attributes.happiness + 10 } }),
    probability: 0.02,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'child_tooth_fairy',
    description: '掉了一顆牙齒，牙齒仙子在枕頭下放了零用錢。',
    condition: (state) => state.totalDays >= 365 * 6 && state.totalDays < 365 * 9,
    effect: (state) => ({ attributes: { appearance: state.attributes.appearance - 2, wealth: state.attributes.wealth + 5 } }),
    probability: 0.02,
    type: 'good',
  },
  {
    id: 'child_pet',
    description: '家裡養了一隻小寵物，你每天都跟牠玩得很開心。',
    condition: (state) => state.totalDays >= 365 * 7 && state.totalDays < 365 * 12,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 15 } }),
    probability: 0.01,
    type: 'good',
    isUnique: true,
  },

  // --- Teenage Stage (13-18 years) ---
  {
    id: 'puberty',
    description: '你進入了青春期，身體和心理都發生了很大的變化。',
    condition: (state) => state.totalDays >= 365 * 13 && state.totalDays < 365 * 14,
    effect: (state) => ({ attributes: { appearance: state.attributes.appearance + Math.floor(Math.random() * 20) - 10 } }),
    probability: 0.1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'first_crush',
    description: '你有了喜歡的人，每天上學都充滿期待。',
    condition: (state) => state.totalDays >= 365 * 13 && state.totalDays < 365 * 18,
    effect: (state) => {
      const crush: Relationship = { id: `rel_${Date.now()}`, name: getRandomName(), type: 'romantic', level: 60 };
      return { relationships: [...state.relationships, crush], attributes: { happiness: state.attributes.happiness + 10 } };
    },
    probability: 0.02,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'high_school_exam',
    description: '你參加了重要的高中升學考試。',
    condition: (state) => state.totalDays >= 365 * 15 && state.totalDays < 365 * 16,
    effect: (state) => {
      const success = state.attributes.intelligence > 70;
      return {
        attributes: {
          happiness: state.attributes.happiness + (success ? 15 : -15),
          intelligence: state.attributes.intelligence + 5
        }
      };
    },
    probability: 0.1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'teen_acne',
    description: '臉上長了青春痘，讓你感到有些自卑。',
    condition: (state) => state.totalDays >= 365 * 13 && state.totalDays < 365 * 17,
    effect: (state) => ({ attributes: { appearance: state.attributes.appearance - 10, happiness: state.attributes.happiness - 5 } }),
    probability: 0.02,
    type: 'bad',
  },
  {
    id: 'teen_part_time',
    description: '開始了第一份打工，體會到賺錢的辛苦與成就感。',
    condition: (state) => state.totalDays >= 365 * 16 && state.totalDays < 365 * 18,
    effect: (state) => ({ attributes: { wealth: state.attributes.wealth + 10, happiness: state.attributes.happiness - 2, intelligence: state.attributes.intelligence + 2 } }),
    probability: 0.02,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'teen_club',
    description: '加入了學校社團，在社團活動中學到了很多新技能。',
    condition: (state) => state.totalDays >= 365 * 13 && state.totalDays < 365 * 18,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 5, happiness: state.attributes.happiness + 8 } }),
    probability: 0.02,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'teen_heartbreak',
    description: '告白被拒絕了，經歷了青春期的心碎。',
    condition: (state) => state.totalDays >= 365 * 14 && state.totalDays < 365 * 18 && state.relationships.some(r => r.type === 'romantic'),
    effect: (state) => {
      const romantics = state.relationships.filter(r => r.type === 'romantic');
      if (romantics.length === 0) return { attributes: { happiness: state.attributes.happiness - 15 } };
      const targetId = romantics[0].id;
      const newRels = state.relationships.filter(r => r.id !== targetId);
      return { relationships: newRels, attributes: { happiness: state.attributes.happiness - 20 } };
    },
    probability: 0.01,
    type: 'bad',
    isUnique: true,
  },

  // --- Adult Stage (18+ years) ---
  {
    id: 'college',
    description: '你考上了大學，開始了獨立的生活！',
    condition: (state) => state.totalDays >= 365 * 18 && state.totalDays < 365 * 19 && state.attributes.intelligence > 60,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 15, happiness: state.attributes.happiness + 10 } }),
    probability: 0.1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'find_job',
    description: (state) => {
      const availableCareers = careers.filter(c => c.levels[0].requiredIntelligence <= state.attributes.intelligence);
      if (availableCareers.length === 0) return '你找了一份普通的打工。';
      const chosen = availableCareers[Math.floor(Math.random() * availableCareers.length)];
      return `你順利通過面試，成為了一名 ${chosen.name}！`;
    },
    condition: (state) => state.totalDays >= 365 * 22 && state.career === null,
    effect: (state) => {
      const availableCareers = careers.filter(c => c.levels[0].requiredIntelligence <= state.attributes.intelligence);
      if (availableCareers.length === 0) return { attributes: { wealth: state.attributes.wealth + 5 } };
      const chosen = availableCareers[Math.floor(Math.random() * availableCareers.length)];
      return {
        career: { careerId: chosen.id, levelIndex: 0, experience: 0 },
        attributes: { happiness: state.attributes.happiness + 10 }
      };
    },
    probability: 0.05,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'fired',
    description: '公司裁員，你不幸失去了工作。',
    condition: (state) => state.totalDays >= 365 * 24 && state.career !== null,
    effect: (state) => ({ career: null, attributes: { wealth: state.attributes.wealth - 10, happiness: state.attributes.happiness - 20 } }),
    probability: 0.002,
    type: 'bad',
  },
  {
    id: 'marriage',
    description: '你遇到了對的人，步入了婚姻的殿堂。',
    condition: (state) => state.totalDays >= 365 * 25 && state.attributes.appearance > 50 && state.attributes.happiness > 50 && state.relationships.some(r => r.type === 'romantic' && r.level > 80),
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 20, wealth: state.attributes.wealth - 10 } }),
    probability: 0.01,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'have_child',
    description: '你迎來了新生命，成為了父母！',
    condition: (state) => state.totalDays >= 365 * 26 && state.triggeredEvents.includes('marriage'),
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 15, wealth: state.attributes.wealth - 15, health: state.attributes.health - 5 } }),
    probability: 0.005,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'adult_travel',
    description: '去了一趟夢寐以求的國家旅行，大開眼界，身心放鬆。',
    condition: (state) => state.totalDays >= 365 * 20 && state.totalDays < 365 * 60 && state.attributes.wealth > 30,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 20, wealth: state.attributes.wealth - 20, intelligence: state.attributes.intelligence + 5 } }),
    probability: 0.005,
    type: 'good',
  },
  {
    id: 'adult_burnout',
    description: '工作壓力太大，經常加班，感到身心俱疲。',
    condition: (state) => state.totalDays >= 365 * 25 && state.totalDays < 365 * 55 && state.career !== null,
    effect: (state) => ({ attributes: { health: state.attributes.health - 10, happiness: state.attributes.happiness - 15 } }),
    probability: 0.01,
    type: 'bad',
  },
  {
    id: 'adult_lottery',
    description: '隨手買的彩券居然中獎了！發了一筆意外之財。',
    condition: (state) => state.totalDays >= 365 * 18,
    effect: (state) => ({ attributes: { wealth: state.attributes.wealth + 40, happiness: state.attributes.happiness + 20 } }),
    probability: 0.001,
    type: 'good',
  },
  {
    id: 'adult_invest_loss',
    description: '聽信朋友的建議投資失利，損失了一大筆錢。',
    condition: (state) => state.totalDays >= 365 * 25 && state.attributes.wealth > 40,
    effect: (state) => ({ attributes: { wealth: state.attributes.wealth - 30, happiness: state.attributes.happiness - 15 } }),
    probability: 0.005,
    type: 'bad',
  },
  {
    id: 'adult_adopt_pet',
    description: '領養了一隻流浪貓，生活變得更加溫馨了。',
    condition: (state) => state.totalDays >= 365 * 22 && state.totalDays < 365 * 60,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 15, wealth: state.attributes.wealth - 5 } }),
    probability: 0.005,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'midlife_crisis',
    description: '你經歷了中年危機，對人生感到迷茫。',
    condition: (state) => state.totalDays >= 365 * 40 && state.totalDays < 365 * 50,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness - 15 } }),
    probability: 0.01,
    type: 'bad',
    isUnique: true,
  },

  // --- Senior Stage (60+ years) ---
  {
    id: 'health_issue',
    description: '隨著年齡增長，你的身體出現了一些小毛病。',
    condition: (state) => state.totalDays >= 365 * 50,
    effect: (state) => ({ attributes: { health: state.attributes.health - 10 } }),
    probability: 0.01,
    type: 'bad',
  },
  {
    id: 'retirement',
    description: '你正式退休了，開始享受晚年生活。',
    condition: (state) => state.totalDays >= 365 * 65 && state.totalDays < 365 * 66 && state.career !== null,
    effect: (state) => ({ career: null, attributes: { happiness: state.attributes.happiness + 10, health: state.attributes.health + 5 } }),
    probability: 0.1,
    type: 'important',
    isUnique: true,
  },
  {
    id: 'senior_grandchild',
    description: '孫子孫女來探望你，家裡充滿了歡笑聲，讓你感到非常幸福。',
    condition: (state) => state.totalDays >= 365 * 60 && state.triggeredEvents.includes('have_child'),
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 20 } }),
    probability: 0.02,
    type: 'good',
  },
  {
    id: 'senior_hobby',
    description: '退休後開始學習園藝，在院子裡種出了美麗的花朵。',
    condition: (state) => state.totalDays >= 365 * 65,
    effect: (state) => ({ attributes: { happiness: state.attributes.happiness + 10, intelligence: state.attributes.intelligence + 2, health: state.attributes.health + 2 } }),
    probability: 0.01,
    type: 'good',
    isUnique: true,
  },
  {
    id: 'senior_forget',
    description: '最近常常忘記東西放在哪裡，感嘆歲月不饒人。',
    condition: (state) => state.totalDays >= 365 * 70,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence - 5, happiness: state.attributes.happiness - 5 } }),
    probability: 0.02,
    type: 'bad',
  },
  {
    id: 'senior_backache',
    description: '天氣一變冷，關節就開始痠痛，行動變得遲緩。',
    condition: (state) => state.totalDays >= 365 * 60,
    effect: (state) => ({ attributes: { health: state.attributes.health - 8, happiness: state.attributes.happiness - 5 } }),
    probability: 0.02,
    type: 'bad',
  },
  {
    id: 'peaceful_passing',
    description: '你平靜地走完了這一生。',
    condition: (state) => state.totalDays >= 365 * 80 && state.attributes.health <= 0,
    effect: (state) => ({ attributes: { health: 0 } }),
    probability: 1,
    type: 'important',
    isUnique: true,
  },

  // --- General / Relational Events (Any age after certain point) ---
  {
    id: 'find_money',
    description: '在路上撿到 1000 元！今天運氣真好。',
    condition: (state) => state.totalDays >= 365 * 10,
    effect: (state) => ({ attributes: { wealth: state.attributes.wealth + 5, happiness: state.attributes.happiness + 5 } }),
    probability: 0.005,
    type: 'good',
  },
  {
    id: 'food_poisoning',
    description: '吃到不新鮮的食物，得了嚴重的腸胃炎，上吐下瀉。',
    condition: (state) => state.totalDays >= 365 * 5,
    effect: (state) => ({ attributes: { health: state.attributes.health - 15, happiness: state.attributes.happiness - 10 } }),
    probability: 0.005,
    type: 'bad',
  },
  {
    id: 'read_good_book',
    description: '讀了一本好書，感覺心靈受到了洗滌，獲益良多。',
    condition: (state) => state.totalDays >= 365 * 12,
    effect: (state) => ({ attributes: { intelligence: state.attributes.intelligence + 3, happiness: state.attributes.happiness + 5 } }),
    probability: 0.01,
    type: 'good',
  },
  {
    id: 'bad_haircut',
    description: '去理髮店剪了一個超難看的髮型，好幾天都不想出門見人。',
    condition: (state) => state.totalDays >= 365 * 10,
    effect: (state) => ({ attributes: { appearance: state.attributes.appearance - 10, happiness: state.attributes.happiness - 10 } }),
    probability: 0.005,
    type: 'bad',
  },
  {
    id: 'workout_result',
    description: '堅持運動了一段時間，感覺身體變結實了，精神也更好了。',
    condition: (state) => state.totalDays >= 365 * 15,
    effect: (state) => ({ attributes: { health: state.attributes.health + 10, appearance: state.attributes.appearance + 5, happiness: state.attributes.happiness + 5 } }),
    probability: 0.01,
    type: 'good',
  },
  {
    id: 'friend_fight',
    description: (state) => {
      const friends = state.relationships.filter(r => r.type === 'friend');
      return `因為一件小事，你和朋友 ${friends[0]?.name || ''} 大吵了一架，雙方都在冷戰。`;
    },
    condition: (state) => state.totalDays >= 365 * 6 && state.relationships.some(r => r.type === 'friend'),
    effect: (state) => {
      const friends = state.relationships.filter(r => r.type === 'friend');
      if (friends.length === 0) return {};
      const targetId = friends[0].id;
      const newRels = state.relationships.map(r => r.id === targetId ? { ...r, level: Math.max(0, r.level - 15) } : r);
      return { relationships: newRels, attributes: { happiness: state.attributes.happiness - 10 } };
    },
    probability: 0.01,
    type: 'bad',
  },
  {
    id: 'romantic_date',
    description: (state) => {
      const romantics = state.relationships.filter(r => r.type === 'romantic');
      return `你和伴侶 ${romantics[0]?.name || ''} 去了一次浪漫的約會，感情升溫了。`;
    },
    condition: (state) => state.totalDays >= 365 * 16 && state.relationships.some(r => r.type === 'romantic'),
    effect: (state) => {
      const romantics = state.relationships.filter(r => r.type === 'romantic');
      if (romantics.length === 0) return {};
      const targetId = romantics[0].id;
      const newRels = state.relationships.map(r => r.id === targetId ? { ...r, level: Math.min(100, r.level + 10) } : r);
      return { relationships: newRels, attributes: { happiness: state.attributes.happiness + 15 } };
    },
    probability: 0.02,
    type: 'good',
  },
  {
    id: 'rival_prank',
    description: (state) => {
      const rivals = state.relationships.filter(r => r.type === 'rival');
      return `你的宿敵 ${rivals[0]?.name || ''} 對你惡作劇，讓你當眾出糗！`;
    },
    condition: (state) => state.totalDays >= 365 * 8 && state.relationships.some(r => r.type === 'rival'),
    effect: (state) => {
      const rivals = state.relationships.filter(r => r.type === 'rival');
      if (rivals.length === 0) return {};
      const targetId = rivals[0].id;
      const newRels = state.relationships.map(r => r.id === targetId ? { ...r, level: Math.max(0, r.level - 5) } : r);
      return { relationships: newRels, attributes: { happiness: state.attributes.happiness - 10, appearance: state.attributes.appearance - 2 } };
    },
    probability: 0.01,
    type: 'bad',
  }
];
