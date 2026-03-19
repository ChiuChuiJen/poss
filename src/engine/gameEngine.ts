import { GameState, LogEntry } from '../types';
import { events } from '../data/events';
import { formatAge } from '../utils/time';
import { careers, achievements, getRandomName } from '../data/gameData';

const backgrounds = [
  { id: 'wealthy', name: '富裕家庭', weight: 10, attrs: { health: [70, 100], happiness: [60, 100], intelligence: [60, 90], appearance: [50, 90], wealth: [80, 100] } },
  { id: 'middle_class', name: '中產階級', weight: 50, attrs: { health: [60, 90], happiness: [50, 90], intelligence: [50, 80], appearance: [40, 80], wealth: [40, 70] } },
  { id: 'poor', name: '貧困家庭', weight: 20, attrs: { health: [40, 80], happiness: [30, 80], intelligence: [40, 80], appearance: [30, 80], wealth: [0, 30] } },
  { id: 'scholarly', name: '書香世家', weight: 10, attrs: { health: [50, 80], happiness: [50, 90], intelligence: [80, 100], appearance: [40, 80], wealth: [50, 80] } },
  { id: 'artistic', name: '演藝世家', weight: 10, attrs: { health: [50, 80], happiness: [50, 90], intelligence: [40, 80], appearance: [80, 100], wealth: [40, 80] } },
];

const birthplaces = ['台北', '新北', '桃園', '台中', '台南', '高雄', '新竹', '花蓮', '台東', '宜蘭'];

