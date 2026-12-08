// 1단계 주어 & 시제 조합 데이터 (자동 문장 생성용)
export const SUBJECTS = [
  { ko: '내가', en: 'I', isThirdSingular: false },
  { ko: '너가', en: 'you', isThirdSingular: false },
  { ko: '그가', en: 'he', isThirdSingular: true },
  { ko: '그녀가', en: 'she', isThirdSingular: true },
  { ko: '우리가', en: 'we', isThirdSingular: false },
];

export const TENSES = [
  { key: 'today', ko: '오늘', en: 'today' },
  { key: 'yesterday', ko: '어제', en: 'yesterday' },
  { key: 'tomorrow', ko: '내일', en: 'tomorrow' },
];

// 1단계 뼈대 패턴 (주어 + 시제가 자동으로 결합됨)
export const LEVEL1_PATTERNS = [
  {
    id: 'l1-1',
    category: '감정·상태',
    koAction: '완전 피곤해',
    present: 'am/are/is completely exhausted',
    past: 'was/were completely exhausted',
    future: 'will be completely exhausted',
    keywords: ['exhausted', 'tired', 'drained'],
  },
  {
    id: 'l1-2',
    category: '감정·상태',
    koAction: '기분이 진짜 좋아',
    present: 'feel/feels really good',
    past: 'felt really good',
    future: 'will feel really good',
    keywords: ['feel', 'felt', 'good', 'great', 'happy'],
  },
  {
    id: 'l1-3',
    category: '감정·상태',
    koAction: '엄청 바빠',
    present: 'am/are/is super busy',
    past: 'was/were super busy',
    future: 'will be super busy',
    keywords: ['busy', 'swamped', 'hectic'],
  },
  {
    id: 'l1-4',
    category: '약속·이동',
    koAction: '10분 정도 늦어',
    present: 'am/are/is about 10 minutes late',
    past: 'was/were about 10 minutes late',
    future: 'will be about 10 minutes late',
    keywords: ['10', 'ten', 'minutes', 'late'],
  },
  {
    id: 'l1-5',
    category: '약속·이동',
    koAction: '일찍 집에 가',
    present: 'go/goes home early',
    past: 'went home early',
    future: 'will go home early',
    keywords: ['home', 'early', 'go', 'went'],
  },
  {
    id: 'l1-6',
    category: '약속·이동',
    koAction: '거기에 제시간에 도착해',
    present: 'get/gets there on time',
    past: 'got there on time',
    future: 'will get there on time',
    keywords: ['there', 'time', 'get', 'got', 'arrive'],
  },
  {
    id: 'l1-7',
    category: '일상·행동',
    koAction: '커피를 두 잔 마셔',
    present: 'drink/drinks two cups of coffee',
    past: 'drank two cups of coffee',
    future: 'will drink two cups of coffee',
    keywords: ['coffee', 'drink', 'drank', 'two', 'cups'],
  },
  {
    id: 'l1-8',
    category: '일상·행동',
    koAction: '점심을 거르고 일해',
    present: 'skip/skips lunch and work',
    past: 'skipped lunch and worked',
    future: 'will skip lunch and work',
    keywords: ['lunch', 'skip', 'skipped', 'work'],
  },
  {
    id: 'l1-9',
    category: '리액션·소통',
    koAction: '그 문제를 직접 처리해',
    present: 'take/takes care of the problem',
    past: 'took care of the problem',
    future: 'will take care of the problem',
    keywords: ['care', 'problem', 'handle', 'took', 'take'],
  },
  {
    id: 'l1-10',
    category: '리액션·소통',
    koAction: '그 약속을 깜빡 잊어버려',
    present: 'totally forget/forgets about the plan',
    past: 'totally forgot about the plan',
    future: 'might forget about the plan',
    keywords: ['forget', 'forgot', 'plan', 'mind'],
  },
];

