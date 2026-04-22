import { GameEvent } from '../types/game';

// ASD人生模拟器 - 事件数据库
// 每个事件都包含ASD视角的考虑因素

export const gameEvents: GameEvent[] = [
  // ========== 婴儿期 (0-2岁) ==========
  {
    id: 'infancy_1',
    title: '第一次接种疫苗',
    description: '你来到了医院，准备接种第一次疫苗。周围充满了陌生的声音和气味。',
    stage: 'infancy',
    minAge: 0,
    maxAge: 1,
    category: 'health',
    asdContext: '对于ASD婴儿来说，医院环境可能带来强烈的感官过载。明亮的灯光、消毒水的气味、嘈杂的人声都可能让你感到不安。',
    sensoryInfo: '灯光：刺眼 | 声音：嘈杂 | 气味：消毒水味 | 触感：冰凉',
    choices: [
      {
        id: 'infancy_1_a',
        text: '父母使用了安抚技巧',
        description: '父母注意到了你的不安，用你最喜欢的毯子包裹住你，轻声哼唱你熟悉的歌谣。',
        effects: { health: 5, happiness: 5, stress: -5 },
        asdConsiderations: '感官友好的环境准备可以显著减少ASD婴儿的压力反应。',
      },
      {
        id: 'infancy_1_b',
        text: '直接接种疫苗',
        description: '在陌生的环境中直接接受注射，没有任何额外的安抚措施。',
        effects: { health: 5, happiness: -10, stress: 15 },
        asdConsiderations: '缺乏感官支持可能导致创伤性体验，影响未来对医疗环境的反应。',
      },
    ],
  },
  {
    id: 'infancy_2',
    title: '睡眠模式',
    description: '你的睡眠模式与大多数婴儿不同。你似乎对环境的微小变化特别敏感。',
    stage: 'infancy',
    minAge: 0,
    maxAge: 2,
    category: 'daily',
    asdContext: 'ASD婴儿常常表现出非典型的睡眠模式，对光线、声音、温度等环境因素异常敏感。',
    choices: [
      {
        id: 'infancy_2_a',
        text: '创建感官友好的睡眠环境',
        description: '父母为你准备了遮光窗帘、白噪音机，并保持房间温度恒定。',
        effects: { health: 10, happiness: 10, stress: -10 },
        asdConsiderations: '控制感官环境是帮助ASD婴儿获得更好睡眠的关键策略。',
      },
      {
        id: 'infancy_2_b',
        text: '尝试标准睡眠训练',
        description: '按照常规方法进行睡眠训练，但没有考虑你的特殊需求。',
        effects: { health: -5, happiness: -15, stress: 20 },
        asdConsiderations: '标准的睡眠训练方法可能不适用于ASD婴儿，需要个性化的感官调节策略。',
      },
    ],
  },

  // ========== 童年期 (3-11岁) ==========
  {
    id: 'childhood_1',
    title: '幼儿园的噪音',
    description: '幼儿园里，其他孩子在尖叫、奔跑，各种声音混杂在一起。你感到不知所措。',
    stage: 'childhood',
    minAge: 3,
    maxAge: 6,
    category: 'sensory',
    asdContext: '对于感官敏感的ASD儿童来说，幼儿园的多感官刺激环境可能是巨大的挑战。噪音、触觉、视觉刺激同时袭来。',
    sensoryInfo: '声音：极度嘈杂 | 视觉：混乱 | 触觉：不可预测',
    choices: [
      {
        id: 'childhood_1_a',
        text: '使用降噪耳机',
        description: '你戴上了降噪耳机，噪音瞬间减少了很多。你找到了一个安静的角落。',
        effects: { happiness: 10, stress: -15, socialConnection: -2 },
        asdConsiderations: '降噪耳机是ASD儿童常用的感官调节工具，可以帮助过滤过度刺激。',
      },
      {
        id: 'childhood_1_b',
        text: '尝试融入群体活动',
        description: '你努力加入其他孩子的游戏，但感官过载让你很快精疲力竭。',
        effects: { happiness: -10, stress: 25, socialConnection: 5 },
        asdConsiderations: '强迫自己适应可能导致"伪装"（masking），长期下来会造成心理负担。',
      },
      {
        id: 'childhood_1_c',
        text: '向老师寻求帮助',
        description: '你告诉老师你需要一个安静的地方，老师带你去了一个感官友好区域。',
        effects: { happiness: 5, stress: -10, socialConnection: 3, selfAwareness: 5 },
        asdConsiderations: '学会表达感官需求是ASD儿童重要的自我倡导技能。',
      },
    ],
  },
  {
    id: 'childhood_2',
    title: '特殊兴趣的发现',
    description: '你发现了自己对恐龙/火车/数字的极度痴迷。你可以连续几个小时专注于这个主题。',
    stage: 'childhood',
    minAge: 4,
    maxAge: 10,
    category: 'daily',
    asdContext: '强烈而专注的特殊兴趣是ASD的核心特征之一。这些兴趣可以成为学习的动力，也可能成为社交的桥梁或障碍。',
    choices: [
      {
        id: 'childhood_2_a',
        text: '深入探索，收集所有相关信息',
        description: '你沉浸在特殊兴趣中，成为了这个领域的小专家。',
        effects: { happiness: 20, stress: -10, selfAwareness: 10 },
        asdConsiderations: '特殊兴趣是ASD个体的力量源泉，可以带来深度知识和成就感。',
      },
      {
        id: 'childhood_2_b',
        text: '尝试分享，但其他孩子不感兴趣',
        description: '你兴奋地向同学讲述你的发现，但他们很快就走开了。',
        effects: { happiness: -5, stress: 10, socialConnection: -5 },
        asdConsiderations: 'ASD儿童常常难以判断他人的兴趣程度，可能过度分享特殊兴趣话题。',
      },
      {
        id: 'childhood_2_c',
        text: '找到志同道合的朋友',
        description: '你在学校或网上找到了同样对这个主题感兴趣的朋友。',
        effects: { happiness: 15, stress: -5, socialConnection: 15 },
        asdConsiderations: '基于共同兴趣建立的友谊对ASD个体来说往往更加自然和持久。',
      },
    ],
  },
  {
    id: 'childhood_3',
    title: '学校里的社交游戏',
    description: '课间休息时，同学们在玩一个复杂的社交游戏，涉及很多隐含规则和快速变化。',
    stage: 'childhood',
    minAge: 6,
    maxAge: 11,
    category: 'social',
    asdContext: '社交游戏往往包含大量非语言沟通和隐含规则，这对ASD儿童来说是重大挑战。',
    choices: [
      {
        id: 'childhood_3_a',
        text: '观察并尝试理解规则',
        description: '你站在一旁仔细观察，试图找出游戏的规律，但规则似乎总是在变化。',
        effects: { happiness: -5, stress: 15, socialConnection: 2, selfAwareness: 5 },
        asdConsiderations: 'ASD个体倾向于寻找明确的规则，但社交游戏往往依赖灵活的社会直觉。',
      },
      {
        id: 'childhood_3_b',
        text: '选择独自活动',
        description: '你决定做自己喜欢的事情，比如在图书馆看书或画画。',
        effects: { happiness: 10, stress: -10, socialConnection: -5 },
        asdConsiderations: '独自活动是有效的自我调节策略，但长期可能影响社交技能发展。',
      },
      {
        id: 'childhood_3_c',
        text: '邀请一个同学玩结构化的游戏',
        description: '你提议玩一个有明确规则的游戏，比如 chess 或拼图。',
        effects: { happiness: 5, stress: -5, socialConnection: 10 },
        asdConsiderations: '结构化活动为ASD儿童提供了可预测的社交框架，更容易参与和享受。',
      },
    ],
  },
  {
    id: 'childhood_4',
    title: '衣物标签的触感',
    description: '妈妈给你买了一件新衣服，但衣领的标签让你感觉像是有针在刺皮肤。',
    stage: 'childhood',
    minAge: 3,
    maxAge: 8,
    category: 'sensory',
    asdContext: '触觉过敏是ASD常见的感官特征。对于普通人来说微不足道的触感，对ASD个体可能是痛苦的。',
    sensoryInfo: '触感：刺痛、持续不适',
    choices: [
      {
        id: 'childhood_4_a',
        text: '剪掉标签',
        description: '妈妈帮你剪掉了标签，衣服变得可以忍受了。',
        effects: { happiness: 10, stress: -15 },
        asdConsiderations: '简单的环境调整可以显著改善ASD个体的日常生活质量。',
      },
      {
        id: 'childhood_4_b',
        text: '忍受不适',
        description: '你试图忽略这种感觉，但它一直存在，分散了你的注意力。',
        effects: { happiness: -15, stress: 20, health: -5 },
        asdConsiderations: '持续的感官不适会消耗大量认知资源，影响学习和情绪。',
      },
      {
        id: 'childhood_4_c',
        text: '只穿熟悉舒适的衣服',
        description: '你建立了自己的"安全服装"清单，只穿那些经过测试的舒适衣物。',
        effects: { happiness: 5, stress: -10, selfAwareness: 10 },
        asdConsiderations: '了解自己的感官偏好并建立应对策略是重要的自我倡导技能。',
      },
    ],
  },

  // ========== 青春期 (12-17岁) ==========
  {
    id: 'adolescence_1',
    title: '身份认同的探索',
    description: '你开始意识到自己与同龄人"不同"。这种不同意味着什么？你应该如何看待自己？',
    stage: 'adolescence',
    minAge: 12,
    maxAge: 17,
    category: 'social',
    asdContext: '青春期是身份认同形成的关键时期。对于ASD青少年来说，理解自己的神经多样性是一个重要课题。',
    choices: [
      {
        id: 'adolescence_1_a',
        text: '接受自己的不同，了解ASD',
        description: '你开始阅读关于ASD的资料，加入相关的社群，逐渐理解自己的独特之处。',
        effects: { happiness: 10, stress: -10, selfAwareness: 20, socialConnection: 5 },
        asdConsiderations: '了解并接受自己的神经多样性是心理健康的重要基础。',
      },
      {
        id: 'adolescence_1_b',
        text: '努力"伪装"成普通人',
        description: '你学会了隐藏自己的特质，模仿他人的行为，但感到非常疲惫。',
        effects: { happiness: -10, stress: 30, selfAwareness: -5, socialConnection: 10 },
        asdConsiderations: '"伪装"（masking）可以带来短期社交利益，但长期会导致倦怠和心理健康问题。',
      },
      {
        id: 'adolescence_1_c',
        text: '感到困惑和孤立',
        description: '你不理解为什么自己总是格格不入，感到孤独和沮丧。',
        effects: { happiness: -20, stress: 20, selfAwareness: -10, socialConnection: -15 },
        asdConsiderations: '缺乏对ASD的理解和支持可能导致抑郁和焦虑。及时的心理支持非常重要。',
      },
    ],
  },
  {
    id: 'adolescence_2',
    title: '学校演讲',
    description: '老师要求你在全班面前做一个演讲。站在众人面前让你感到极度焦虑。',
    stage: 'adolescence',
    minAge: 13,
    maxAge: 17,
    category: 'education',
    asdContext: '公开演讲对许多人来说都是挑战，但对ASD个体来说，社交焦虑和多感官刺激可能让这变得极其困难。',
    sensoryInfo: '视觉：所有目光聚焦在你身上 | 听觉：自己的心跳声 | 压力：极度紧张',
    choices: [
      {
        id: 'adolescence_2_a',
        text: '充分准备，使用笔记卡片',
        description: '你做了详细的准备，使用结构化的笔记卡片来组织思路。',
        effects: { happiness: 5, stress: -5, selfAwareness: 10, career: 5 },
        asdConsiderations: '结构化的准备可以帮助ASD个体应对不确定的社交情境。',
      },
      {
        id: 'adolescence_2_b',
        text: '申请替代方案',
        description: '你与老师沟通，说明你的困难，老师允许你以书面形式或小组形式完成。',
        effects: { happiness: 10, stress: -15, selfAwareness: 15 },
        asdConsiderations: '合理的便利措施（accommodations）是ASD个体的权利，不是"特殊待遇"。',
      },
      {
        id: 'adolescence_2_c',
        text: '硬着头皮上',
        description: '你强迫自己完成演讲，过程中大脑一片空白，事后感到精疲力竭。',
        effects: { happiness: -15, stress: 30, health: -10 },
        asdConsiderations: '强迫自己面对无法应对的情境可能导致创伤性体验。',
      },
    ],
  },
  {
    id: 'adolescence_3',
    title: '社交媒体的诱惑',
    description: '同学们都在使用社交媒体，但你在上面感到困惑。表情符号、 sarcasm、隐含意义让你难以理解。',
    stage: 'adolescence',
    minAge: 12,
    maxAge: 17,
    category: 'social',
    asdContext: '社交媒体依赖非语言线索和隐含意义，这对依赖字面理解的ASD个体来说是额外的挑战。',
    choices: [
      {
        id: 'adolescence_3_a',
        text: '找到适合的在线社群',
        description: '你发现了基于文字的论坛和ASD友好的社群，在那里交流更加直接和明确。',
        effects: { happiness: 15, stress: -10, socialConnection: 15 },
        asdConsiderations: '基于文字的交流往往更适合ASD个体，因为它减少了非语言沟通的复杂性。',
      },
      {
        id: 'adolescence_3_b',
        text: '限制使用，专注现实社交',
        description: '你决定减少社交媒体使用，专注于面对面的结构化社交活动。',
        effects: { happiness: 5, stress: -5, socialConnection: 5 },
        asdConsiderations: '选择适合自己的社交方式比强迫自己使用主流平台更重要。',
      },
      {
        id: 'adolescence_3_c',
        text: '努力适应主流社交媒体',
        description: '你努力学习社交媒体的"规则"，但经常误解或被误解。',
        effects: { happiness: -10, stress: 20, socialConnection: -5 },
        asdConsiderations: '强迫自己适应不适合的社交环境可能导致焦虑和社交退缩。',
      },
    ],
  },

  // ========== 青年期 (18-29岁) ==========
  {
    id: 'youngAdult_1',
    title: '大学宿舍生活',
    description: '你进入了大学，需要与室友共享生活空间。不同的生活习惯和感官偏好带来了冲突。',
    stage: 'youngAdult',
    minAge: 18,
    maxAge: 22,
    category: 'daily',
    asdContext: '共享生活空间对ASD个体来说是重大挑战。不同的感官偏好、社交期望和生活节奏都需要协调。',
    choices: [
      {
        id: 'youngAdult_1_a',
        text: '建立明确的规则和边界',
        description: '你与室友坦诚沟通，建立了关于噪音、光线、清洁度的明确规则。',
        effects: { happiness: 10, stress: -15, independence: 15, socialConnection: 5 },
        asdConsiderations: '明确的规则和边界对ASD个体至关重要，可以减少不确定性和冲突。',
      },
      {
        id: 'youngAdult_1_b',
        text: '申请单人间',
        description: '你向学校申请了单人间，说明了自己的感官需求。',
        effects: { happiness: 15, stress: -20, independence: 10, finance: -10 },
        asdConsiderations: '单人间可以提供一个可控的"安全基地"，但需要额外的费用。',
      },
      {
        id: 'youngAdult_1_c',
        text: '忍受不适，避免冲突',
        description: '你不想引起麻烦，默默忍受着不适，但压力在不断积累。',
        effects: { happiness: -15, stress: 25, health: -10, independence: -5 },
        asdConsiderations: '长期压抑自己的需求会导致身心俱疲，甚至引发崩溃（meltdown）。',
      },
    ],
  },
  {
    id: 'youngAdult_2',
    title: '第一份工作的面试',
    description: '你获得了一个工作面试机会。面试环境、眼神接触、开放式问题让你感到紧张。',
    stage: 'youngAdult',
    minAge: 18,
    maxAge: 29,
    category: 'career',
    asdContext: '工作面试依赖社交表演和快速反应，这对ASD个体来说是重大挑战。但许多ASD特质（如专注、细节关注）也是职场优势。',
    choices: [
      {
        id: 'youngAdult_2_a',
        text: '充分准备，请求便利措施',
        description: '你提前准备了常见问题的答案，并请求提供面试问题清单或进行视频面试。',
        effects: { happiness: 5, stress: -10, career: 15, selfAwareness: 10 },
        asdConsiderations: '面试便利措施（如提前提供问题）正在越来越多地被雇主接受。',
      },
      {
        id: 'youngAdult_2_b',
        text: '展示专业技能',
        description: '你准备了一个作品集，用实际成果展示自己的能力，而不是依赖口头表达。',
        effects: { happiness: 10, stress: -5, career: 20 },
        asdConsiderations: '用作品说话是ASD个体展示能力的有效方式，可以绕过社交表演的要求。',
      },
      {
        id: 'youngAdult_2_c',
        text: '寻找ASD友好的雇主',
        description: '你专门申请了有神经多样性招聘计划的雇主。',
        effects: { happiness: 15, stress: -15, career: 10, socialConnection: 10 },
        asdConsiderations: '越来越多的公司认识到神经多样性的价值，设立了专门的招聘计划。',
      },
    ],
  },
  {
    id: 'youngAdult_3',
    title: '恋爱关系',
    description: '有人对你表达了浪漫兴趣。恋爱关系中的暗示、期待和情感表达让你感到困惑。',
    stage: 'youngAdult',
    minAge: 18,
    maxAge: 29,
    category: 'social',
    asdContext: '浪漫关系涉及复杂的非语言沟通、情感解读和社交期待。ASD个体可能需要更直接和明确的沟通方式。',
    choices: [
      {
        id: 'youngAdult_3_a',
        text: '坦诚沟通自己的沟通风格',
        description: '你向对方解释了你偏好直接明确的沟通方式，建立了基于理解的真诚关系。',
        effects: { happiness: 20, stress: -10, socialConnection: 20, selfAwareness: 15 },
        asdConsiderations: '坦诚沟通自己的神经多样性可以帮助建立更健康、更真实的关系。',
      },
      {
        id: 'youngAdult_3_b',
        text: '尝试模仿"标准"恋爱模式',
        description: '你试图按照电影和书籍中的模式来经营关系，但感到不真实和疲惫。',
        effects: { happiness: -10, stress: 25, socialConnection: 5 },
        asdConsiderations: '模仿他人的关系模式可能导致"伪装疲劳"，无法建立真正的连接。',
      },
      {
        id: 'youngAdult_3_c',
        text: '专注于友谊和个人成长',
        description: '你决定暂时不追求浪漫关系，专注于发展深厚的友谊和个人兴趣。',
        effects: { happiness: 10, stress: -10, socialConnection: 5, selfAwareness: 10 },
        asdConsiderations: 'ASD个体不一定需要浪漫关系来获得满足。深厚的友谊和个人成就同样有价值。',
      },
    ],
  },

  // ========== 成年期 (30-49岁) ==========
  {
    id: 'adult_1',
    title: '职业发展的十字路口',
    description: '你在工作中表现出色，特别是在需要专注和精确度的任务上。但团队合作和办公室政治让你感到疲惫。',
    stage: 'adult',
    minAge: 30,
    maxAge: 49,
    category: 'career',
    asdContext: 'ASD个体在某些工作领域有独特优势（如数据分析、编程、研究），但传统的职场社交期望可能成为障碍。',
    choices: [
      {
        id: 'adult_1_a',
        text: '转向技术专家路线',
        description: '你专注于成为领域专家，减少管理职责，发挥你的分析优势。',
        effects: { happiness: 15, stress: -15, career: 20, finance: 15 },
        asdConsiderations: '技术专家路线可以让ASD个体发挥深度专注的优势，同时减少社交压力。',
      },
      {
        id: 'adult_1_b',
        text: '尝试远程工作',
        description: '你申请转为远程工作，可以更好地控制工作环境。',
        effects: { happiness: 20, stress: -20, career: 10, independence: 15 },
        asdConsiderations: '远程工作为ASD个体提供了可控的感官环境和更少的社交压力。',
      },
      {
        id: 'adult_1_c',
        text: '强迫自己适应传统职场',
        description: '你努力参加所有社交活动，强迫自己进行闲聊，但感到越来越疲惫。',
        effects: { happiness: -20, stress: 30, health: -15, career: 5 },
        asdConsiderations: '长期伪装会导致职业倦怠（burnout），可能需要数月甚至数年才能恢复。',
      },
    ],
  },
  {
    id: 'adult_2',
    title: '育儿挑战',
    description: '你成为了父母。孩子的不可预测性、噪音需求和社交互动让你感到不知所措。',
    stage: 'adult',
    minAge: 25,
    maxAge: 49,
    category: 'family',
    asdContext: 'ASD父母面临着独特的挑战和优势。感官敏感可能让育儿更加困难，但结构化的思维和深度专注也是优势。',
    choices: [
      {
        id: 'adult_2_a',
        text: '建立高度结构化的育儿 routine',
        description: '你创建了详细的日常计划，让育儿变得更加可预测和可管理。',
        effects: { happiness: 10, stress: -15, independence: 10 },
        asdConsiderations: '结构化的育儿方式对ASD父母和儿童都有益，可以减少不确定性带来的焦虑。',
      },
      {
        id: 'adult_2_b',
        text: '寻求共同育儿支持',
        description: '你与伴侣分工合作，各自发挥优势，共同应对育儿挑战。',
        effects: { happiness: 15, stress: -10, socialConnection: 10 },
        asdConsiderations: '共同育儿可以让ASD父母有喘息的空间，避免感官和社交过载。',
      },
      {
        id: 'adult_2_c',
        text: '独自承担，不寻求帮助',
        description: '你觉得应该自己解决所有问题，但压力在不断累积。',
        effects: { happiness: -20, stress: 30, health: -20 },
        asdConsiderations: 'ASD父母需要认识到寻求帮助不是软弱，而是对自己和孩子负责的表现。',
      },
    ],
  },

  // ========== 中年期 (50-64岁) ==========
  {
    id: 'middleAge_1',
    title: '晚诊断的觉醒',
    description: '你的孩子被诊断为ASD，在了解ASD的过程中，你意识到自己也是ASD。这个发现让你百感交集。',
    stage: 'middleAge',
    minAge: 35,
    maxAge: 64,
    category: 'health',
    asdContext: '许多ASD个体在中年时期才被诊断，特别是女性和非典型表现者。晚诊断可以带来释然，也可能带来复杂的情绪。',
    choices: [
      {
        id: 'middleAge_1_a',
        text: '接受诊断，重新认识自己',
        description: '诊断帮助你理解了过去的许多困惑。你开始重新评估自己的人生选择。',
        effects: { happiness: 15, stress: -20, selfAwareness: 25 },
        asdConsiderations: '晚诊断可以帮助ASD个体理解自己的人生经历，减少自责。',
      },
      {
        id: 'middleAge_1_b',
        text: '加入ASD成人社群',
        description: '你找到了ASD成人社群，发现了很多与你经历相似的人。',
        effects: { happiness: 20, stress: -15, socialConnection: 20, selfAwareness: 15 },
        asdConsiderations: 'ASD成人社群可以提供独特的理解和支持，减少孤独感。',
      },
      {
        id: 'middleAge_1_c',
        text: '拒绝接受，感到羞耻',
        description: '你难以接受这个标签，担心被歧视或被视为"有问题"。',
        effects: { happiness: -20, stress: 25, selfAwareness: -10 },
        asdConsiderations: '内化 ableism（能力主义）会阻碍ASD个体接受自己并获得支持。',
      },
    ],
  },
  {
    id: 'middleAge_2',
    title: '职业倦怠',
    description: '多年的职场伪装和感官压力终于累积到了临界点。你感到精疲力竭，无法继续。',
    stage: 'middleAge',
    minAge: 40,
    maxAge: 60,
    category: 'career',
    asdContext: 'ASD职业倦怠（autistic burnout）是一种独特的现象，由长期的伪装和感官过载引起，可能需要很长时间恢复。',
    choices: [
      {
        id: 'middleAge_2_a',
        text: '暂停工作，专注恢复',
        description: '你请了长假，专注于自我照顾和恢复。你学会了识别自己的极限。',
        effects: { happiness: 10, stress: -30, health: 20, career: -10 },
        asdConsiderations: 'ASD职业倦怠需要真正的休息和生活方式调整，而不是简单的"放松"。',
      },
      {
        id: 'middleAge_2_b',
        text: '重新设计工作生活',
        description: '你彻底改变了工作方式，找到了更适合自己的职业道路。',
        effects: { happiness: 20, stress: -25, career: 10, independence: 15 },
        asdConsiderations: '职业倦怠可以成为一个转折点，促使ASD个体找到更真实的生活方式。',
      },
      {
        id: 'middleAge_2_c',
        text: '继续硬撑',
        description: '你担心经济和社会压力，继续强迫自己工作。',
        effects: { happiness: -30, stress: 40, health: -30 },
        asdConsiderations: '忽视ASD职业倦怠可能导致严重的身心健康后果。',
      },
    ],
  },

  // ========== 老年期 (65-100岁) ==========
  {
    id: 'elderly_1',
    title: '退休生活的适应',
    description: '你退休了。失去了工作的结构，你需要重新建立日常生活的规律。',
    stage: 'elderly',
    minAge: 65,
    maxAge: 100,
    category: 'daily',
    asdContext: '退休对ASD个体来说既是解脱也是挑战。失去结构可能需要主动建立新的 routine。',
    choices: [
      {
        id: 'elderly_1_a',
        text: '建立丰富的退休 routine',
        description: '你创建了包括特殊兴趣、轻度社交和规律作息的充实退休生活。',
        effects: { happiness: 20, stress: -15, health: 10 },
        asdConsiderations: '主动建立结构对ASD退休者至关重要，可以防止孤独感和失落感。',
      },
      {
        id: 'elderly_1_b',
        text: '成为ASD导师',
        description: '你利用自己的经验，为年轻ASD个体提供指导和支持。',
        effects: { happiness: 25, stress: -10, socialConnection: 20, selfAwareness: 15 },
        asdConsiderations: 'ASD长者可以成为社区宝贵的资源，提供独特的视角和经验。',
      },
      {
        id: 'elderly_1_c',
        text: '社交退缩，孤立自己',
        description: '你逐渐减少了所有社交活动，独自生活。',
        effects: { happiness: -10, stress: 10, socialConnection: -30, health: -15 },
        asdConsiderations: '虽然ASD个体需要独处时间，但完全孤立对身心健康有害。',
      },
    ],
  },
  {
    id: 'elderly_2',
    title: '人生回顾',
    description: '在生命的晚年，你回顾自己的人生。那些挑战、成就、关系和成长。',
    stage: 'elderly',
    minAge: 70,
    maxAge: 100,
    category: 'daily',
    asdContext: 'ASD个体的人生回顾可能包含独特的视角——对伪装的压力、特殊兴趣的欢乐、以及最终接受自己的释然。',
    choices: [
      {
        id: 'elderly_2_a',
        text: '写下自己的故事',
        description: '你记录了自己作为ASD个体的人生经历，留下了宝贵的见证。',
        effects: { happiness: 25, selfAwareness: 30, socialConnection: 10 },
        asdConsiderations: 'ASD个体的自传可以为社群提供宝贵的代表性和理解。',
      },
      {
        id: 'elderly_2_b',
        text: '与自己和解',
        description: '你终于完全接受了自己，包括所有的挑战和独特之处。',
        effects: { happiness: 30, stress: -30, selfAwareness: 25 },
        asdConsiderations: '自我接受是ASD个体心理健康旅程的重要终点（也是起点）。',
      },
      {
        id: 'elderly_2_c',
        text: '专注于当下的平静',
        description: '你不再纠结于过去，而是享受每一个平静的当下。',
        effects: { happiness: 20, stress: -25, health: 10 },
        asdConsiderations: '许多ASD个体发现，随着年龄增长，他们越来越能够享受简单的快乐。',
      },
    ],
  },
];

// 根据年龄获取可用事件
export function getEventsByAge(age: number): GameEvent[] {
  return gameEvents.filter(event => age >= event.minAge && age <= event.maxAge);
}

// 根据阶段获取事件
export function getEventsByStage(stage: string): GameEvent[] {
  return gameEvents.filter(event => event.stage === stage);
}

// 随机获取一个事件
export function getRandomEvent(age: number): GameEvent | null {
  const availableEvents = getEventsByAge(age);
  if (availableEvents.length === 0) return null;
  return availableEvents[Math.floor(Math.random() * availableEvents.length)];
}
