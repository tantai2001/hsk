import vocab500 from '../data/vocab500.json';

export const STAGE_SIZE = 10;
export const TOTAL_STAGES = Math.ceil(vocab500.length / STAGE_SIZE); // 50 stages = 500 words
export const SRS_OVERDUE_LOCK_THRESHOLD = 8;
export const OFFICIAL_EXAM_MILESTONES = [20, 40, 60, 80, 100, 100, 100, 150, 200, 250, 300, 400, 500];

export const LS_SAIYAN_PROGRESS_KEY = 'hsk1_saiyan_progress_v1';
export const LS_SAIYAN_SETTINGS_KEY = 'hsk1_saiyan_settings_v1';

// SRS intervals in hours: 4h, 1d, 3d, 7d, 14d, 30d
const SRS_INTERVAL_HOURS = [4, 24, 72, 168, 336, 720];

export const SAIYAN_RANKS = [
  {
    id: 'base',
    minWords: 0,
    title: 'Hoàng Tử Saiyan (Base)',
    badge: 'BASE',
    shortLabel: 'Base',
    image: 'vegeta-base.jpg',
    powerBase: 18000,
    color: '#60A5FA',
    auraGlow: '#2563EB',
    transformQuote: 'Khởi động Phòng Trọng Lực! 100 từ đầu tiên để thức tỉnh Super Saiyan!',
  },
  {
    id: 'ssj',
    minWords: 100,
    title: 'Super Saiyan',
    badge: 'SSJ',
    shortLabel: 'SSJ',
    image: 'vegeta-3d.jpg',
    powerBase: 150000,
    color: '#FACC15',
    auraGlow: '#FACC15',
    transformQuote: 'ĐÃ THỨC TỈNH SUPER SAIYAN! 100 từ rồi — mở khóa Đề Thi HSK 1 Thật #1 ngay!',
  },
  {
    id: 'ssg',
    minWords: 200,
    title: 'Super Saiyan God',
    badge: 'SSG',
    shortLabel: 'SSG',
    image: 'vegeta-ssg.jpg',
    powerBase: 1200000,
    color: '#FB7185',
    auraGlow: '#EF4444',
    transformQuote: 'NGỌN LỬA THẦN THÁNH! 200 từ HSK 1 — cảnh giới Super Saiyan God đã mở!',
  },
  {
    id: 'ssb',
    minWords: 300,
    title: 'Super Saiyan Blue',
    badge: 'SSB',
    shortLabel: 'SSB',
    image: 'vegeta-ssb.jpg',
    powerBase: 5500000,
    color: '#22D3EE',
    auraGlow: '#06B6D4',
    transformQuote: 'SUPER SAIYAN BLUE! 300 từ — kiểm soát Ki hoàn hảo, không gì cản nổi ngươi!',
  },
  {
    id: 'ssbe',
    minWords: 400,
    title: 'Super Saiyan Blue Evolved',
    badge: 'SSBE',
    shortLabel: 'SSBE',
    image: 'vegeta-ssbe.jpg',
    powerBase: 18000000,
    color: '#3B82F6',
    auraGlow: '#1D4ED8',
    transformQuote: 'VƯỢT QUA GIỚI HẠN CỦA CHÍNH MÌNH! 400 từ — Chỉ còn 100 từ cuối tới ULTRA EGO!',
  },
  {
    id: 'ultra_ego',
    minWords: 500,
    title: 'ULTRA EGO • Thần Hủy Diệt',
    badge: 'ULTRA EGO',
    shortLabel: 'Ultra Ego',
    image: 'vegeta-ultra-ego.jpg',
    powerBase: 99999999,
    color: '#C084FC',
    auraGlow: '#A855F7',
    transformQuote: 'BẢN NĂNG TỐI THƯỢNG — ULTRA EGO! 500/500 TỪ HSK 1 ĐÃ BỊ HỦY DIỆT HOÀN TOÀN!',
  },
];