// 2단계(실전 확장) & 3단계(원어민 뉘앙스) 문장 데이터
export const ADVANCED_SENTENCES = [
  // 2단계
  {
    id: 'l2-1',
    level: 2,
    category: '리액션·소통',
    situation: '상대방 말에 깊이 공감할 때',
    ko: '네가 무슨 말 하는지 딱 알겠어.',
    native: 'I know exactly what you mean.',
    keywords: ['know', 'see', 'get', 'mean'],
  },
  {
    id: 'l2-2',
    level: 2,
    category: '약속·이동',
    situation: '메뉴나 장소를 정할 때',
    ko: '아무거나 괜찮아, 네가 고르는 걸로 하자.',
    native: "I'm up for anything, whatever you want.",
    keywords: ['anything', 'whatever', 'up', 'good'],
  },
  {
    id: 'l2-3',
    level: 2,
    category: '감정·상태',
    situation: '컨디션이 안 좋을 때',
    ko: '요즘 잠을 제대로 못 자서 멍해.',
    native: "I feel groggy because I haven't slept well lately.",
    keywords: ['sleep', 'slept', 'tired', 'groggy', 'well'],
  },
  {
    id: 'l2-4',
    level: 2,
    category: '일상·행동',
    situation: '결정을 미룰 때',
    ko: '조금 더 생각해 보고 다시 연락줄게.',
    native: 'Let me think about it and get back to you.',
    keywords: ['think', 'about', 'back', 'let'],
  },

  // 3단계
  {
    id: 'l3-1',
    level: 3,
    category: '리액션·소통',
    situation: '실수를 가볍게 인정할 때',
    ko: '내 불찰이야, 머릿속에서 완전히 지워졌었어.',
    native: 'My bad, it completely slipped my mind.',
    keywords: ['bad', 'sorry', 'slipped', 'mind', 'forgot'],
  },
  {
    id: 'l3-2',
    level: 3,
    category: '일상·행동',
    situation: '예상과 다른 결과가 나왔을 때',
    ko: '알고 보니 우리가 같은 동네에 살고 있더라.',
    native: 'It turns out that we live in the same neighborhood.',
    keywords: ['turns', 'out', 'live', 'same', 'neighborhood'],
  },
  {
    id: 'l3-3',
    level: 3,
    category: '감정·상태',
    situation: '부담을 덜어줄 때',
    ko: '일부러 그러려던 건 아니었으니까 너무 신경 쓰지 마.',
    native: "I didn't mean to do that, so don't sweat it.",
    keywords: ['mean', 'sweat', 'worry', 'fine'],
  },
];

// 주어에 맞춰 동사 형태(be동사, 일반동사 3인칭 단수 등)를 자동 변환하는 도우미 함수
export function buildLevel1Sentence(pattern, subject, tense) {
  const rawVerb =
    pattern?.[tense?.key] ||
    pattern?.present ||
    pattern?.past ||
    pattern?.future ||
    'am/are/is okay';

  let verbPhrase = String(rawVerb);

  if (verbPhrase.includes('am/are/is')) {
    const be = subject.en === 'I' ? 'am' : subject.isThirdSingular ? 'is' : 'are';
    verbPhrase = verbPhrase.replace('am/are/is', be);
  } else if (verbPhrase.includes('was/were')) {
    const be = subject.en === 'I' || subject.isThirdSingular ? 'was' : 'were';
    verbPhrase = verbPhrase.replace('was/were', be);
  } else if (verbPhrase.includes('/')) {
    verbPhrase = verbPhrase.replace(/([a-zA-Z]+)\/([a-zA-Z]+)/g, (_, base, third) =>
      subject.isThirdSingular ? third : base
    );
  }

  const capitalizedSub = subject.en.charAt(0).toUpperCase() + subject.en.slice(1);
  const native = `${capitalizedSub} ${verbPhrase} ${tense.en}.`;

  return {
    id: `${pattern.id}-${subject.en}-${tense.key}`,
    level: 1,
    category: pattern.category || '일상·행동',
    situation: `1단계 조합 · [${tense.ko}] + [${subject.ko}]`,
    ko: `${tense.ko} ${subject.ko} ${pattern.koAction}`,
    native,
    keywords: [subject.en.toLowerCase(), tense.en, ...(pattern.keywords || [])],
    tagInfo: { subject: subject.ko, tense: tense.ko },
  };
}