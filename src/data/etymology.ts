export interface Morpheme {
  text: string;
  meaning: string;
  type: 'prefix' | 'suffix' | 'root';
  color: string;
}

export interface ParsedWord {
  parts: Morpheme[];
  original: string;
}

export const prefixes: Omit<Morpheme, 'type'>[] = [
  { text: 'un-', meaning: '不，否定', color: 'text-red-400' },
  { text: 're-', meaning: '再，重新', color: 'text-orange-400' },
  { text: 'pre-', meaning: '前，预先', color: 'text-amber-400' },
  { text: 'dis-', meaning: '不，否定，分离', color: 'text-yellow-400' },
  { text: 'in-', meaning: '不，向内', color: 'text-lime-400' },
  { text: 'im-', meaning: '不，向内', color: 'text-green-400' },
  { text: 'en-', meaning: '使…成为', color: 'text-emerald-400' },
  { text: 'ex-', meaning: '出，外', color: 'text-teal-400' },
  { text: 'de-', meaning: '向下，去除', color: 'text-cyan-400' },
  { text: 'sub-', meaning: '在…下面，次级', color: 'text-sky-400' },
  { text: 'super-', meaning: '超级，在…上面', color: 'text-blue-400' },
  { text: 'inter-', meaning: '在…之间，相互', color: 'text-indigo-400' },
  { text: 'trans-', meaning: '穿过，转变', color: 'text-violet-400' },
  { text: 'anti-', meaning: '反对，对抗', color: 'text-purple-400' },
  { text: 'pro-', meaning: '向前，支持', color: 'text-fuchsia-400' },
  { text: 'mis-', meaning: '错误，坏', color: 'text-pink-400' },
  { text: 'over-', meaning: '过度，在…之上', color: 'text-rose-400' },
  { text: 'under-', meaning: '在…之下，不足', color: 'text-red-300' },
  { text: 'out-', meaning: '超过，外', color: 'text-orange-300' },
  { text: 'co-', meaning: '共同', color: 'text-amber-300' },
  { text: 'con-', meaning: '共同，一起', color: 'text-yellow-300' },
  { text: 'com-', meaning: '共同，一起', color: 'text-lime-300' },
  { text: 'ac-', meaning: '朝向，加强', color: 'text-green-300' },
  { text: 'ad-', meaning: '朝向，加强', color: 'text-emerald-300' },
  { text: 'ab-', meaning: '离开，偏离', color: 'text-teal-300' },
  { text: 'bi-', meaning: '二，双', color: 'text-cyan-300' },
  { text: 'tri-', meaning: '三', color: 'text-sky-300' },
  { text: 'multi-', meaning: '多', color: 'text-blue-300' },
  { text: 'uni-', meaning: '一，单一', color: 'text-indigo-300' },
  { text: 'semi-', meaning: '半', color: 'text-violet-300' },
];

export const suffixes: Omit<Morpheme, 'type'>[] = [
  { text: '-able', meaning: '能…的，可…的', color: 'text-red-400' },
  { text: '-ible', meaning: '能…的，可…的', color: 'text-orange-400' },
  { text: '-tion', meaning: '行为，状态（名词）', color: 'text-amber-400' },
  { text: '-sion', meaning: '行为，状态（名词）', color: 'text-yellow-400' },
  { text: '-ness', meaning: '性质，状态（名词）', color: 'text-lime-400' },
  { text: '-ment', meaning: '行为，结果（名词）', color: 'text-green-400' },
  { text: '-ful', meaning: '充满…的', color: 'text-emerald-400' },
  { text: '-less', meaning: '没有…的', color: 'text-teal-400' },
  { text: '-ly', meaning: '…地（副词）', color: 'text-cyan-400' },
  { text: '-ize', meaning: '使…化（动词）', color: 'text-sky-400' },
  { text: '-ise', meaning: '使…化（动词）', color: 'text-blue-400' },
  { text: '-ous', meaning: '具有…性质的', color: 'text-indigo-400' },
  { text: '-ious', meaning: '具有…性质的', color: 'text-violet-400' },
  { text: '-al', meaning: '…的（形容词）', color: 'text-purple-400' },
  { text: '-ial', meaning: '…的（形容词）', color: 'text-fuchsia-400' },
  { text: '-ive', meaning: '有…性质的', color: 'text-pink-400' },
  { text: '-er', meaning: '做…的人，比较级', color: 'text-rose-400' },
  { text: '-or', meaning: '做…的人/物', color: 'text-red-300' },
  { text: '-ist', meaning: '…主义者，专家', color: 'text-orange-300' },
  { text: '-ism', meaning: '…主义，学说', color: 'text-amber-300' },
  { text: '-ity', meaning: '性质，状态（名词）', color: 'text-yellow-300' },
  { text: '-ty', meaning: '性质，状态（名词）', color: 'text-lime-300' },
  { text: '-ship', meaning: '身份，关系', color: 'text-green-300' },
  { text: '-hood', meaning: '身份，状态', color: 'text-emerald-300' },
  { text: '-dom', meaning: '领域，状态', color: 'text-teal-300' },
  { text: '-ward', meaning: '向…方向', color: 'text-cyan-300' },
  { text: '-wards', meaning: '向…方向', color: 'text-sky-300' },
  { text: '-en', meaning: '使…（动词）', color: 'text-blue-300' },
  { text: '-ate', meaning: '使…（动词）', color: 'text-indigo-300' },
  { text: '-ance', meaning: '行为，状态（名词）', color: 'text-violet-300' },
  { text: '-ence', meaning: '行为，状态（名词）', color: 'text-purple-300' },
  { text: '-ant', meaning: '…的，…者', color: 'text-fuchsia-300' },
  { text: '-ent', meaning: '…的，…者', color: 'text-pink-300' },
];

