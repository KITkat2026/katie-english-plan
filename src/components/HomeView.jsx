import {
  Sparkles,
  Shuffle,
  Clock,
  Compass,
  PenTool,
  Zap,
  BookmarkX,
  Flame,
  Trophy,
  Target,
  CheckCircle2,
  ArrowRight,
  Award,
  BookOpen,
} from 'lucide-react';
import {
  BADGE_DEFS,
  computeLevel,
  formatMMSS,
  formatMinutesText,
  getProjectedTomorrow,
} from '../utils/storage';
import { COUNTS_BY_CATEGORY, LEVEL_META, TOTAL_BANK_SIZE } from '../data/questions';
import mascotImg from '../assets/mascot.jpg';

export default function HomeView({
  state,
  todayRecord,
  isPaused,
  wrongBookCount,
  preferredLevel = 'auto',
  onChangePreferredLevel,
  onStartQuiz,
  onOpenView,
  onOpenCheatSheet,
}) {
  const { profile, settings, categoryProgress = {} } = state;
  const studentName = settings?.studentDisplayName || 'Katie';
  const lvl = computeLevel(profile.xp || 0);
  const targetSec = todayRecord.targetSec || 1800;
  const activeSec = todayRecord.activeSec || 0;
  const remainingSec = Math.max(0, targetSec - activeSec);
  const pct = Math.min(100, Math.round((activeSec / targetSec) * 100));
  const metGoal = activeSec >= targetSec;
  const { shortfallSec, tomorrowTargetSec } = getProjectedTomorrow(todayRecord);

  // SVG Ring math
  const r = 64;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ * (1 - Math.min(1, activeSec / targetSec));

  const todayAccuracy =
    todayRecord.questionCount > 0
      ? Math.round((todayRecord.correctCount / todayRecord.questionCount) * 100)
      : 0;

  const unlockedSet = new Set(profile.badges || []);

  const cp = (cat) => categoryProgress[cat] || { level: 1, mastered: [], answered: 0 };
  const totalMastered = Object.values(categoryProgress).reduce(
    (sum, p) => sum + (p?.mastered?.length || 0),
    0
  );
  const writingMastered =
    (cp('proofreading').mastered?.length || 0) +
    (cp('unscramble').mastered?.length || 0) +
    (cp('upgrade').mastered?.length || 0);
  const writingLevel = Math.max(
    cp('proofreading').level || 1,
    cp('unscramble').level || 1,
    cp('upgrade').level || 1
  );

  const modes = [
    {
      id: 'mixed',
      title: '綜合易錯特訓',
      desc: '隨機混合易混淆字、時態文法同介詞（選擇題 + 填充題），難度由小學自動升去大學！',
      meta: `共 3,000 題 · 自動漸進`,
      badge: `已掌握 ${totalMastered}/${TOTAL_BANK_SIZE}`,
      icon: Shuffle,
      tone: 'coral',
      action: () => onStartQuiz('mixed'),
    },
    {
      id: 'confusing',
      title: '易混淆字擂台',
      desc: '專打 borrow/lend → affect/effect → elicit/illicit → obfuscate/elucidate。',
      meta: `${cp('confusing').mastered?.length || 0} / ${COUNTS_BY_CATEGORY.confusing} 題`,
      badge: LEVEL_META[cp('confusing').level || 1].short,
      badgeColor: LEVEL_META[cp('confusing').level || 1].color,
      icon: Sparkles,
      tone: 'amber',
      action: () => onStartQuiz('confusing'),
    },
    {
      id: 'tenses',
      title: '時態文法挑戰',
      desc: '由 Simple Present / since-for 慢慢升到倒裝句、虛擬語氣與大學學術句構。',
      meta: `${cp('tenses').mastered?.length || 0} / ${COUNTS_BY_CATEGORY.tenses} 題`,
      badge: LEVEL_META[cp('tenses').level || 1].short,
      badgeColor: LEVEL_META[cp('tenses').level || 1].color,
      icon: Clock,
      tone: 'teal',
      action: () => onStartQuiz('tenses'),
    },
    {
      id: 'prepositions',
      title: '介詞小偵探',
      desc: '由 in/on/at、good at 漸進到 conducive to、tantamount to、commensurate with。',
      meta: `${cp('prepositions').mastered?.length || 0} / ${COUNTS_BY_CATEGORY.prepositions} 題`,
      badge: LEVEL_META[cp('prepositions').level || 1].short,
      badgeColor: LEVEL_META[cp('prepositions').level || 1].color,
      icon: Compass,
      tone: 'sky',
      action: () => onStartQuiz('prepositions'),
    },
    {
      id: 'writing',
      title: '寫作銜接小遊戲',
      desc: '小老師捉蟲改錯、句子重組、高分句型升級各 1,000 題（小學 → DSE → 大學）。',
      meta: `${writingMastered} / 3,000 題`,
      badge: LEVEL_META[writingLevel].short,
      badgeColor: LEVEL_META[writingLevel].color,
      icon: PenTool,
      tone: 'rose',
      action: () => onOpenView('writing'),
    },
    {
      id: 'speed',
      title: '60 秒快答熱身',
      desc: '限時搶答刺激模式！由 3,000 題庫抽題，訓練反應速度同語感。',
      meta: `最佳紀錄 ${profile.speedBestEver || 0} 題`,
      badge: '限時挑戰',
      badgeColor: 'amber',
      icon: Zap,
      tone: 'amber',
      action: () => onOpenView('speed'),
    },
  ];

  return (
    <div className="home-stack">
      {/* Hero with Mochi Companion + Daily Real 30-Min Ring */}
      <section className="hero-card">
        <div className="hero-left">
          <div className="hero-greeting">
            <div className="mascot-frame" title={lvl.petStage}>
              <img src={mascotImg} alt="伴讀小狗 Mochi" />
            </div>
            <div>
              <h1 className="hero-title">加油呀，{studentName}！</h1>
              <p className="hero-desc">
                {metGoal
                  ? '今日真實目標已經完成晒啦！想再挑戰多幾題定睇下報告都可以。'
                  : todayRecord.carryOverSec > 0
                    ? `今日基本 30 分鐘，加埋昨日累計尚欠 ${formatMinutesText(todayRecord.carryOverSec)}，一齊逐步清數！`
                    : '今日同 Mochi 專心做滿真實 30 分鐘英文文法與寫作練習啦！'}
              </p>
            </div>
          </div>

          <div className="companion-bar">
            <div className="companion-meta">
              <span>
                Lv.{lvl.level} {lvl.petStage}
              </span>
              <span>
                {lvl.currentInLevel} / {lvl.needed} XP
              </span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${lvl.pct}%` }} />
            </div>
          </div>

          <div className="hero-actions">
            <button
              id="hero-start-mixed-btn"
              type="button"
              className="btn btn-primary btn-lg"
              onClick={() => onStartQuiz('mixed')}
            >
              即刻開始練習
              <ArrowRight size={18} />
            </button>
            <button
              id="hero-wrongbook-btn"
              type="button"
              className="btn btn-secondary"
              onClick={() => onOpenView('wrongbook')}
            >
              <BookmarkX size={17} />
              錯題重溫本 ({wrongBookCount})
            </button>
            <button
              id="hero-cheatsheet-btn"
              type="button"
              className="btn btn-ghost"
              onClick={onOpenCheatSheet}
            >
              <BookOpen size={17} />
              文法速查卡
            </button>
          </div>
        </div>

        {/* Circular Daily Timer */}
        <div className="timer-ring-panel">
          <div className="ring-wrap">
            <svg className="ring-svg" viewBox="0 0 156 156">
              <circle
                cx="78"
                cy="78"
                r={r}
                fill="none"
                stroke="#e9dfd0"
                strokeWidth="13"
              />
              <circle
                cx="78"
                cy="78"
                r={r}
                fill="none"
                stroke={metGoal ? 'var(--teal-500)' : isPaused ? 'var(--amber-500)' : 'var(--coral-500)'}
                strokeWidth="13"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={dashOffset}
                style={{ transition: 'stroke-dashoffset 0.5s ease' }}
              />
            </svg>
            <div className="ring-center">
              <span className="ring-time">{formatMMSS(activeSec)}</span>
              <span className="ring-target">/ {formatMMSS(targetSec)} ({pct}%)</span>
            </div>
          </div>

          <div className={`ring-note ${metGoal ? 'done' : todayRecord.carryOverSec > 0 ? 'warn' : ''}`}>
            {metGoal ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <CheckCircle2 size={15} /> 今日已達標！明日目標 30 分鐘
              </span>
            ) : (
              <>
                尚欠 <strong>{formatMinutesText(remainingSec)}</strong>
                {todayRecord.carryOverSec > 0 && (
                  <div style={{ fontSize: '0.73rem', marginTop: 2, opacity: 0.88 }}>
                    （含昨日欠時 {formatMinutesText(todayRecord.carryOverSec)}）
                  </div>
                )}
              </>
            )}
          </div>

          <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textAlign: 'center', fontWeight: 600 }}>
            {metGoal
              ? '多做唔會抵銷聽日 30 分鐘'
              : `若停喺呢度，明日目標將為 ${formatMinutesText(tomorrowTargetSec)}`}
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="stats-row">
        <div className="stat-tile">
          <span className="stat-label">
            <Flame size={14} color="var(--coral-500)" /> 目前連勝
          </span>
          <span className="stat-value">{profile.currentStreak || 0} 題</span>
          <span className="stat-sub">最高 {profile.bestStreak || 0} 題</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">
            <Target size={14} color="var(--teal-500)" /> 今日正確率
          </span>
          <span className="stat-value">
            {todayRecord.questionCount > 0 ? `${todayAccuracy}%` : '—'}
          </span>
          <span className="stat-sub">
            {todayRecord.correctCount} / {todayRecord.questionCount} 題
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">
            <BookmarkX size={14} color="var(--amber-500)" /> 待清錯題
          </span>
          <span className="stat-value">{wrongBookCount} 題</span>
          <span className="stat-sub">已成功清倉 {profile.clearedWrongCount || 0} 題</span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">
            <Trophy size={14} color="var(--sky-500)" /> 明日預計目標
          </span>
          <span className="stat-value">
            {Math.ceil(tomorrowTargetSec / 60)} 分
          </span>
          <span className="stat-sub">
            {shortfallSec > 0 ? `未完 ${formatMinutesText(shortfallSec)} 會累計` : '冇欠時，維持 30 分'}
          </span>
        </div>
      </section>

      {/* Global Level Selector — always visible on both mobile and desktop */}
      <section className="surface-card" style={{ padding: '16px 18px' }}>
        <div className="section-head" style={{ marginBottom: 10 }}>
          <h2 className="section-title" style={{ fontSize: '1.02rem' }}>選擇學習程度</h2>
          <span className="section-hint">
            {preferredLevel === 'auto'
              ? '目前：自動漸進（答啱自動升去大學）'
              : `目前鎖定：${LEVEL_META[preferredLevel]?.label || ''}`}
          </span>
        </div>
        <div className="home-level-grid" role="group" aria-label="學習程度選擇">
          {[
            { key: 'auto', label: '自動漸進', sub: '小學→大學' },
            { key: 1, label: '小學', sub: 'Lv.1 P5–P6' },
            { key: 2, label: '初中', sub: 'Lv.2 S1–S3' },
            { key: 3, label: '高中', sub: 'Lv.3 S4–S5' },
            { key: 4, label: 'DSE', sub: 'Lv.4 衝星' },
            { key: 5, label: '大學', sub: 'Lv.5 學術' },
          ].map((opt) => {
            const active = String(preferredLevel) === String(opt.key);
            return (
              <button
                key={opt.key}
                id={`home-level-${opt.key}`}
                type="button"
                className={`home-level-btn ${active ? 'active' : ''}`}
                onClick={() => onChangePreferredLevel?.(opt.key)}
              >
                <span className="home-level-main">{opt.label}</span>
                <span className="home-level-sub">{opt.sub}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Practice Modes */}
      <section>
        <div className="section-head">
          <h2 className="section-title">選擇今日練習項目</h2>
          <span className="section-hint">小學 → 初中 → 高中 → DSE → 大學 · 6,000 題</span>
        </div>
        <div className="mode-grid">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                id={`mode-card-${m.id}`}
                type="button"
                className="mode-card"
                onClick={m.action}
              >
                <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <div className={`mode-icon-box ${m.tone}`}>
                    <Icon size={22} />
                  </div>
                  {m.badge && (
                    <span className={`tag tag-${m.badgeColor || 'soft'}`}>{m.badge}</span>
                  )}
                </div>
                <div className="mode-title">{m.title}</div>
                <div className="mode-desc">{m.desc}</div>
                <div className="mode-foot">
                  <span>{m.meta}</span>
                  <span style={{ color: 'var(--ink-primary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    開始 <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Badges */}
      <section className="surface-card">
        <div className="section-head">
          <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <Award size={20} color="var(--amber-500)" />
            我的榮譽徽章（{unlockedSet.size} / {BADGE_DEFS.length}）
          </h2>
          <span className="section-hint">達成目標自動解鎖</span>
        </div>
        <div className="badge-grid">
          {BADGE_DEFS.map((b) => {
            const unlocked = unlockedSet.has(b.id);
            return (
              <div key={b.id} className={`badge-item ${unlocked ? 'unlocked' : ''}`}>
                <div className="badge-icon">
                  <Trophy size={17} />
                </div>
                <div>
                  <div className="badge-name">{b.name}</div>
                  <div className="badge-req">{b.req}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
