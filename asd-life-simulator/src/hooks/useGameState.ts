import { useState, useCallback, useEffect } from 'react';
import { 
  GameState, 
  Character, 
  Stats, 
  GameEvent, 
  EventChoice, 
  HistoryEntry,
  getLifeStage,
  Achievement 
} from '../types/game';
import { getRandomEvent } from '../data/events';

const STORAGE_KEY_STATE = 'asdGameState';
const STORAGE_KEY_HISTORY = 'asdGameHistory';
const STORAGE_KEY_TRIGGERED = 'asdGameTriggeredEvents';

// 特殊兴趣池
const specialInterestPool = [
  '恐龙', '火车', '宇宙/天文', '编程', '数学', '音乐', '绘画',
  '乐高/积木', '地图/地理', '历史', '动物', '植物', '化学',
  '物理', '语言学', '摄影', '电子游戏', '机械', '建筑设计',
  '火车时刻表', '天气预报', ' flags/旗帜', '法律条文', '医学'
];

// 优势池
const strengthsPool = [
  '出色的记忆力', '细节观察力', '深度专注力', '逻辑思维', '诚实直接',
  '创造力', '视觉思维', '系统化思考', '坚持性', '对公平的敏感',
  '独特的幽默感', '音乐/艺术天赋', '语言学习能力', '空间想象力'
];

// 挑战池
const challengesPool = [
  '感官过载', '社交误解', '执行功能障碍', '情绪调节困难',
  '难以适应变化', '睡眠问题', '饮食挑剔', '焦虑',
  '容易疲劳', '难以发起对话', '时间感知困难', '容易被噪音干扰'
];

// 生成随机子集
function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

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
  specialInterests: pickRandom(specialInterestPool, 2 + Math.floor(Math.random() * 2)), // 2-3个
  strengths: pickRandom(strengthsPool, 2 + Math.floor(Math.random() * 2)),
  challenges: pickRandom(challengesPool, 2 + Math.floor(Math.random() * 2)),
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

// 检查成就
const checkAchievements = (state: GameState): Achievement[] => {
  const achievements: Achievement[] = [
    {
      id: 'self_aware_50',
      title: '觉醒者',
      description: '自我认知达到 50',
      condition: (s) => s.stats.selfAwareness >= 50,
      unlocked: false,
    },
    {
      id: 'social_70',
      title: '社交达人',
      description: '社交连接达到 70',
      condition: (s) => s.stats.socialConnection >= 70,
      unlocked: false,
    },
    {
      id: 'career_80',
      title: '事业巅峰',
      description: '职业发展达到 80',
      condition: (s) => s.stats.career >= 80,
      unlocked: false,
    },
    {
      id: 'happy_80',
      title: '幸福生活',
      description: '幸福感达到 80',
      condition: (s) => s.stats.happiness >= 80,
      unlocked: false,
    },
    {
      id: 'low_stress',
      title: '内心平静',
      description: '压力降至 10 以下',
      condition: (s) => s.stats.stress <= 10,
      unlocked: false,
    },
    {
      id: 'live_long',
      title: '长寿人生',
      description: '活到 80 岁以上',
      condition: (s) => s.currentAge >= 80,
      unlocked: false,
    },
    {
      id: 'rich',
      title: '财务自由',
      description: '财务状况达到 90',
      condition: (s) => s.stats.finance >= 90,
      unlocked: false,
    },
  ];

  return achievements.filter(a => a.condition(state));
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [currentEvent, setCurrentEvent] = useState<GameEvent | null>(null);
  const [triggeredEventIds, setTriggeredEventIds] = useState<Set<string>>(new Set());
  const [unlockedAchievements, setUnlockedAchievements] = useState<Achievement[]>([]);

  // 从 localStorage 恢复游戏状态
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY_STATE);
    const savedTriggered = localStorage.getItem(STORAGE_KEY_TRIGGERED);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        // 恢复 Date 对象
        parsed.character.birthDate = new Date(parsed.character.birthDate);
        parsed.history.forEach((h: HistoryEntry) => {
          h.timestamp = new Date(h.timestamp);
        });
        setGameState(parsed);
        if (savedTriggered) {
          setTriggeredEventIds(new Set(JSON.parse(savedTriggered)));
        }
        // 恢复当前事件
        if (!parsed.isGameOver) {
          const event = getRandomEvent(parsed.currentAge, savedTriggered ? JSON.parse(savedTriggered) : []);
          setCurrentEvent(event);
        }
      } catch {
        localStorage.removeItem(STORAGE_KEY_STATE);
        localStorage.removeItem(STORAGE_KEY_TRIGGERED);
      }
    }
  }, []);

  // 保存游戏状态到 localStorage
  useEffect(() => {
    if (gameState) {
      localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(gameState));
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(gameState.history));
      localStorage.setItem(STORAGE_KEY_TRIGGERED, JSON.stringify(Array.from(triggeredEventIds)));
    }
  }, [gameState, triggeredEventIds]);

  // 开始新游戏
  const startGame = useCallback((name: string, gender: 'male' | 'female' | 'other') => {
    localStorage.removeItem(STORAGE_KEY_STATE);
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    localStorage.removeItem(STORAGE_KEY_TRIGGERED);
    const newState = createInitialGameState(name, gender);
    setGameState(newState);
    setTriggeredEventIds(new Set());
    setUnlockedAchievements([]);
    
    // 获取第一个事件
    const firstEvent = getRandomEvent(0, []);
    if (firstEvent) {
      setTriggeredEventIds(new Set([firstEvent.id]));
    }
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
    const newMonth = gameState.currentMonth + Math.floor(Math.random() * 12);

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
      currentMonth: newMonth,
      history: [...gameState.history, historyEntry],
      isGameOver: gameOverCheck.isOver,
      gameOverReason: gameOverCheck.reason,
    };

    // 检查成就
    const newAchievements = checkAchievements(newState).filter(
      a => !unlockedAchievements.find(ua => ua.id === a.id)
    );
    if (newAchievements.length > 0) {
      setUnlockedAchievements(prev => [...prev, ...newAchievements]);
    }

    setGameState(newState);

    // 更新已触发事件列表
    const newTriggeredIds = new Set(triggeredEventIds);
    newTriggeredIds.add(currentEvent.id);
    setTriggeredEventIds(newTriggeredIds);

    // 如果游戏没有结束，获取下一个事件
    if (!gameOverCheck.isOver) {
      const nextEvent = getRandomEvent(newAge, Array.from(newTriggeredIds));
      if (nextEvent) {
        newTriggeredIds.add(nextEvent.id);
        setTriggeredEventIds(newTriggeredIds);
      }
      setCurrentEvent(nextEvent);
    } else {
      setCurrentEvent(null);
    }
  }, [gameState, currentEvent, triggeredEventIds, unlockedAchievements]);

  // 重新开始游戏
  const restartGame = useCallback(() => {
    setGameState(null);
    setCurrentEvent(null);
    setTriggeredEventIds(new Set());
    setUnlockedAchievements([]);
    localStorage.removeItem(STORAGE_KEY_STATE);
    localStorage.removeItem(STORAGE_KEY_HISTORY);
    localStorage.removeItem(STORAGE_KEY_TRIGGERED);
  }, []);

  return {
    gameState,
    currentEvent,
    unlockedAchievements,
    startGame,
    makeChoice,
    restartGame,
  };
}
