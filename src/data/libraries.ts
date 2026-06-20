import { Word } from './words';

export interface WordLibrary {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  words: Word[];
}

export const libraries: WordLibrary[] = [
  {
    id: 'cet4',
    name: '四级词汇',
    description: '大学英语四级核心词汇',
    icon: '📘',
    color: 'from-blue-500 to-cyan-500',
    words: [
      {
        id: 1,
        word: 'ambiguous',
        meaning: 'adj. 模棱两可的，含糊不清的',
        example: 'The politician\'s ambiguous statement left everyone wondering what the new policy actually meant.',
        tags: ['四级词汇', '形容词', '沟通', '高频词']
      },
      {
        id: 2,
        word: 'diligent',
        meaning: 'adj. 勤奋的，勤勉的',
        example: 'She was a diligent student who spent hours every evening reviewing notes and practicing problems.',
        tags: ['四级词汇', '形容词', '性格', '学习']
      },
      {
        id: 3,
        word: 'innovative',
        meaning: 'adj. 创新的，革新的',
        example: 'The company\'s innovative approach to sustainable packaging set a new standard for the industry.',
        tags: ['四级词汇', '形容词', '科技', '商务', '高频词']
      },
      {
        id: 4,
        word: 'courteous',
        meaning: 'adj. 有礼貌的，谦恭的',
        example: 'Being courteous to everyone, regardless of their status, is a sign of genuine character and class.',
        tags: ['四级词汇', '形容词', '礼仪', '性格']
      },
      {
        id: 5,
        word: 'vibrant',
        meaning: 'adj. 充满活力的；鲜艳的；明亮的',
        example: 'The vibrant market was filled with colorful fruits, lively music, and animated conversations.',
        tags: ['四级词汇', '形容词', '场景', '高频词']
      },
      {
        id: 6,
        word: 'accomplish',
        meaning: 'v. 完成，实现',
        example: 'With hard work and determination, we can accomplish anything we set our minds to.',
        tags: ['四级词汇', '动词', '成就', '高频词']
      },
      {
        id: 7,
        word: 'abundant',
        meaning: 'adj. 丰富的，充裕的',
        example: 'The region is known for its abundant natural resources and beautiful landscapes.',
        tags: ['四级词汇', '形容词', '数量', '自然']
      },
      {
        id: 8,
        word: 'accommodate',
        meaning: 'v. 容纳；使适应；提供住宿',
        example: 'The hotel can accommodate up to 500 guests during the peak tourist season.',
        tags: ['四级词汇', '动词', '服务', '高频词']
      },
      {
        id: 9,
        word: 'accurate',
        meaning: 'adj. 准确的，精确的',
        example: 'It\'s important to provide accurate information when filling out official forms.',
        tags: ['四级词汇', '形容词', '准确', '高频词']
      },
      {
        id: 10,
        word: 'achieve',
        meaning: 'v. 达到，完成，实现',
        example: 'She worked tirelessly for years to achieve her dream of becoming a doctor.',
        tags: ['四级词汇', '动词', '成就', '高频词']
      },
      {
        id: 11,
        word: 'acknowledge',
        meaning: 'v. 承认；确认；答谢',
        example: 'He finally acknowledged his mistake and apologized to everyone involved.',
        tags: ['四级词汇', '动词', '沟通', '高频词']
      },
      {
        id: 12,
        word: 'acquire',
        meaning: 'v. 获得，取得；学到',
        example: 'Reading books regularly is a great way to acquire new knowledge and expand your horizons.',
        tags: ['四级词汇', '动词', '学习', '高频词']
      },
      {
        id: 13,
        word: 'adapt',
        meaning: 'v. 适应，适合；改编',
        example: 'Children often adapt to new environments more quickly than adults.',
        tags: ['四级词汇', '动词', '变化', '高频词']
      },
      {
        id: 14,
        word: 'adequate',
        meaning: 'adj. 足够的，适当的',
        example: 'Make sure you have adequate time to prepare for the exam.',
        tags: ['四级词汇', '形容词', '数量', '高频词']
      },
      {
        id: 15,
        word: 'adjust',
        meaning: 'v. 调整，适应；校准',
        example: 'It takes time to adjust to a new job and a new routine.',
        tags: ['四级词汇', '动词', '变化', '高频词']
      }
    ]
  },
  {
    id: 'cet6',
    name: '六级词汇',
    description: '大学英语六级核心词汇',
    icon: '📙',
    color: 'from-orange-500 to-amber-500',
    words: [
      {
        id: 1,
        word: 'resilient',
        meaning: 'adj. 有韧性的；能迅速恢复的',
        example: 'Children are remarkably resilient, often bouncing back from adversity faster than adults expect.',
        tags: ['六级词汇', '形容词', '性格', '高频词']
      },
      {
        id: 2,
        word: 'meticulous',
        meaning: 'adj. 一丝不苟的，极其仔细的',
        example: 'Her meticulous attention to detail made the research paper stand out among hundreds of submissions.',
        tags: ['六级词汇', '形容词', '性格', '工作']
      },
      {
        id: 3,
        word: 'pragmatic',
        meaning: 'adj. 务实的，实用主义的',
        example: 'Instead of grand theories, we need a pragmatic approach that solves real problems right now.',
        tags: ['六级词汇', '形容词', '思维', '商务']
      },
      {
        id: 4,
        word: 'alleviate',
        meaning: 'v. 减轻，缓和（痛苦、问题等）',
        example: 'The new medicine helped alleviate her symptoms, though it couldn\'t cure the underlying condition.',
        tags: ['六级词汇', '动词', '医疗', '高频词']
      },
      {
        id: 5,
        word: 'profound',
        meaning: 'adj. 深刻的，深远的；渊博的',
        example: 'The pandemic had a profound impact on how people think about work, family, and community.',
        tags: ['六级词汇', '形容词', '程度', '高级词汇']
      },
      {
        id: 6,
        word: 'deteriorate',
        meaning: 'v. 恶化，变坏；退化',
        example: 'Without proper maintenance, the old building continued to deteriorate with each passing winter.',
        tags: ['六级词汇', '动词', '状态', '高级词汇']
      },
      {
        id: 7,
        word: 'nostalgia',
        meaning: 'n. 怀旧，乡愁，对往事的怀念',
        example: 'Hearing that old song filled her with warm nostalgia for the summer vacations of her childhood.',
        tags: ['六级词汇', '名词', '情感', '生活']
      },
      {
        id: 8,
        word: 'fluctuate',
        meaning: 'v. 波动，起伏，不稳定',
        example: 'Stock prices fluctuate daily based on market sentiment, economic data, and global news events.',
        tags: ['六级词汇', '动词', '经济', '高频词']
      },
      {
        id: 9,
        word: 'versatile',
        meaning: 'adj. 多才多艺的；多用途的',
        example: 'As a versatile actor, he could seamlessly transition from comedic roles to dramatic performances.',
        tags: ['六级词汇', '形容词', '能力', '高频词']
      },
      {
        id: 10,
        word: 'arbitrary',
        meaning: 'adj. 任意的，武断的',
        example: 'The decision seemed arbitrary and lacked any logical explanation.',
        tags: ['六级词汇', '形容词', '决策', '高频词']
      },
      {
        id: 11,
        word: 'coincide',
        meaning: 'v. 同时发生；一致，符合',
        example: 'Her birthday coincides with the national holiday, so everyone has the day off.',
        tags: ['六级词汇', '动词', '时间', '高频词']
      },
      {
        id: 12,
        word: 'conceive',
        meaning: 'v. 构思，设想；怀孕',
        example: 'The inventor conceived the idea for his latest invention while taking a shower.',
        tags: ['六级词汇', '动词', '思维', '高级词汇']
      },
      {
        id: 13,
        word: 'conspicuous',
        meaning: 'adj. 显眼的，引人注目的',
        example: 'She was the only one wearing a red dress, making her very conspicuous at the party.',
        tags: ['六级词汇', '形容词', '外观', '高级词汇']
      },
      {
        id: 14,
        word: 'defy',
        meaning: 'v. 违抗，蔑视；使不可能',
        example: 'The young activist dared to defy the unjust laws and speak the truth.',
        tags: ['六级词汇', '动词', '反抗', '高频词']
      },
      {
        id: 15,
        word: 'deprive',
        meaning: 'v. 剥夺，使丧失',
        example: 'Being deprived of sleep for long periods can have serious health consequences.',
        tags: ['六级词汇', '动词', '权利', '高频词']
      }
    ]
  },
  {
    id: 'kaoyan',
    name: '考研词汇',
    description: '研究生入学考试核心词汇',
    icon: '📕',
    color: 'from-red-500 to-pink-500',
    words: [
      {
        id: 1,
        word: 'scrutinize',
        meaning: 'v. 仔细检查，细致审查',
        example: 'Before signing the contract, he hired a lawyer to scrutinize every clause and condition carefully.',
        tags: ['考研词汇', '动词', '商务', '高级词汇']
      },
      {
        id: 2,
        word: 'pragmatism',
        meaning: 'n. 实用主义，务实态度',
        example: 'In times of crisis, pragmatism often serves us better than sticking rigidly to abstract principles.',
        tags: ['考研词汇', '名词', '思维', '高级词汇']
      },
      {
        id: 3,
        word: 'benevolent',
        meaning: 'adj. 仁慈的，乐善好施的',
        example: 'The benevolent donor anonymously funded scholarships for hundreds of underprivileged students.',
        tags: ['考研词汇', '形容词', '性格', '品质']
      },
      {
        id: 4,
        word: 'dilate',
        meaning: 'v. 扩大，膨胀；详述',
        example: 'In dark environments, the pupils of your eyes dilate automatically to let in more light.',
        tags: ['考研词汇', '动词', '生理', '高级词汇']
      },
      {
        id: 5,
        word: 'prudent',
        meaning: 'adj. 谨慎的，明智的，有远见的',
        example: 'It\'s prudent to save a portion of your income each month for unexpected emergencies.',
        tags: ['考研词汇', '形容词', '思维', '理财']
      },
      {
        id: 6,
        word: 'exuberant',
        meaning: 'adj. 兴高采烈的，充满活力的',
        example: 'The children were exuberant on the last day of school, running and laughing without a care in the world.',
        tags: ['考研词汇', '形容词', '情感', '性格']
      },
      {
        id: 7,
        word: 'tranquil',
        meaning: 'adj. 宁静的，平静的',
        example: 'The tranquil lake at dawn reflected the mountains perfectly, creating a scene of breathtaking beauty.',
        tags: ['考研词汇', '形容词', '环境', '自然']
      },
      {
        id: 8,
        word: 'ambiguous',
        meaning: 'adj. 模棱两可的，含糊不清的',
        example: 'The politician\'s ambiguous statement left everyone wondering what the new policy actually meant.',
        tags: ['考研词汇', '形容词', '沟通', '高频词']
      },
      {
        id: 9,
        word: 'articulate',
        meaning: 'adj. 善于表达的 v. 清晰表达',
        example: 'She is an articulate speaker who can explain complex ideas in simple terms.',
        tags: ['考研词汇', '形容词', '沟通', '能力']
      },
      {
        id: 10,
        word: 'assert',
        meaning: 'v. 断言，声称；维护',
        example: 'It\'s important to assert your rights in a respectful but firm manner.',
        tags: ['考研词汇', '动词', '表达', '高频词']
      },
      {
        id: 11,
        word: 'attribute',
        meaning: 'v. 归因于 n. 属性，特征',
        example: 'He attributes his success to hard work and good fortune rather than natural talent.',
        tags: ['考研词汇', '动词', '原因', '高频词']
      },
      {
        id: 12,
        word: 'compatible',
        meaning: 'adj. 兼容的，相容的',
        example: 'The new software is compatible with most operating systems.',
        tags: ['考研词汇', '形容词', '科技', '高频词']
      },
      {
        id: 13,
        word: 'compel',
        meaning: 'v. 强迫，迫使',
        example: 'Circumstances compelled her to make a difficult decision.',
        tags: ['考研词汇', '动词', '强制', '高频词']
      },
      {
        id: 14,
        word: 'conceive',
        meaning: 'v. 构思，设想；怀孕',
        example: 'The architect conceived a daring design for the new museum.',
        tags: ['考研词汇', '动词', '思维', '高级词汇']
      },
      {
        id: 15,
        word: 'confront',
        meaning: 'v. 面对，遭遇；对抗',
        example: 'It takes courage to confront your fears instead of running away from them.',
        tags: ['考研词汇', '动词', '勇气', '高频词']
      }
    ]
  },
  {
    id: 'gre',
    name: 'GRE词汇',
    description: 'GRE考试高级词汇',
    icon: '📗',
    color: 'from-green-500 to-emerald-500',
    words: [
      {
        id: 1,
        word: 'ephemeral',
        meaning: 'adj. 短暂的，瞬息的；朝生暮死的',
        example: 'The ephemeral beauty of cherry blossoms reminds us to cherish every fleeting moment in life.',
        tags: ['GRE词汇', '形容词', '高级词汇', '自然']
      },
      {
        id: 2,
        word: 'ubiquitous',
        meaning: 'adj. 无处不在的，普遍存在的',
        example: 'Smartphones have become ubiquitous in modern society, connecting people across vast distances instantly.',
        tags: ['GRE词汇', '形容词', '科技', '高频词']
      },
      {
        id: 3,
        word: 'serendipity',
        meaning: 'n. 意外发现美好事物的机缘，幸遇',
        example: 'Finding that rare book in a small shop was pure serendipity - I hadn\'t even been looking for it.',
        tags: ['GRE词汇', '名词', '高级词汇', '情感']
      },
      {
        id: 4,
        word: 'eloquent',
        meaning: 'adj. 雄辩的，口才流利的；有说服力的',
        example: 'The lawyer delivered an eloquent closing argument that moved the entire courtroom to tears.',
        tags: ['GRE词汇', '形容词', '能力', '高级词汇']
      },
      {
        id: 5,
        word: 'paradox',
        meaning: 'n. 悖论，矛盾的人或事物',
        example: 'It\'s a paradox that the more technology connects us, the more isolated many people feel.',
        tags: ['GRE词汇', '名词', '逻辑', '高级词汇']
      },
      {
        id: 6,
        word: 'tenacious',
        meaning: 'adj. 坚韧不拔的，顽强的；执着的',
        example: 'His tenacious spirit allowed him to overcome countless obstacles on the path to success.',
        tags: ['GRE词汇', '形容词', '性格', '品质']
      },
      {
        id: 7,
        word: 'nuance',
        meaning: 'n. 细微差别，微妙之处',
        example: 'Understanding the cultural nuances of a language takes far more than just memorizing vocabulary.',
        tags: ['GRE词汇', '名词', '文化', '高级词汇']
      },
      {
        id: 8,
        word: 'candid',
        meaning: 'adj. 坦率的，直言不讳的',
        example: 'I appreciate your candid feedback - it helps me improve in ways that polite praise never could.',
        tags: ['GRE词汇', '形容词', '性格', '沟通']
      },
      {
        id: 9,
        word: 'jubilant',
        meaning: 'adj. 欢欣鼓舞的，喜气洋洋的',
        example: 'The team was jubilant after scoring the winning goal in the final seconds of the championship.',
        tags: ['GRE词汇', '形容词', '情感', '高级词汇']
      },
      {
        id: 10,
        word: 'abstruse',
        meaning: 'adj. 深奥的，难以理解的',
        example: 'The professor\'s abstruse theories were difficult for most undergraduate students to grasp.',
        tags: ['GRE词汇', '形容词', '难度', '高级词汇']
      },
      {
        id: 11,
        word: 'acrimonious',
        meaning: 'adj. 尖刻的，激烈的',
        example: 'The acrimonious debate ended with both sides refusing to compromise.',
        tags: ['GRE词汇', '形容词', '争论', '高级词汇']
      },
      {
        id: 12,
        word: 'alacrity',
        meaning: 'n. 敏捷，欣然',
        example: 'She accepted the challenging assignment with alacrity, eager to prove herself.',
        tags: ['GRE词汇', '名词', '态度', '高级词汇']
      },
      {
        id: 13,
        word: 'amalgamate',
        meaning: 'v. 合并，混合',
        example: 'The two companies decided to amalgamate to create a stronger market position.',
        tags: ['GRE词汇', '动词', '商业', '高级词汇']
      },
      {
        id: 14,
        word: 'anachronistic',
        meaning: 'adj. 时代错误的，过时的',
        example: 'The movie\'s anachronistic costumes were criticized by historical experts.',
        tags: ['GRE词汇', '形容词', '历史', '高级词汇']
      },
      {
        id: 15,
        word: 'anomaly',
        meaning: 'n. 异常，反常现象',
        example: 'Scientists were puzzled by the anomaly in the data, which didn\'t fit any known pattern.',
        tags: ['GRE词汇', '名词', '科学', '高级词汇']
      }
    ]
  },
  {
    id: 'toefl',
    name: '托福词汇',
    description: '托福考试核心词汇',
    icon: '📓',
    color: 'from-purple-500 to-violet-500',
    words: [
      {
        id: 1,
        word: 'abundant',
        meaning: 'adj. 丰富的，充裕的',
        example: 'The Amazon rainforest has an abundant variety of plant and animal species.',
        tags: ['托福词汇', '形容词', '数量', '自然']
      },
      {
        id: 2,
        word: 'accommodate',
        meaning: 'v. 容纳；适应；提供住宿',
        example: 'The new dormitory can accommodate 500 students comfortably.',
        tags: ['托福词汇', '动词', '校园', '高频词']
      },
      {
        id: 3,
        word: 'accumulate',
        meaning: 'v. 积累，积聚',
        example: 'By investing regularly, you can accumulate significant wealth over time.',
        tags: ['托福词汇', '动词', '金融', '高频词']
      },
      {
        id: 4,
        word: 'acquire',
        meaning: 'v. 获得，取得',
        example: 'Students can acquire valuable research skills through laboratory work.',
        tags: ['托福词汇', '动词', '学习', '高频词']
      },
      {
        id: 5,
        word: 'adapt',
        meaning: 'v. 适应，改编',
        example: 'International students often need time to adapt to a new culture and teaching style.',
        tags: ['托福词汇', '动词', '变化', '校园']
      },
      {
        id: 6,
        word: 'adequate',
        meaning: 'adj. 足够的，适当的',
        example: 'The university provides adequate resources for students with disabilities.',
        tags: ['托福词汇', '形容词', '数量', '校园']
      },
      {
        id: 7,
        word: 'adjacent',
        meaning: 'adj. 邻近的，毗邻的',
        example: 'The library is adjacent to the student union building.',
        tags: ['托福词汇', '形容词', '位置', '校园']
      },
      {
        id: 8,
        word: 'advocate',
        meaning: 'v. 提倡，主张 n. 拥护者',
        example: 'The professor advocates for a more interactive approach to learning.',
        tags: ['托福词汇', '动词', '观点', '高频词']
      },
      {
        id: 9,
        word: 'aesthetic',
        meaning: 'adj. 美学的，审美的',
        example: 'The new building combines functional design with aesthetic appeal.',
        tags: ['托福词汇', '形容词', '艺术', '高级词汇']
      },
      {
        id: 10,
        word: 'affordable',
        meaning: 'adj. 负担得起的',
        example: 'The college offers affordable tuition rates for in-state students.',
        tags: ['托福词汇', '形容词', '金融', '校园']
      },
      {
        id: 11,
        word: 'aggregate',
        meaning: 'n. 总数，合计 adj. 总计的',
        example: 'The aggregate number of applications increased by 15% this year.',
        tags: ['托福词汇', '名词', '数据', '高频词']
      },
      {
        id: 12,
        word: 'allegedly',
        meaning: 'adv. 据说，据称',
        example: 'The suspect allegedly stole the books from the library.',
        tags: ['托福词汇', '副词', '法律', '高频词']
      },
      {
        id: 13,
        word: 'alternative',
        meaning: 'n. 替代选择 adj. 替代的',
        example: 'There are alternative ways to fulfill the course requirements.',
        tags: ['托福词汇', '名词', '选择', '高频词']
      },
      {
        id: 14,
        word: 'ambiguous',
        meaning: 'adj. 模棱两可的，含糊的',
        example: 'The instructions were ambiguous and led to confusion among students.',
        tags: ['托福词汇', '形容词', '沟通', '高频词']
      },
      {
        id: 15,
        word: 'analogous',
        meaning: 'adj. 类似的，相似的',
        example: 'The human brain is sometimes described as analogous to a computer.',
        tags: ['托福词汇', '形容词', '比较', '高级词汇']
      }
    ]
  }
];

export const getAllLibraries = (): WordLibrary[] => libraries;

export const getLibraryById = (id: string): WordLibrary | undefined => {
  return libraries.find(lib => lib.id === id);
};

export const getAllTagsForLibrary = (libraryId: string): string[] => {
  const library = getLibraryById(libraryId);
  if (!library) return [];
  const tagSet = new Set<string>();
  library.words.forEach(word => word.tags.forEach(tag => tagSet.add(tag)));
  return Array.from(tagSet).sort();
};