export const roots: Omit<Morpheme, 'type'>[] = [
  { text: 'ject', meaning: '投，掷', color: 'text-amber-400' },
  { text: 'dict', meaning: '说，言', color: 'text-yellow-400' },
  { text: 'duc', meaning: '引导，带领', color: 'text-lime-400' },
  { text: 'duct', meaning: '引导，带领', color: 'text-green-400' },
  { text: 'port', meaning: '携带，运送', color: 'text-emerald-400' },
  { text: 'scrib', meaning: '写', color: 'text-teal-400' },
  { text: 'script', meaning: '写', color: 'text-cyan-400' },
  { text: 'spec', meaning: '看', color: 'text-sky-400' },
  { text: 'spect', meaning: '看', color: 'text-blue-400' },
  { text: 'struct', meaning: '建造', color: 'text-indigo-400' },
  { text: 'vert', meaning: '转', color: 'text-violet-400' },
  { text: 'vers', meaning: '转', color: 'text-purple-400' },
  { text: 'mit', meaning: '送，发', color: 'text-fuchsia-400' },
  { text: 'miss', meaning: '送，发', color: 'text-pink-400' },
  { text: 'tract', meaning: '拉，拖', color: 'text-rose-400' },
  { text: 'form', meaning: '形状，形成', color: 'text-red-300' },
  { text: 'vis', meaning: '看', color: 'text-orange-300' },
  { text: 'vid', meaning: '看', color: 'text-amber-300' },
  { text: 'aud', meaning: '听', color: 'text-yellow-300' },
  { text: 'cred', meaning: '相信', color: 'text-lime-300' },
  { text: 'fac', meaning: '做，制作', color: 'text-green-300' },
  { text: 'fact', meaning: '做，制作', color: 'text-emerald-300' },
  { text: 'fer', meaning: '带来，携带', color: 'text-teal-300' },
  { text: 'graph', meaning: '写，画', color: 'text-cyan-300' },
  { text: 'log', meaning: '说，学科', color: 'text-sky-300' },
  { text: 'logy', meaning: '学科，学说', color: 'text-blue-300' },
  { text: 'man', meaning: '手', color: 'text-indigo-300' },
  { text: 'manu', meaning: '手', color: 'text-violet-300' },
  { text: 'ped', meaning: '脚', color: 'text-purple-300' },
  { text: 'pod', meaning: '脚', color: 'text-fuchsia-300' },
  { text: 'pos', meaning: '放置', color: 'text-pink-300' },
  { text: 'pon', meaning: '放置', color: 'text-rose-300' },
  { text: 'sens', meaning: '感觉', color: 'text-red-200' },
  { text: 'sent', meaning: '感觉', color: 'text-orange-200' },
  { text: 'tend', meaning: '伸展', color: 'text-amber-200' },
  { text: 'tens', meaning: '伸展', color: 'text-yellow-200' },
  { text: 'vac', meaning: '空', color: 'text-lime-200' },
  { text: 'ven', meaning: '来', color: 'text-green-200' },
  { text: 'vent', meaning: '来', color: 'text-emerald-200' },
  { text: 'voc', meaning: '声音，叫', color: 'text-teal-200' },
  { text: 'vok', meaning: '声音，叫', color: 'text-cyan-200' },
  { text: 'rupt', meaning: '断裂', color: 'text-sky-200' },
  { text: 'pend', meaning: '悬挂，称量', color: 'text-blue-200' },
  { text: 'pens', meaning: '悬挂，称量', color: 'text-indigo-200' },
  { text: 'flict', meaning: '打击', color: 'text-violet-200' },
  { text: 'frag', meaning: '破碎', color: 'text-purple-200' },
  { text: 'fract', meaning: '破碎', color: 'text-fuchsia-200' },
  { text: 'mem', meaning: '记忆', color: 'text-pink-200' },
  { text: 'mor', meaning: '记忆', color: 'text-rose-200' },
  { text: 'mot', meaning: '移动', color: 'text-red-200' },
  { text: 'mov', meaning: '移动', color: 'text-orange-200' },
  { text: 'nat', meaning: '出生，天生', color: 'text-amber-200' },
  { text: 'nov', meaning: '新的', color: 'text-yellow-200' },
  { text: 'plic', meaning: '折叠', color: 'text-lime-200' },
  { text: 'plex', meaning: '折叠', color: 'text-green-200' },
  { text: 'rect', meaning: '直的，正确', color: 'text-emerald-200' },
  { text: 'reg', meaning: '统治，规则', color: 'text-teal-200' },
  { text: 'sci', meaning: '知道', color: 'text-cyan-200' },
  { text: 'sequ', meaning: '跟随', color: 'text-sky-200' },
  { text: 'secut', meaning: '跟随', color: 'text-blue-200' },
  { text: 'sign', meaning: '标记，信号', color: 'text-indigo-200' },
  { text: 'simil', meaning: '相似', color: 'text-violet-200' },
  { text: 'sist', meaning: '站立', color: 'text-purple-200' },
  { text: 'stat', meaning: '站立', color: 'text-fuchsia-200' },
  { text: 'solu', meaning: '松开，解开', color: 'text-pink-200' },
  { text: 'solv', meaning: '松开，解开', color: 'text-rose-200' },
  { text: 'tain', meaning: '保持，握住', color: 'text-red-200' },
  { text: 'ten', meaning: '保持，握住', color: 'text-orange-200' },
  { text: 'terr', meaning: '土地', color: 'text-amber-200' },
  { text: 'test', meaning: '证明，测试', color: 'text-yellow-200' },
  { text: 'text', meaning: '编织', color: 'text-lime-200' },
  { text: 'uni', meaning: '一', color: 'text-green-200' },
  { text: 'val', meaning: '价值，强壮', color: 'text-emerald-200' },
  { text: 'viv', meaning: '生活', color: 'text-teal-200' },
  { text: 'vit', meaning: '生活', color: 'text-cyan-200' },
];

