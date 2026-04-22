import { useState, useCallback } from 'react';
import { 
  GameState, 
  Character, 
  Stats, 
  GameEvent, 
  EventChoice, 
  HistoryEntry,
  getLifeStage 
} from '../types/game';
import { getRandomEvent } from '../data/events';

// 初始属性值
const createInitialStats = (): Stats => ({
  health: 80,
  happiness: 70,
  stress: 20,
  socialConnection: 50,
  selfAwareness: 30,
  independence: 20,
  career: 0,
  finance: 50,
});

// 创建初始角色
const createInitialCharacter = (name: string, gender: 'male' | 'female' | 'other'): Character => ({
  id: Date.now().toString(),
  name,
  gender,
  birthDate: new Date(),
  currentAge: 0,
  asdTraits: {
    sensorySensitivity: Math.floor(Math.random() * 40) + 40, // 40-80
    socialCommunication: Math.floor(Math.random() * 40) + 30, // 30-70
    repetitiveBehavior: Math.floor(Math.random() * 40) + 30, // 30-70
    specialInterestIntensity: Math.floor(Math.random() * 40) + 40, // 40-80
    emotionalRegulation: Math.floor(Math.random() * 40) + 30, // 30-70
    cognitiveFlexibility: Math.floor(Math.random() * 40) + 30, // 30-70
  },
  specialInterests: [],
  strengths: [],
  challenges: [],
});

// 创建初始游戏状态
const createInitialGameState = (name: string, gender: 'male' | 'female' | 'other'): GameState => ({
  character: createInitialCharacter(name, gender),
  currentStage: 'infancy',
  stats: createInitialStats(),
  currentAge: 0,
  currentMonth: 0,
  history: [],
  isGameOver: false,
});

// 限制属性值在0-100范围内
const clampStat = (value: number): number => Math.max(0, Math.min(100, value));

// 应用属性变化
const applyStatChanges = (stats: Stats, changes: Partial<Stats>): Stats => {
  const newStats = { ...stats };
  Object.entries(changes).forEach(([key, value]) => {
    if (value !== undefined && key in newStats) {
      (newStats as any)[key] = clampStat((newStats as any)[key] + value);
    }
  });
  return newStats;
};

// 检查游戏是否结束
const checkGameOver = (stats: Stats, age: number): { isOver: boolean; reason?: string } => {
  if (stats.health <= 0) {
    return { isOver: true, reason: '健康状况恶化' };
  }
  if (stats.happiness <= 0) {
    return { isOver: true, reason: '失去了生活的希望' };
  }
  if (stats.stress >= 100) {
    return { isOver: true, reason: '压力过载导致崩溃' };
  }
  if (age >= 100) {
    return { isOver: true, reason: '安享天年' };
  }
  return { isOver: false };
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);

  // 开始新游戏
  const startGame = useCallback((name: string, gender: 'male' | 'female' | 'other') => {
    const newState = createInitialGameState(name, gender);
    setGameState(newState);
    
    // 获取第一个事件
    const firstEvent = getRandomEvent(0);
    setCurrentEvent(firstEvent);
  }, []);

  // 做出选择
  const makeChoice = useCallback((choice: EventChoice) => {
    if (!gameState || !currentEvent) return;

    const statsBefore = { ...gameState.stats };
    const newStats = applyStatChanges(gameState.stats, choice.effects);
    
    // 计算新的年龄（每次选择增加一定时间）
    const ageIncrement = Math.floor(Math.random() * 2) + 1; // 1-2年
    const newAge = gameState.currentAge + ageIncrement;
    const newStage = getLifeStage(newAge).stage;

    // 创建历史记录
    const historyEntry: HistoryEntry = {
      age: gameState.currentAge,
      month: gameState.currentMonth,
      event: currentEvent,
      choice,
      statsBefore,
      statsAfter: newStats,
      timestamp: new Date(),
    };

    // 检查游戏是否结束
    const gameOverCheck = checkGameOver(newStats, newAge);

    const newState: GameState = {
      ...gameState,
      character: {
        ...gameState.character,
        currentAge: newAge,
      },
      currentStage: newStage,
      stats: newStats,
      currentAge: newAge,
      history: [...gameState.history, historyEntry],
      isGameOver: gameOverCheck.isOver,
      gameOverReason: gameOverCheck.reason,
    };

    setGameState(newState);

    // 如果游戏没有结束，获取下一个事件
    if (!gameOverCheck.isOver) {
      const nextEvent = getRandomEvent(newAge);
      setCurrentEvent(nextEvent);
    } else {
      setCurrentEvent(null);
    }
  }, [gameState, currentEvent]);

  // 重新开始游戏
  const restartGame = useCallback(() => {
    setGameState(null);
    setCurrentEvent(null);
  }, []);

  return {
    gameState,
    currentEvent,
    startGame,
    makeChoice,
    restartGame,
  };
}
