// ASD人生模拟器 - 核心类型定义

// ASD特征类型
export interface ASDTraits {
  sensorySensitivity: number;      // 感官敏感度 (0-100)
  socialCommunication: number;     // 社交沟通能力 (0-100)
  repetitiveBehavior: number;      // 重复行为倾向 (0-100)
  specialInterestIntensity: number; // 特殊兴趣强度 (0-100)
  emotionalRegulation: number;     // 情绪调节能力 (0-100)
  cognitiveFlexibility: number;    // 认知灵活性 (0-100)
}

// 角色基础属性
export interface Character {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'other';
  birthDate: Date;
  currentAge: number;
  asdTraits: ASDTraits;
  specialInterests: string[];
  strengths: string[];
  challenges: string[];
}

// 人生阶段
export type LifeStage = 'infancy' | 'childhood' | 'adolescence' | 'youngAdult' | 'adult' | 'middleAge' | 'elderly';

export interface LifeStageInfo {
  stage: LifeStage;
  name: string;
  minAge: number;
  maxAge: number;
  description: string;
}

// 属性值
export interface Stats {
  health: number;        // 健康 (0-100)
  happiness: number;     // 幸福感 (0-100)
  stress: number;        // 压力 (0-100)
  socialConnection: number; // 社交连接 (0-100)
  selfAwareness: number; // 自我认知 (0-100)
  independence: number;  // 独立性 (0-100)
  career: number;        // 职业发展 (0-100)
  finance: number;       // 财务状况 (0-100)
}

// 事件选择
export interface EventChoice {
  id: string;
  text: string;
  description: string;
  effects: Partial<Stats>;
  asdConsiderations?: string; // ASD视角的考虑因素
  requiredTraits?: Partial<Record<keyof ASDTraits, number>>;
}

// 游戏事件
export interface GameEvent {
  id: string;
  title: string;
  description: string;
  stage: LifeStage;
  minAge: number;
  maxAge: number;
  category: 'social' | 'sensory' | 'education' | 'career' | 'health' | 'family' | 'daily';
  choices: EventChoice[];
  asdContext: string; // ASD相关的背景说明
  sensoryInfo?: string; // 感官信息
}

// 游戏状态
export interface GameState {
  character: Character;
  currentStage: LifeStage;
  stats: Stats;
  currentAge: number;
  currentMonth: number;
  history: HistoryEntry[];
  isGameOver: boolean;
  gameOverReason?: string;
}

// 历史记录
export interface HistoryEntry {
  age: number;
  month: number;
  event: GameEvent;
  choice: EventChoice;
  statsBefore: Stats;
  statsAfter: Stats;
  timestamp: Date;
}

// 成就
export interface Achievement {
  id: string;
  title: string;
  description: string;
  condition: (state: GameState) => boolean;
  unlocked: boolean;
}

// 游戏配置
export interface GameConfig {
  difficulty: 'easy' | 'normal' | 'hard';
  enableSound: boolean;
  enableAnimations: boolean;
  language: 'zh-CN' | 'en';
}

// 人生阶段配置
export const LIFE_STAGES: LifeStageInfo[] = [
  { stage: 'infancy', name: '婴儿期', minAge: 0, maxAge: 2, description: '生命的起点，感官世界正在形成' },
  { stage: 'childhood', name: '童年期', minAge: 3, maxAge: 11, description: '学习与探索，建立基础认知' },
  { stage: 'adolescence', name: '青春期', minAge: 12, maxAge: 17, description: '身份认同与社交挑战' },
  { stage: 'youngAdult', name: '青年期', minAge: 18, maxAge: 29, description: '独立生活与职业起步' },
  { stage: 'adult', name: '成年期', minAge: 30, maxAge: 49, description: '事业与家庭的平衡' },
  { stage: 'middleAge', name: '中年期', minAge: 50, maxAge: 64, description: '经验积累与人生反思' },
  { stage: 'elderly', name: '老年期', minAge: 65, maxAge: 100, description: '智慧与传承' },
];

// 获取当前人生阶段
export function getLifeStage(age: number): LifeStageInfo {
  const stage = LIFE_STAGES.find(s => age >= s.minAge && age <= s.maxAge);
  return stage || LIFE_STAGES[LIFE_STAGES.length - 1];
}