export const parseWordAdvanced = (word: string): ParsedWord => {
  const lowerWord = word.toLowerCase();
  const parts: Morpheme[] = [];
  
  let remaining = lowerWord;
  
  const sortedPrefixes = [...prefixes].sort((a, b) => 
    b.text.replace(/-/g, '').length - a.text.replace(/-/g, '').length
  );
  
  for (const prefix of sortedPrefixes) {
    const cleanPrefix = prefix.text.replace(/-/g, '');
    if (remaining.startsWith(cleanPrefix)) {
      const afterPrefix = remaining.slice(cleanPrefix.length);
      if (afterPrefix.length >= 2) {
        parts.push({ ...prefix, type: 'prefix' });
        remaining = afterPrefix;
        break;
      }
    }
  }

  const suffixList: Morpheme[] = [];
  let tempRemaining = remaining;
  const sortedSuffixes = [...suffixes].sort((a, b) => 
    b.text.replace(/-/g, '').length - a.text.replace(/-/g, '').length
  );
  
  for (const suffix of sortedSuffixes) {
    const cleanSuffix = suffix.text.replace(/-/g, '');
    if (tempRemaining.endsWith(cleanSuffix)) {
      const beforeSuffix = tempRemaining.slice(0, -cleanSuffix.length);
      if (beforeSuffix.length >= 2) {
        suffixList.unshift({ ...suffix, type: 'suffix' });
        tempRemaining = beforeSuffix;
      }
    }
  }
  remaining = tempRemaining;

  let foundRoot = false;
  const sortedRoots = [...roots].sort((a, b) => b.text.length - a.text.length);
  
  for (const root of sortedRoots) {
    if (remaining === root.text) {
      parts.push({ ...root, type: 'root' });
      remaining = '';
      foundRoot = true;
      break;
    }
    
    const idx = remaining.indexOf(root.text);
    if (idx !== -1) {
      if (idx > 0) {
        const beforeRoot = remaining.slice(0, idx);
        if (beforeRoot.length > 0) {
          parts.push({
            text: beforeRoot,
            meaning: '词根',
            type: 'root',
            color: 'text-accent-400'
          });
        }
      }
      parts.push({ ...root, type: 'root' });
      const afterRoot = remaining.slice(idx + root.text.length);
      if (afterRoot.length > 0 && suffixList.length === 0) {
        parts.push({
          text: afterRoot,
          meaning: '词根',
          type: 'root',
          color: 'text-accent-400'
        });
      }
      remaining = '';
      foundRoot = true;
      break;
    }
  }

  if (!foundRoot && remaining.length > 0) {
    parts.push({
      text: remaining,
      meaning: '核心词根',
      type: 'root',
      color: 'text-accent-400'
    });
  }

  parts.push(...suffixList);

  return {
    parts: parts.length > 0 ? parts : [{
      text: word,
      meaning: '核心词汇',
      type: 'root',
      color: 'text-accent-400'
    }],
    original: word
  };
};

export const getMorphemeTypeLabel = (type: string): string => {
  switch (type) {
    case 'prefix': return '前缀';
    case 'suffix': return '后缀';
    case 'root': return '词根';
    default: return '';
  }
};
