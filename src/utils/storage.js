import { createClient } from '@supabase/supabase-js';

export const BASE_DAILY_SECONDS = 30 * 60; // 每日基本目標：30 分鐘 (1800 秒)
export const IDLE_PAUSE_SECONDS = 60; // 60 秒無操作自動暫停
export const STORAGE_KEY = 'katie_english_plan_v1';

// 取得香港時區 YYYY-MM-DD
export function getHKDateKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Hong_Kong',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const y = parts.find((p) => p.type === 'year')?.value;
  const m = parts.find((p) => p.type === 'month')?.value;
  const d = parts.find((p) => p.type === 'day')?.value;
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey, deltaDays) {
  const [y, m, d] = dateKey.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return utc.toISOString().slice(0, 10);
}

export function diffDaysBetweenKeys(fromKey, toKey) {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  const a = Date.UTC(fy, fm - 1, fd);
  const b = Date.UTC(ty, tm - 1, td);
  return Math.round((b - a) / (24 * 60 * 60 * 1000));
}

export function formatMMSS(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatMinutesText(totalSeconds) {
  const s = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  if (mins === 0) return `${secs} 秒`;
  if (secs === 0) return `${mins} 分鐘`;
  return `${mins} 分 ${secs} 秒`;
}

export function formatExactMinutesDecimal(totalSeconds) {
  return (Math.max(0, totalSeconds) / 60).toFixed(1);
}

export function createEmptyDayRecord(dateKey, carryOverSec = 0) {
  return {
    dateKey,
    baseTargetSec: BASE_DAILY_SECONDS,
    carryOverSec,
    targetSec: BASE_DAILY_SECONDS + carryOverSec,
    activeSec: 0,
    pausedCount: 0,
    pausedSec: 0,
    questionCount: 0,
    correctCount: 0,
    hintCount: 0,
    speedBest: 0,
    byCategory: {}, // { [cat]: { total, correct } }
    wrongItems: [], // [{ id, prompt, userAnswer, rightAnswer, zh, category, at }]
    reportSentAt: null,
  };
}

export function createDefaultState() {
  const todayKey = getHKDateKey();
  return {
    version: 1,
    updatedAt: Date.now(),
    profile: {
      studentName: 'Katie',
      xp: 0,
      bestStreak: 0,
      currentStreak: 0,
      speedBestEver: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      totalActiveSec: 0,
      clearedWrongCount: 0,
      badges: [],
    },
    settings: {
      parentEmail: '',
      studentDisplayName: 'Katie',
      autoPromptReport: true,
      preferredLevel: 'auto', // 'auto' | 1 | 2 | 3 | 4 | 5
      familyCode: '',
      supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
      supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
    },
    days: {
      [todayKey]: createEmptyDayRecord(todayKey, 0),
    },
    // wrongBook: { [questionId]: { id, category, level, misses, reviewStreak, lastMissedAt, lastUserAnswer, snapshot? } }
    wrongBook: {},
    // categoryProgress: { [cat]: { level: 1..5, streak: 0, missStreak: 0, answered: 0, mastered: [] } }
    categoryProgress: {
      confusing: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
      tenses: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
      prepositions: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
      proofreading: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
      unscramble: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
      upgrade: { level: 1, streak: 0, missStreak: 0, answered: 0, mastered: [] },
    },
    lastSeenDateKey: todayKey,
  };
}

// 核心累計公式：逐分鐘實報實銷，冇上限，多做亦唔抵銷聽日 30 分鐘！
export function ensureTodayRollover(state) {
  const todayKey = getHKDateKey();
  const next = {
    ...state,
    days: { ...(state.days || {}) },
  };

  if (next.days[todayKey]) {
    // 確保 targetSec 永遠等於 base + carryOver
    const d = next.days[todayKey];
    const carry = Math.max(0, d.carryOverSec || 0);
    next.days[todayKey] = {
      ...d,
      baseTargetSec: BASE_DAILY_SECONDS,
      carryOverSec: carry,
      targetSec: BASE_DAILY_SECONDS + carry,
    };
    next.lastSeenDateKey = todayKey;
    return next;
  }

  // 搵出最近有記錄嘅一日（<= todayKey）
  const pastKeys = Object.keys(next.days)
    .filter((k) => k < todayKey)
    .sort();

  if (pastKeys.length === 0) {
    next.days[todayKey] = createEmptyDayRecord(todayKey, 0);
    next.lastSeenDateKey = todayKey;
    return next;
  }

  const lastKey = pastKeys[pastKeys.length - 1];
  const gap = diffDaysBetweenKeys(lastKey, todayKey);
  let carrySec = Math.max(
    0,
    (next.days[lastKey].targetSec || BASE_DAILY_SECONDS) -
      (next.days[lastKey].activeSec || 0)
  );

  // 如果中間有完全冇開過網頁嘅日子，逐日填補並累加每日 30 分鐘欠時
  for (let i = 1; i < gap; i++) {
    const skippedKey = addDaysToDateKey(lastKey, i);
    const skippedRec = createEmptyDayRecord(skippedKey, carrySec);
    next.days[skippedKey] = skippedRec;
    carrySec = skippedRec.targetSec; // 嗰日做 0 秒，全數滾存去下一日
  }

  next.days[todayKey] = createEmptyDayRecord(todayKey, carrySec);
  next.lastSeenDateKey = todayKey;
  next.updatedAt = Date.now();
  return next;
}

export function getProjectedTomorrow(dayRecord) {
  const shortfall = Math.max(0, (dayRecord.targetSec || BASE_DAILY_SECONDS) - (dayRecord.activeSec || 0));
  return {
    shortfallSec: shortfall,
    tomorrowTargetSec: BASE_DAILY_SECONDS + shortfall,
  };
}

export function computeLevel(xp) {
  // 每 120 XP 升 1 級
  const level = Math.floor(xp / 120) + 1;
  const currentInLevel = xp % 120;
  const needed = 120;
  const petStage =
    level >= 8 ? '文法小博士 Mochi' :
    level >= 5 ? '金牌伴讀 Mochi' :
    level >= 3 ? '進階書蟲 Mochi' :
    '元氣見習 Mochi';
  return { level, currentInLevel, needed, pct: Math.min(100, Math.round((currentInLevel / needed) * 100)), petStage };
}

export const BADGE_DEFS = [
  { id: 'first-step', name: '起步小能手', req: '答啱第 1 題', check: (s) => s.profile.totalCorrect >= 1 },
  { id: 'streak-5', name: '五連勝火苗', req: '連續答啱 5 題', check: (s) => s.profile.bestStreak >= 5 },
  { id: 'streak-10', name: '十連勝神射手', req: '連續答啱 10 題', check: (s) => s.profile.bestStreak >= 10 },
  { id: 'thirty-min', name: '真 30 分鐘達人', req: '單日真實學滿 30 分鐘', check: (s) => Object.values(s.days).some((d) => d.activeSec >= BASE_DAILY_SECONDS) },
  { id: 'daily-goal', name: '今日清數王', req: '達標完成當日全部目標', check: (s) => Object.values(s.days).some((d) => d.activeSec >= d.targetSec) },
  { id: 'wrong-clear', name: '錯題清倉專家', req: '成功清走 3 條錯題', check: (s) => (s.profile.clearedWrongCount || 0) >= 3 },
  { id: 'speed-8', name: '閃電快答王', req: '60 秒快答啱 8 題', check: (s) => (s.profile.speedBestEver || 0) >= 8 },
  { id: 'answer-50', name: '英文勤學之星', req: '累計作答 50 題', check: (s) => s.profile.totalAnswered >= 50 },
];

export function evaluateBadges(state) {
  const existing = new Set(state.profile.badges || []);
  const newlyUnlocked = [];
  for (const b of BADGE_DEFS) {
    if (!existing.has(b.id) && b.check(state)) {
      existing.add(b.id);
      newlyUnlocked.push(b);
    }
  }
  return { badges: Array.from(existing), newlyUnlocked };
}

export function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const base = createDefaultState();
    const merged = {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      settings: {
        ...base.settings,
        ...(parsed.settings || {}),
        // 優先讀環境變數（方便 GitHub / Vercel 部署自動帶入）
        supabaseUrl: parsed.settings?.supabaseUrl || import.meta.env.VITE_SUPABASE_URL || '',
        supabaseAnonKey: parsed.settings?.supabaseAnonKey || import.meta.env.VITE_SUPABASE_ANON_KEY || '',
      },
      days: parsed.days || base.days,
      wrongBook: parsed.wrongBook || {},
      categoryProgress: {
        ...base.categoryProgress,
        ...(parsed.categoryProgress || {}),
      },
    };
    return ensureTodayRollover(merged);
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn('LocalStorage save failed:', err);
  }
}

