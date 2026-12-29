// 按類別懶加載 6 x 1,000 題庫（public/bank/*.json），並於記憶體快取避免重複下載
import {
  QUIZ_QUESTIONS,
  PROOFREADING_ITEMS,
  UNSCRAMBLE_ITEMS,
  UPGRADE_ITEMS,
} from '../data/questions';

const cache = new Map();
const byIdCache = new Map();

const SEED_FALLBACK = {
  confusing: QUIZ_QUESTIONS.filter((q) => q.category === 'confusing').map((q) => ({ ...q, level: 1 })),
  tenses: QUIZ_QUESTIONS.filter((q) => q.category === 'tenses').map((q) => ({ ...q, level: 1 })),
  prepositions: QUIZ_QUESTIONS.filter((q) => q.category === 'prepositions').map((q) => ({ ...q, level: 1 })),
  proofreading: PROOFREADING_ITEMS.map((q) => ({ ...q, level: 1 })),
  unscramble: UNSCRAMBLE_ITEMS.map((q) => ({ ...q, level: 1 })),
  upgrade: UPGRADE_ITEMS.map((q) => ({ ...q, level: 1 })),
};

export async function loadCategoryBank(category) {
  if (cache.has(category)) return cache.get(category);
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`./bank/${category}.json`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const items = await res.json();
      if (Array.isArray(items) && items.length > 0) {
        cache.set(category, items);
        items.forEach((item) => byIdCache.set(item.id, item));
        return items;
      }
    } catch (err) {
      if (attempt === 1) {
        console.warn(`Failed to fetch bank ${category}, using seed fallback:`, err);
      } else {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }
  const fallback = SEED_FALLBACK[category] || [];
  fallback.forEach((item) => byIdCache.set(item.id, item));
  return fallback;
}

export async function loadMixedQuizBank() {
  const [cw, tg, pr] = await Promise.all([
    loadCategoryBank('confusing'),
    loadCategoryBank('tenses'),
    loadCategoryBank('prepositions'),
  ]);
  return { confusing: cw, tenses: tg, prepositions: pr };
}

export function getCachedQuestionById(id) {
  return byIdCache.get(id) || null;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// 根據當前等級揀選漸進題組：優先未掌握題目，auto 模式會混入少量下一級挑戰題
export function pickProgressiveItems(items, { currentLevel = 1, modeLevel = 'auto', masteredIds = [], count = 12 } = {}) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const masteredSet = new Set(masteredIds);
  if (modeLevel !== 'auto') {
    const lvl = Number(modeLevel);
    const tier = items.filter((q) => (q.level || 1) === lvl);
    const source = tier.length > 0 ? tier : items;
    const fresh = source.filter((q) => !masteredSet.has(q.id));
    const pool = fresh.length >= count ? fresh : [...shuffle(fresh), ...shuffle(source.filter((q) => masteredSet.has(q.id)))];
    return shuffle(pool.slice(0, count));
  }

  // auto 漸進模式：75% 當前難度 + 25% 下一級熱身（已到 Lv.5 則 100% Lv.5）
  const lvl = Math.min(5, Math.max(1, currentLevel));
  const stretchCount = lvl < 5 ? Math.max(2, Math.floor(count * 0.25)) : 0;
  const mainCount = count - stretchCount;

  const pickFromTier = (tierNum, n) => {
    const tier = items.filter((q) => (q.level || 1) === tierNum);
    const fresh = tier.filter((q) => !masteredSet.has(q.id));
    const chosen = shuffle(fresh).slice(0, n);
    if (chosen.length < n) {
      const rest = shuffle(tier.filter((q) => masteredSet.has(q.id))).slice(0, n - chosen.length);
      return [...chosen, ...rest];
    }
    return chosen;
  };

  const main = pickFromTier(lvl, mainCount);
  const stretch = stretchCount > 0 ? pickFromTier(lvl + 1, stretchCount) : [];
  // 由易到難排列，做起來更有節奏感
  return [...main, ...stretch];
}
