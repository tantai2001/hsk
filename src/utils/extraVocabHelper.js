import vocab500 from '../data/vocab500.json';

// Supplemental dictionary for common proper nouns / HSK1 particles not in vocab500
const SUPPLEMENTAL_DICT = {
  李明: { hanzi: '李明', pinyin: 'Lǐ Míng', vi: 'Lý Minh (tên riêng)', stt: 999, stage: 'Tên riêng' },
  王: { hanzi: '王', pinyin: 'Wáng', vi: 'Họ Vương', stt: 999, stage: 'Tên riêng' },
  张: { hanzi: '张', pinyin: 'Zhāng', vi: 'Họ Trương', stt: 999, stage: 'Tên riêng' },
  小猫: { hanzi: '小猫', pinyin: 'xiǎo māo', vi: 'Mèo con', stt: 999, stage: 'Mở rộng' },
  小狗: { hanzi: '小狗', pinyin: 'xiǎo gǒu', vi: 'Chó con', stt: 999, stage: 'Mở rộng' },
  苹果: { hanzi: '苹果', pinyin: 'píngguǒ', vi: 'Quả táo', stt: 999, stage: 'Mở rộng' },
  出租车: { hanzi: '出租车', pinyin: 'chūzūchē', vi: 'Xe taxi', stt: 999, stage: 'Mở rộng' },
  火车站: { hanzi: '火车站', pinyin: 'huǒchēzhàn', vi: 'Ga tàu hỏa', stt: 999, stage: 'Mở rộng' },
  咖啡: { hanzi: '咖啡', pinyin: 'kāfēi', vi: 'Cà phê', stt: 999, stage: 'Mở rộng' },
  椅子: { hanzi: '椅子', pinyin: 'yǐzi', vi: 'Cái ghế', stt: 999, stage: 'Mở rộng' },
  每天: { hanzi: '每天', pinyin: 'měitiān', vi: 'Mỗi ngày', stt: 999, stage: 'Mở rộng' },
  但是: { hanzi: '但是', pinyin: 'dànshì', vi: 'Nhưng mà', stt: 999, stage: 'Mở rộng' },
  喂: { hanzi: '喂', pinyin: 'wéi', vi: 'Alô (nghe điện thoại)', stt: 999, stage: 'Mở rộng' },
  斤: { hanzi: '斤', pinyin: 'jīn', vi: 'Cân (500g)', stt: 999, stage: 'Mở rộng' },
  件: { hanzi: '件', pinyin: 'jiàn', vi: 'Chiếc, bộ (lượng từ quần áo)', stt: 999, stage: 'Mở rộng' },
  名: { hanzi: '名', pinyin: 'míng', vi: 'Người, vị (lượng từ)', stt: 999, stage: 'Mở rộng' },
  接: { hanzi: '接', pinyin: 'jiē', vi: 'Đón, nhận', stt: 999, stage: 'Mở rộng' },
  帮助: { hanzi: '帮助', pinyin: 'bāngzhù', vi: 'Sự giúp đỡ', stt: 999, stage: 'Mở rộng' },
  前面: { hanzi: '前面', pinyin: 'qiánmiàn', vi: 'Phía trước', stt: 999, stage: 'Mở rộng' },
  下面: { hanzi: '下面', pinyin: 'xiàmiàn', vi: 'Phía dưới', stt: 999, stage: 'Mở rộng' },
  怎么样: { hanzi: '怎么样', pinyin: 'zěnmeyàng', vi: 'Như thế nào', stt: 999, stage: 'Mở rộng' },
};

// Build lookup map keeping the earliest stt when a hanzi appears twice (e.g., 地, 还, 干)
const WORD_MAP = new Map();
for (const item of vocab500) {
  const existing = WORD_MAP.get(item.hanzi);
  if (!existing || item.stt < existing.stt) {
    WORD_MAP.set(item.hanzi, {
      hanzi: item.hanzi,
      pinyin: item.pinyin,
      vi: item.vi,
      stt: item.stt,
      stage: Math.ceil(item.stt / 10),
    });
  }
}

for (const [k, v] of Object.entries(SUPPLEMENTAL_DICT)) {
  if (!WORD_MAP.has(k)) {
    WORD_MAP.set(k, v);
  }
}

const ALL_KEYS_BY_LEN = Array.from(WORD_MAP.keys()).sort((a, b) => b.length - a.length);
const MAX_WORD_LEN = ALL_KEYS_BY_LEN[0]?.length || 4;

function isChineseChar(ch) {
  return /[\u4e00-\u9fff]/.test(ch);
}

/**
 * Extract words in `text` whose stt > milestoneWords (i.e., borrowed from later stages or supplemental).
 */
export function extractExtraVocab(text, milestoneWords = 500) {
  if (!text) return [];
  const seen = new Set();
  const result = [];
  let i = 0;

  while (i < text.length) {
    if (!isChineseChar(text[i])) {
      i += 1;
      continue;
    }

    let matched = null;
    const maxLen = Math.min(MAX_WORD_LEN, text.length - i);
    for (let len = maxLen; len >= 1; len -= 1) {
      const sub = text.slice(i, i + len);
      if (WORD_MAP.has(sub)) {
        matched = WORD_MAP.get(sub);
        i += len;
        break;
      }
    }

    if (!matched) {
      i += 1;
      continue;
    }

    if (matched.stt > milestoneWords && !seen.has(matched.hanzi)) {
      seen.add(matched.hanzi);
      result.push(matched);
    }
  }

  return result;
}

/**
 * Extract all known vocab500 words appearing in `text` (useful for auto-collecting weak words from wrong answers).
 */
export function extractKnownVocab(text, maxCount = 3) {
  if (!text) return [];
  const seen = new Set();
  const result = [];
  let i = 0;

  while (i < text.length) {
    if (!isChineseChar(text[i])) {
      i += 1;
      continue;
    }

    let matched = null;
    const maxLen = Math.min(MAX_WORD_LEN, text.length - i);
    for (let len = maxLen; len >= 1; len -= 1) {
      const sub = text.slice(i, i + len);
      if (WORD_MAP.has(sub)) {
        matched = WORD_MAP.get(sub);
        i += len;
        break;
      }
    }

    if (!matched) {
      i += 1;
      continue;
    }

    // Prefer content words from vocab500 (stt <= 500) over ultra-common particles
    const SKIP_COMMON = new Set(['我', '你', '他', '她', '的', '了', '是', '在', '有', '不', '这', '那', '吗', '呢', '吧', '一', '个', '很', '和', '也', '都']);
    if (matched.stt <= 500 && !SKIP_COMMON.has(matched.hanzi) && !seen.has(matched.hanzi)) {
      seen.add(matched.hanzi);
      result.push(matched);
      if (result.length >= maxCount) break;
    }
  }

  return result;
}

export function lookupVocabByHanzi(hanzi) {
  if (!hanzi) return null;
  return WORD_MAP.get(hanzi) || null;
}

export function getQuestionChineseText(q) {
  if (!q) return '';
  const parts = [];
  if (q.audioText) parts.push(q.audioText);
  if (q.hanzi) parts.push(q.hanzi);
  if (Array.isArray(q.lines)) {
    for (const l of q.lines) {
      if (l?.text) parts.push(l.text);
    }
  }
  return parts.join(' ');
}
