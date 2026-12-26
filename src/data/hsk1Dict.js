import vocab500 from './vocab500.json';

function stripTone(str) {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ü/gi, 'u')
    .toLowerCase();
}

// Từ điển chuẩn HSK 1 (3.0) — ~500 từ trích xuất đầy đủ từ bộ ảnh
export const HSK1_DICT = vocab500.map((item) => ({
  ...item,
  plain: stripTone(item.pinyin),
}));

export function searchLocalDict(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const qPlain = stripTone(q);
  const exact = [];
  const partial = [];
  for (const item of HSK1_DICT) {
    const h = item.hanzi.toLowerCase();
    const p = item.plain;
    const v = item.vi.toLowerCase();
    if (h === q || p === qPlain) {
      exact.push(item);
    } else if (h.includes(q) || p.includes(qPlain) || v.includes(q)) {
      partial.push(item);
    }
  }
  return [...exact, ...partial].slice(0, 8);
}

export async function translateTextOnline(rawQuery) {
  const text = rawQuery.trim();
  if (!text) return null;
  const hasCJK = /[\u4e00-\u9fff]/.test(text);
  const sl = hasCJK ? 'zh-CN' : 'vi';
  const tl = hasCJK ? 'vi' : 'zh-CN';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=rm&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const translated = (data?.[0] || []).map((seg) => seg?.[0] || '').join('');
  const romaji = (data?.[0] || [])
    .map((seg) => seg?.[2] || seg?.[3] || '')
    .filter(Boolean)
    .join(' ');
  return {
    hanzi: hasCJK ? text : translated,
    pinyin: romaji || '',
    vi: hasCJK ? translated : text,
    source: 'online',
  };
}