const randomRange = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const processTick = (prevState: GameState): GameState => {
  if (prevState.attributes.health <= 0) {
    return { ...prevState, isRunning: false };
  }

  const isUnder6 = prevState.totalDays < 365 * 6;
  const daysToAdd = isUnder6 ? 30 : 7;
  const newTotalDays = prevState.totalDays + daysToAdd;
  
  let newAttributes = { ...prevState.attributes };
  const newLogs = [...prevState.logs];
  const newTriggeredEvents = [...prevState.triggeredEvents];
  let newRelationships = [...prevState.relationships];
  let newCareer = prevState.career ? { ...prevState.career } : null;
  const newUnlockedAchievements = [...prevState.unlockedAchievements];
  
  // Natural decay/growth
  if (Math.random() < 0.1) newAttributes.health = Math.max(0, newAttributes.health - 1);
  if (newTotalDays > 365 * 30 && Math.random() < 0.05) newAttributes.health = Math.max(0, newAttributes.health - 1); // Aging
  if (Math.random() < 0.05) newAttributes.happiness = Math.max(0, newAttributes.happiness - 1);
  if (newTotalDays > 365 * 18 && Math.random() < 0.1 && !newCareer) newAttributes.wealth = Math.min(100, newAttributes.wealth + 1); // Passive income

  // Relationship dynamics
  newRelationships = newRelationships.map(rel => {
    let levelChange = 0;
    if (Math.random() < 0.05) levelChange = Math.random() > 0.5 ? 1 : -1;
    return { ...rel, level: Math.max(0, Math.min(100, rel.level + levelChange)) };
  });

  // Career Income & Progression (roughly monthly check)
  if (newCareer && newTotalDays % 30 < daysToAdd) {
    const careerDef = careers.find(c => c.id === newCareer!.careerId);
    if (careerDef) {
      const currentLevel = careerDef.levels[newCareer.levelIndex];
      newAttributes.wealth = Math.min(100, newAttributes.wealth + currentLevel.salary);
      newCareer.experience += 1;
      
      if (newCareer.experience >= 12 && newCareer.levelIndex < careerDef.levels.length - 1) {
        const nextLevel = careerDef.levels[newCareer.levelIndex + 1];
        if (newAttributes.intelligence >= nextLevel.requiredIntelligence) {
          newCareer.levelIndex += 1;
          newCareer.experience = 0;
          newLogs.unshift({
            id: `promo-${newTotalDays}-${Math.random()}`,
            ageInDays: newTotalDays,
            ageDisplay: formatAge(newTotalDays),
            message: `工作表現優異，你升職為 ${nextLevel.title}！`,
            type: 'good'
          });
        }
      }
    }
  }

  // Cap attributes
  for (const key in newAttributes) {
    newAttributes[key as keyof typeof newAttributes] = Math.max(0, Math.min(100, newAttributes[key as keyof typeof newAttributes]));
  }

  const tempState = {
    ...prevState,
    totalDays: newTotalDays,
    attributes: newAttributes,
    triggeredEvents: newTriggeredEvents,
    relationships: newRelationships,
    career: newCareer,
    unlockedAchievements: newUnlockedAchievements
  };

  // Event selection
  const validEvents = events.filter(e => {
    if (e.isUnique && prevState.triggeredEvents.includes(e.id)) return false;
    return e.condition(tempState);
  });
  
  // Trigger events based on probability
  let eventTriggered = false;
  for (const event of validEvents) {
    if (Math.random() < event.probability) {
      if (event.effect) {
        const effectResult = event.effect(tempState);
        if (effectResult.attributes) {
          newAttributes = { ...newAttributes, ...effectResult.attributes };
          for (const key in newAttributes) {
            newAttributes[key as keyof typeof newAttributes] = Math.max(0, Math.min(100, newAttributes[key as keyof typeof newAttributes]));
          }
        }
        if (effectResult.relationships) {
          newRelationships = effectResult.relationships;
        }
        if (effectResult.career !== undefined) {
          newCareer = effectResult.career;
        }
        
        // Update tempState for subsequent events in the same tick
        tempState.attributes = newAttributes;
        tempState.relationships = newRelationships;
        tempState.career = newCareer;
      }
      
      const description = typeof event.description === 'function' ? event.description(tempState) : event.description;
      
      newLogs.unshift({
        id: `${event.id}-${newTotalDays}-${Math.random()}`,
        ageInDays: newTotalDays,
        ageDisplay: formatAge(newTotalDays),
        message: description,
        type: event.type
      });
      
      if (event.isUnique) {
        newTriggeredEvents.push(event.id);
      }
      
      eventTriggered = true;
      // Only one major event per tick to avoid spam
      if (event.type === 'important' || event.type === 'bad') break;
    }
  }

  // Check Achievements
  achievements.forEach(ach => {
    if (!newUnlockedAchievements.includes(ach.id) && ach.condition(tempState)) {
      newUnlockedAchievements.push(ach.id);
      newLogs.unshift({
        id: `ach-${ach.id}-${newTotalDays}`,
        ageInDays: newTotalDays,
        ageDisplay: formatAge(newTotalDays),
        message: `🏆 解鎖成就：${ach.title} - ${ach.description}`,
        type: 'important'
      });
    }
  });

  // If no event triggered, maybe add a generic log occasionally
  if (!eventTriggered && Math.random() < 0.02) {
    newLogs.unshift({
      id: `generic-${newTotalDays}-${Math.random()}`,
      ageInDays: newTotalDays,
      ageDisplay: formatAge(newTotalDays),
      message: '平靜地度過了一段時光。',
      type: 'info'
    });
  }

  // Keep log size manageable
  if (newLogs.length > 200) {
    newLogs.length = 200;
  }

  return {
    ...prevState,
    totalDays: newTotalDays,
    attributes: newAttributes,
    logs: newLogs,
    triggeredEvents: newTriggeredEvents,
    relationships: newRelationships,
    career: newCareer,
    unlockedAchievements: newUnlockedAchievements,
    isRunning: newAttributes.health <= 0 ? false : prevState.isRunning
  };
};

export const getInitialState = (): GameState => {
  const rand = Math.random() * 100;
  let currentWeight = 0;
  let selectedBg = backgrounds[1];
  for (const bg of backgrounds) {
    currentWeight += bg.weight;
    if (rand <= currentWeight) {
      selectedBg = bg;
      break;
    }
  }

  const profile = {
    name: getRandomName(),
    gender: Math.random() > 0.5 ? '男' : '女' as '男' | '女',
    background: selectedBg.name,
    birthplace: birthplaces[Math.floor(Math.random() * birthplaces.length)]
  };

  return {
    totalDays: 0,
    profile,
    attributes: {
      health: randomRange(selectedBg.attrs.health[0], selectedBg.attrs.health[1]),
      happiness: randomRange(selectedBg.attrs.happiness[0], selectedBg.attrs.happiness[1]),
      intelligence: randomRange(selectedBg.attrs.intelligence[0], selectedBg.attrs.intelligence[1]),
      appearance: randomRange(selectedBg.attrs.appearance[0], selectedBg.attrs.appearance[1]),
      wealth: randomRange(selectedBg.attrs.wealth[0], selectedBg.attrs.wealth[1]),
    },
    logs: [],
    isRunning: false,
    speedMultiplier: 1,
    isAuto: true,
    triggeredEvents: [],
    relationships: [],
    career: null,
    unlockedAchievements: []
  };
};