// ---------- Optional Supabase Cloud Sync ----------

export function getSupabaseClient(settings) {
  const url = settings?.supabaseUrl?.trim();
  const key = settings?.supabaseAnonKey?.trim();
  if (!url || !key) return null;
  try {
    return createClient(url, key, { auth: { persistSession: false } });
  } catch {
    return null;
  }
}

export function isCloudConfigured(settings) {
  return Boolean(
    settings?.supabaseUrl?.trim() &&
      settings?.supabaseAnonKey?.trim() &&
      settings?.familyCode?.trim()
  );
}

export async function pullCloudState(settings) {
  if (!isCloudConfigured(settings)) return { ok: false, reason: 'unconfigured' };
  const client = getSupabaseClient(settings);
  if (!client) return { ok: false, reason: 'invalid_client' };

  const familyCode = settings.familyCode.trim().toLowerCase();
  const { data, error } = await client
    .from('katie_study_state')
    .select('payload, updated_at')
    .eq('family_code', familyCode)
    .maybeSingle();

  if (error) return { ok: false, error: error.message };
  if (!data?.payload) return { ok: true, empty: true };
  return { ok: true, payload: data.payload, updatedAt: data.updated_at };
}

export async function pushCloudState(state) {
  const settings = state.settings;
  if (!isCloudConfigured(settings)) return { ok: false, reason: 'unconfigured' };
  const client = getSupabaseClient(settings);
  if (!client) return { ok: false, reason: 'invalid_client' };

  const familyCode = settings.familyCode.trim().toLowerCase();
  // 唔好將敏感或本機設定覆寫到其他裝置嘅 URL/Key（保留 familyCode 同 parentEmail）
  const safePayload = {
    version: state.version,
    updatedAt: state.updatedAt,
    profile: state.profile,
    settings: {
      parentEmail: state.settings.parentEmail,
      studentDisplayName: state.settings.studentDisplayName,
      autoPromptReport: state.settings.autoPromptReport,
      preferredLevel: state.settings.preferredLevel || 'auto',
      familyCode,
    },
    days: state.days,
    wrongBook: state.wrongBook,
    categoryProgress: state.categoryProgress,
    lastSeenDateKey: state.lastSeenDateKey,
  };

  const { error } = await client.from('katie_study_state').upsert(
    {
      family_code: familyCode,
      payload: safePayload,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'family_code' }
  );

  if (error) return { ok: false, error: error.message };
  return { ok: true };
}