export const CHAPTERS = [
  { id: 0, title: 'Chương 1: Khởi Động Trọng Lực 10G', range: [0, 9], targetWords: 100, unlockText: 'Mở khóa Đề HSK 1 Chuẩn #1' },
  { id: 1, title: 'Chương 2: Phòng Tập 50G', range: [10, 19], targetWords: 200, unlockText: 'Tích lũy lên 200 từ cốt lõi' },
  { id: 2, title: 'Chương 3: Đột Phá 100G', range: [20, 29], targetWords: 300, unlockText: 'Mở khóa Đề HSK 1 Chuẩn #2 (mốc 250 từ)' },
  { id: 3, title: 'Chương 4: Cơn Thịnh Nộ Super Saiyan', range: [30, 39], targetWords: 400, unlockText: 'Mở khóa Đề HSK 1 Chuẩn #3 (mốc 400 từ)' },
  { id: 4, title: 'Chương 5: Final Flash — Chinh Phục 500 Từ', range: [40, 49], targetWords: 500, unlockText: 'Hoàn tất 100% HSK 1 Master' },
];

export function getAllVocab() {
  return vocab500;
}

export function getStageWords(stageIndex) {
  const start = stageIndex * STAGE_SIZE;
  return vocab500.slice(start, start + STAGE_SIZE);
}

export function getCumulativeWords(maxStageIndex) {
  const end = Math.min(vocab500.length, (maxStageIndex + 1) * STAGE_SIZE);
  return vocab500.slice(0, end);
}

export function getSaiyanRank(masteredCount) {
  let current = SAIYAN_RANKS[0];
  let currentIdx = 0;
  for (let i = 0; i < SAIYAN_RANKS.length; i++) {
    if (masteredCount >= SAIYAN_RANKS[i].minWords) {
      current = SAIYAN_RANKS[i];
      currentIdx = i;
    }
  }
  const nextRank = SAIYAN_RANKS[currentIdx + 1] || null;
  const powerLevel = current.powerBase + masteredCount * 420;
  return {
    ...current,
    rankIndex: currentIdx,
    powerLevel,
    nextRank,
    wordsToNext: nextRank ? Math.max(0, nextRank.minWords - masteredCount) : 0,
  };
}

/**
 * Normalize pinyin for tone-insensitive matching:
 * "Běijīng" -> "beijing", "bú kèqi" -> "bukeqi", "nǚ'ér" -> "nver" or "nuer"
 */
export function normalizePinyin(str = '') {
  return str
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/g, 'v')
    .replace(/[^a-z0-9]/g, '');
}

export function isPinyinMatch(input, targetPinyin, targetHanzi) {
  const cleanInput = (input || '').trim();
  if (!cleanInput) return false;
  if (cleanInput === targetHanzi) return true;

  const normIn = normalizePinyin(cleanInput);
  const normTarget = normalizePinyin(targetPinyin);
  if (!normIn) return false;
  if (normIn === normTarget) return true;

  // Also accept 'u' in place of 'v' for ü
  const altTarget = normTarget.replace(/v/g, 'u');
  const altIn = normIn.replace(/v/g, 'u');
  return altIn === altTarget;
}

