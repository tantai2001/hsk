// Deterministic seeded shuffle utilities so options never stay fixed at A
// and re-shuffle cleanly on every new attempt without jumping mid-render.

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle(items, seedKey) {
  const arr = [...items];
  const rand = mulberry32(hashString(String(seedKey)));
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Returns shuffled options and the updated correct answer index.
 */
export function getShuffledMC(options, correctIdx, seedKey) {
  const tagged = options.map((text, origIdx) => ({
    text,
    isCorrect: origIdx === correctIdx,
  }));
  const shuffled = seededShuffle(tagged, seedKey);
  return {
    options: shuffled.map((x) => x.text),
    answer: shuffled.findIndex((x) => x.isCorrect),
  };
}

/**
 * Shuffles a matching bank (A-E or A-F) and returns:
 * - bank: array with fresh displayKey ('A', 'B', ...) and original key (`origKey`)
 * - origToDisplay: map from original key -> new displayKey
 */
export function getShuffledBank(bank, seedKey) {
  const shuffled = seededShuffle(bank, seedKey);
  const origToDisplay = {};
  const mapped = shuffled.map((item, idx) => {
    const displayKey = String.fromCharCode(65 + idx);
    origToDisplay[item.key] = displayKey;
    return {
      ...item,
      origKey: item.key,
      displayKey,
    };
  });
  return { bank: mapped, origToDisplay };
}
