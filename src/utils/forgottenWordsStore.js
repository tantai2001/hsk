import vocab500 from '../data/vocab500.json';

export const LS_FORGOTTEN_WORDS_KEY = 'hsk1_forgotten_words_v1';

const VOCAB_BY_HANZI = new Map();
const VOCAB_BY_STT = new Map();
for (const w of vocab500) {
  if (!VOCAB_BY_HANZI.has(w.hanzi)) VOCAB_BY_HANZI.set(w.hanzi, w);
  VOCAB_BY_STT.set(w.stt, w);
}

export function loadForgottenWords() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_FORGOTTEN_WORDS_KEY) || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.filter((item) => item && typeof item.hanzi === 'string' && item.hanzi.trim());
  } catch {
    return [];
  }
}

export function saveForgottenWords(list) {
  try {
    localStorage.setItem(LS_FORGOTTEN_WORDS_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export function findVocabByStt(stt) {
  return VOCAB_BY_STT.get(Number(stt)) || null;
}

export function findVocabByHanzi(hanzi) {
  return VOCAB_BY_HANZI.get(hanzi) || null;
}

export function searchVocab500(query, limit = 12) {
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  const results = [];
  for (const w of vocab500) {
    if (
      w.hanzi.includes(q) ||
      (w.pinyin || '').toLowerCase().includes(q) ||
      (w.vi || '').toLowerCase().includes(q)
    ) {
      results.push(w);
      if (results.length >= limit) break;
    }
  }
  return results;
}

/**
 * Add or bump a word in the forgotten list.
 * Returns a new array sorted by missCount desc, then updatedAt desc.
 */
export function upsertForgottenWord(list, wordObj, source = 'manual') {
  if (!wordObj || !wordObj.hanzi) return list;
  const hanzi = wordObj.hanzi.trim();
  if (!hanzi) return list;

  const dictMatch = VOCAB_BY_HANZI.get(hanzi);
  const pinyin = wordObj.pinyin || dictMatch?.pinyin || '';
  const vi = wordObj.vi || dictMatch?.vi || '';
  const pos = wordObj.pos || dictMatch?.pos || '';
  const stt = wordObj.stt ?? dictMatch?.stt ?? null;
  const now = Date.now();

  const existingIdx = list.findIndex((item) => item.hanzi === hanzi);
  let next;
  if (existingIdx >= 0) {
    const existing = list[existingIdx];
    const updated = {
      ...existing,
      pinyin: pinyin || existing.pinyin,
      vi: vi || existing.vi,
      pos: pos || existing.pos,
      stt: stt ?? existing.stt,
      missCount: (existing.missCount || 1) + 1,
      updatedAt: now,
      source: source || existing.source,
    };
    next = [...list];
    next[existingIdx] = updated;
  } else {
    next = [
      {
        hanzi,
        pinyin,
        vi,
        pos,
        stt,
        missCount: 1,
        addedAt: now,
        updatedAt: now,
        source,
      },
      ...list,
    ];
  }

  return next.sort((a, b) => (b.missCount || 1) - (a.missCount || 1) || (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function upsertManyForgottenWords(list, words, source = 'exam_wrong') {
  if (!Array.isArray(words) || !words.length) return list;
  let acc = list;
  for (const w of words) {
    acc = upsertForgottenWord(acc, w, source);
  }
  return acc;
}

export function removeForgottenWord(list, hanzi) {
  return list.filter((item) => item.hanzi !== hanzi);
}