// Deterministic seeded shuffle
function seededRandom(seedStr) {
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffleWithSeed(arr, seedStr) {
  const copy = [...arr];
  const rand = seededRandom(String(seedStr));
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Curated examples for core early words + smart grammatical builder for all 500 words
const CURATED_EXAMPLES = {
  爱: { zh: '我爱学汉语。', py: 'Wǒ ài xué Hànyǔ.', vi: 'Tôi yêu học tiếng Trung.', tiles: ['我', '爱', '学', '汉语。'] },
  爱好: { zh: '我的爱好是看书。', py: 'Wǒ de àihào shì kànshū.', vi: 'Sở thích của tôi là đọc sách.', tiles: ['我的', '爱好', '是', '看书。'] },
  八: { zh: '现在八点了。', py: 'Xiànzài bā diǎn le.', vi: 'Bây giờ là 8 giờ rồi.', tiles: ['现在', '八点', '了。'] },
  爸爸: { zh: '我爸爸在家。', py: 'Wǒ bàba zài jiā.', vi: 'Bố tôi đang ở nhà.', tiles: ['我', '爸爸', '在', '家。'] },
  吧: { zh: '我们走吧！', py: 'Wǒmen zǒu ba!', vi: 'Chúng ta đi thôi nào!', tiles: ['我们', '走', '吧！'] },
  白: { zh: '我喜欢白色的衣服。', py: 'Wǒ xǐhuan báisè de yīfu.', vi: 'Tôi thích quần áo màu trắng.', tiles: ['我', '喜欢', '白色的', '衣服。'] },
  白天: { zh: '我白天上班。', py: 'Wǒ báitiān shàngbān.', vi: 'Ban ngày tôi đi làm.', tiles: ['我', '白天', '上班。'] },
  百: { zh: '这本书一百块。', py: 'Zhè běn shū yìbǎi kuài.', vi: 'Quyển sách này 100 tệ.', tiles: ['这本书', '一百', '块。'] },
  班: { zh: '我们班有十个人。', py: 'Wǒmen bān yǒu shí ge rén.', vi: 'Lớp chúng tôi có 10 người.', tiles: ['我们班', '有', '十个人。'] },
  半: { zh: '现在八点半。', py: 'Xiànzài bā diǎn bàn.', vi: 'Bây giờ là 8 giờ rưỡi.', tiles: ['现在', '八点', '半。'] },
  帮: { zh: '请你帮我一下。', py: 'Qǐng nǐ bāng wǒ yíxià.', vi: 'Làm ơn giúp tôi một chút.', tiles: ['请你', '帮', '我', '一下。'] },
  帮忙: { zh: '谢谢你帮忙！', py: 'Xièxie nǐ bāngmáng!', vi: 'Cảm ơn bạn đã giúp đỡ!', tiles: ['谢谢', '你', '帮忙！'] },
  包子: { zh: '我早上吃包子。', py: 'Wǒ zǎoshang chī bāozi.', vi: 'Buổi sáng tôi ăn bánh bao.', tiles: ['我', '早上', '吃', '包子。'] },
  杯子: { zh: '桌子上有一个杯子。', py: 'Zhuōzi shàng yǒu yí ge bēizi.', vi: 'Trên bàn có một cái cốc.', tiles: ['桌子上', '有', '一个', '杯子。'] },
  北京: { zh: '我想去北京玩。', py: 'Wǒ xiǎng qù Běijīng wán.', vi: 'Tôi muốn đi Bắc Kinh chơi.', tiles: ['我', '想去', '北京', '玩。'] },
  不客气: { zh: '不客气，应该的。', py: 'Bú kèqi, yīnggāi de.', vi: 'Không có gì, việc nên làm mà.', tiles: ['不客气，', '应该', '的。'] },
  菜: { zh: '这个菜很好吃。', py: 'Zhège cài hěn hǎochī.', vi: 'Món ăn này rất ngon.', tiles: ['这个', '菜', '很', '好吃。'] },
  茶: { zh: '请喝一杯茶。', py: 'Qǐng hē yì bēi chá.', vi: 'Mời uống một tách trà.', tiles: ['请', '喝', '一杯', '茶。'] },
  吃: { zh: '你想吃什么？', py: 'Nǐ xiǎng chī shénme?', vi: 'Bạn muốn ăn gì?', tiles: ['你', '想', '吃', '什么？'] },
  吃饭: { zh: '我们一起吃饭吧。', py: 'Wǒmen yìqǐ chīfàn ba.', vi: 'Chúng ta cùng ăn cơm nhé.', tiles: ['我们', '一起', '吃饭', '吧。'] },
};

export function buildWordExample(word) {
  if (CURATED_EXAMPLES[word.hanzi]) {
    return CURATED_EXAMPLES[word.hanzi];
  }

  const pos = (word.pos || '').toLowerCase();
  const shortVi = word.vi.split(/[;,]/)[0].trim().toLowerCase();

  if (pos.includes('động từ')) {
    return {
      zh: `我今天想${word.hanzi}。`,
      py: `Wǒ jīntiān xiǎng ${word.pinyin}.`,
      vi: `Hôm nay tôi muốn ${shortVi}.`,
      tiles: ['我', '今天', '想', `${word.hanzi}。`],
    };
  }
  if (pos.includes('tính từ')) {
    return {
      zh: `这个很${word.hanzi}。`,
      py: `Zhège hěn ${word.pinyin}.`,
      vi: `Cái này rất ${shortVi}.`,
      tiles: ['这个', '很', `${word.hanzi}。`],
    };
  }
  if (pos.includes('số từ')) {
    return {
      zh: `我有${word.hanzi}个。`,
      py: `Wǒ yǒu ${word.pinyin} ge.`,
      vi: `Tôi có ${shortVi} cái.`,
      tiles: ['我', '有', word.hanzi, '个。'],
    };
  }
  if (pos.includes('lượng từ')) {
    return {
      zh: `我要一${word.hanzi}。`,
      py: `Wǒ yào yì ${word.pinyin}.`,
      vi: `Tôi muốn một ${shortVi}.`,
      tiles: ['我', '要', '一', `${word.hanzi}。`],
    };
  }
  if (pos.includes('danh từ')) {
    return {
      zh: `这是我的${word.hanzi}。`,
      py: `Zhè shì wǒ de ${word.pinyin}.`,
      vi: `Đây là ${shortVi} của tôi.`,
      tiles: ['这是', '我的', `${word.hanzi}。`],
    };
  }
  if (pos.includes('đại từ')) {
    return {
      zh: `${word.hanzi}很好。`,
      py: `${word.pinyin} hěn hǎo.`,
      vi: `${word.vi.split(/[;,]/)[0].trim()} rất tốt.`,
      tiles: [word.hanzi, '很', '好。'],
    };
  }
  return {
    zh: `请用“${word.hanzi}”造句。`,
    py: `Qǐng yòng "${word.pinyin}" zàojù.`,
    vi: `Hãy ghi nhớ từ "${word.hanzi}" (${shortVi}).`,
    tiles: ['请用', word.hanzi, '造句。'],
  };
}

// SRS helpers
export function updateWordSRS(prevEntry, isCorrect, now = Date.now()) {
  const prev = prevEntry || { status: 'new', streak: 0, wrongCount: 0, nextReviewAt: 0, lastReviewedAt: 0 };
  if (isCorrect) {
    const nextStreak = prev.streak + 1;
    const hours = SRS_INTERVAL_HOURS[Math.min(nextStreak - 1, SRS_INTERVAL_HOURS.length - 1)];
    return {
      status: 'mastered',
      streak: nextStreak,
      wrongCount: Math.max(0, (prev.wrongCount || 0) - 1),
      lastReviewedAt: now,
      nextReviewAt: now + hours * 3600 * 1000,
    };
  }
  return {
    status: 'learning',
    streak: 0,
    wrongCount: (prev.wrongCount || 0) + 1,
    lastReviewedAt: now,
    nextReviewAt: now + 2 * 3600 * 1000, // review again soon
  };
}

export function getOverdueWords(wordProgress, now = Date.now()) {
  const overdue = [];
  for (const w of vocab500) {
    const p = wordProgress[w.stt];
    if (p && p.lastReviewedAt > 0 && p.nextReviewAt > 0 && p.nextReviewAt <= now) {
      overdue.push({ ...w, progress: p });
    }
  }
  // Most wrong & most overdue first
  overdue.sort((a, b) => {
    if (b.progress.wrongCount !== a.progress.wrongCount) {
      return b.progress.wrongCount - a.progress.wrongCount;
    }
    return a.progress.nextReviewAt - b.progress.nextReviewAt;
  });
  return overdue;
}

export function getMasteredCount(wordProgress) {
  return Object.values(wordProgress).filter((p) => p && p.status === 'mastered').length;
}

export function getWeakWords(wordProgress, limit = 15) {
  return vocab500
    .filter((w) => wordProgress[w.stt]?.wrongCount > 0)
    .sort((a, b) => (wordProgress[b.stt]?.wrongCount || 0) - (wordProgress[a.stt]?.wrongCount || 0))
    .slice(0, limit);
}

/**
 * Pick 3 distractors from pool (excluding target)
 */
function pickDistractors(target, pool, seedStr, count = 3) {
  const candidates = pool.filter((w) => w.stt !== target.stt && w.vi !== target.vi);
  const source = candidates.length >= count ? candidates : vocab500.filter((w) => w.stt !== target.stt);
  return shuffleWithSeed(source, seedStr).slice(0, count);
}

/**
 * Generate Mastery Gate Quiz for a stage:
 * - All 10 words of current stage
 * - Plus 20-30% (2-3 words) from earlier stages (prioritizing weak/overdue words)
 */
export function generateGateQuiz(stageIndex, wordProgress, seed = Date.now()) {
  const stageWords = getStageWords(stageIndex);
  const poolForDistractors = stageIndex >= 1 ? getCumulativeWords(stageIndex) : vocab500.slice(0, 30);

  let reviewWords = [];
  if (stageIndex > 0) {
    const earlierWords = vocab500.slice(0, stageIndex * STAGE_SIZE);
    const now = Date.now();
    const recentCooldownMs = 15 * 60 * 1000;

    // Rank earlier words by: (1) not just reviewed, (2) wrongCount, (3) longest time since last review / earliest due
    const prioritized = [...earlierWords].sort((a, b) => {
      const pa = wordProgress[a.stt] || { wrongCount: 0, nextReviewAt: 0, lastReviewedAt: 0 };
      const pb = wordProgress[b.stt] || { wrongCount: 0, nextReviewAt: 0, lastReviewedAt: 0 };

      const aRecent = pa.lastReviewedAt && now - pa.lastReviewedAt < recentCooldownMs ? 1 : 0;
      const bRecent = pb.lastReviewedAt && now - pb.lastReviewedAt < recentCooldownMs ? 1 : 0;
      if (aRecent !== bRecent) return aRecent - bRecent;

      if ((pb.wrongCount || 0) !== (pa.wrongCount || 0)) {
        return (pb.wrongCount || 0) - (pa.wrongCount || 0);
      }

      const lastDiff = (pa.lastReviewedAt || 0) - (pb.lastReviewedAt || 0);
      if (lastDiff !== 0) return lastDiff;

      return (pa.nextReviewAt || 0) - (pb.nextReviewAt || 0);
    });

    const reviewCount = Math.min(3, Math.max(2, Math.round(stageWords.length * 0.25)));
    const poolSize = Math.min(prioritized.length, Math.max(reviewCount * 3, 9));
    const candidatePool = prioritized.slice(0, poolSize);
    reviewWords = shuffleWithSeed(candidatePool, `${seed}-srs-pool-${stageIndex}`).slice(0, reviewCount);
  }

  const combined = [
    ...stageWords.map((w) => ({ word: w, isReview: false })),
    ...reviewWords.map((w) => ({ word: w, isReview: true })),
  ];

  const types = ['listen_meaning', 'hanzi_meaning', 'meaning_pinyin'];

  const questions = combined.map(({ word, isReview }, idx) => {
    const qType = types[idx % types.length];
    const distractors = pickDistractors(word, poolForDistractors, `${seed}-gate-${word.stt}`);
    const options = shuffleWithSeed([word, ...distractors], `${seed}-opts-${word.stt}`);

    return {
      id: `gate-${stageIndex}-${word.stt}-${idx}`,
      word,
      isReview,
      type: qType,
      options: options.map((o) => ({
        stt: o.stt,
        hanzi: o.hanzi,
        pinyin: o.pinyin,
        vi: o.vi,
      })),
      correctStt: word.stt,
    };
  });

  return shuffleWithSeed(questions, `${seed}-gate-order-${stageIndex}`);
}

/**
 * Generate Quick SRS Review Quiz (up to 10 overdue/weak words)
 */
export function generateSRSQuiz(words, seed = Date.now()) {
  const batch = words.slice(0, 10);
  const types = ['hanzi_meaning', 'listen_meaning', 'meaning_pinyin'];
  return batch.map((word, idx) => {
    const distractors = pickDistractors(word, vocab500.slice(0, Math.max(40, word.stt + 20)), `${seed}-srs-${word.stt}`);
    const options = shuffleWithSeed([word, ...distractors], `${seed}-srs-opts-${word.stt}`);
    return {
      id: `srs-${word.stt}-${idx}`,
      word,
      isReview: true,
      type: types[idx % types.length],
      options: options.map((o) => ({ stt: o.stt, hanzi: o.hanzi, pinyin: o.pinyin, vi: o.vi })),
      correctStt: word.stt,
    };
  });
}

/**
 * Generate Cumulative 4-Skill Mini-Test strictly using words unlocked up to `stageIndex`
 */
export function generateMiniExam4Skills(stageIndex, seed = Date.now()) {
  const unlocked = getCumulativeWords(stageIndex);
  const currentStageWords = getStageWords(stageIndex);
  // Blend current stage words + earlier unlocked words
  const earlierPool = unlocked.filter((w) => w.stt <= stageIndex * STAGE_SIZE);
  const mixedPool = shuffleWithSeed(
    [...currentStageWords, ...shuffleWithSeed(earlierPool, `${seed}-earlier`).slice(0, 8)],
    `${seed}-mini`
  );

  // 1. Listening (4 questions): Hear word/example -> choose right meaning
  const listening = mixedPool.slice(0, 4).map((word, i) => {
    const ex = buildWordExample(word);
    const distractors = pickDistractors(word, unlocked, `${seed}-l-${i}`);
    const opts = shuffleWithSeed([word, ...distractors], `${seed}-lopt-${i}`);
    return {
      id: `ml-${stageIndex}-${i}`,
      word,
      audioText: i % 2 === 0 ? word.hanzi : ex.zh,
      pinyin: i % 2 === 0 ? word.pinyin : ex.py,
      transcript: i % 2 === 0 ? `${word.hanzi} (${word.pinyin})` : `${ex.zh} (${ex.py})`,
      prompt: i % 2 === 0 ? 'Nghe từ vựng và chọn nghĩa tiếng Việt đúng:' : 'Nghe câu ngắn chứa từ đã học và chọn từ khóa chính:',
      options: opts.map((o) => ({ stt: o.stt, label: `${o.vi}`, sub: `${o.hanzi} • ${o.pinyin}` })),
      correctStt: word.stt,
    };
  });

  // 2. Reading (4 questions): 2 True/False + 2 Hanzi comprehension
  const readingWords = shuffleWithSeed(mixedPool, `${seed}-read`).slice(0, 4);
  const reading = readingWords.map((word, i) => {
    const ex = buildWordExample(word);
    if (i < 2) {
      const isTrue = (i + stageIndex) % 2 === 0;
      const fakeWord = pickDistractors(word, unlocked, `${seed}-rtf-${i}`, 1)[0];
      const shownVi = isTrue ? word.vi : fakeWord.vi;
      return {
        id: `mr-${stageIndex}-${i}`,
        format: 'tf',
        word,
        hanzi: word.hanzi,
        pinyin: word.pinyin,
        statement: shownVi,
        example: ex,
        correctBool: isTrue,
      };
    }
    const distractors = pickDistractors(word, unlocked, `${seed}-rmc-${i}`);
    const opts = shuffleWithSeed([word, ...distractors], `${seed}-rmcopt-${i}`);
    return {
      id: `mr-${stageIndex}-${i}`,
      format: 'mc',
      word,
      sentence: ex.zh.replace(word.hanzi, '____'),
      viHint: ex.vi,
      options: opts.map((o) => ({ stt: o.stt, hanzi: o.hanzi, pinyin: o.pinyin, vi: o.vi })),
      correctStt: word.stt,
    };
  });

  // 3. Writing (4 questions): 2 Arrange tiles + 2 Type Pinyin/Hanzi
  const writingWords = shuffleWithSeed(mixedPool, `${seed}-write`).slice(0, 4);
  const writing = writingWords.map((word, i) => {
    const ex = buildWordExample(word);
    if (i < 2) {
      return {
        id: `mw-${stageIndex}-${i}`,
        format: 'arrange',
        word,
        vi: ex.vi,
        pinyin: ex.py,
        answer: ex.tiles.join(''),
        tiles: shuffleWithSeed(ex.tiles, `${seed}-tiles-${i}`),
      };
    }
    return {
      id: `mw-${stageIndex}-${i}`,
      format: 'type',
      word,
      promptVi: word.vi,
      pos: word.pos,
      targetPinyin: word.pinyin,
      targetHanzi: word.hanzi,
    };
  });

  // 4. Speaking (3 questions): Shadowing with native TTS (no mandatory mic)
  const speakingWords = shuffleWithSeed(mixedPool, `${seed}-speak`).slice(0, 3);
  const speaking = speakingWords.map((word, i) => {
    const ex = buildWordExample(word);
    return {
      id: `ms-${stageIndex}-${i}`,
      word,
      zh: ex.zh,
      py: ex.py,
      vi: ex.vi,
    };
  });

  return { listening, reading, writing, speaking, unlockedCount: unlocked.length };
}

export function getVegetaQuote(context, extra = {}) {
  const quotes = {
    welcome: [
      'Hừ! Ngươi định chinh phục 500 từ HSK 1 à? Bật phòng trọng lực lên và bắt đầu ngay đi!',
      'Đừng có làm đề mù mờ nữa! Nạp đủ từ vựng trước, sức mạnh của ngươi mới bùng nổ được!',
      'Hoàng tử Saiyan không bao giờ bỏ dở giữa chừng. Xong 10 từ hôm nay rồi hãy nói chuyện!',
    ],
    pass_stage: [
      `Khá lắm! Đã hoàn thành Chặng ${extra.stage || 1}. Sức mạnh từ vựng của ngươi đang tăng vọt!`,
      'Hừ, chỉ mới khởi động thôi mà làm cũng ra trò đấy. Vào ngay Mini-test 4 kỹ năng kiểm chứng đi!',
      'Đó mới là bản lĩnh chiến binh! Đừng ngủ quên trên chiến thắng, Kakarot còn đang cày kia kìa!',
    ],
    fail_stage: [
      'Cái gì thế này?! Sai mấy từ cỏn con mà đòi đi thi HSK 1 à? Ôn lại ngay lập tức!',
      'Thất bại chỉ làm Saiyan mạnh hơn! Sửa sạch đống từ sai kia rồi quay lại đây!',
    ],
    gravity_lock: [
      'CẢNH BÁO TRỌNG LỰC 100G! Ngươi đang quên quá nhiều từ cũ. Ôn lại 5 phút ngay mới được mở chặng mới!',
    ],
    exam_locked: [
      `Chưa đủ trình đâu! Ngươi cần thuộc ít nhất ${extra.required || 100} từ mới đủ sức bước vào Đề Thi Thật này!`,
    ],
  };
  const list = quotes[context] || quotes.welcome;
  return list[Math.floor((extra.seed || 0) % list.length)];
}
