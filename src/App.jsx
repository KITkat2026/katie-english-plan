import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Home,
  PenTool,
  Zap,
  BookmarkX,
  BarChart3,
  BookOpen,
  PauseCircle,
} from 'lucide-react';
import mascotImg from './assets/mascot.jpg';
import {
  CATEGORIES,
  LEVEL_META,
  QUIZ_QUESTIONS,
} from './data/questions';
import {
  loadCategoryBank,
  loadMixedQuizBank,
  pickProgressiveItems,
} from './utils/bankLoader';
import {
  IDLE_PAUSE_SECONDS,
  createDefaultState,
  ensureTodayRollover,
  evaluateBadges,
  formatMMSS,
  getHKDateKey,
  isCloudConfigured,
  loadLocalState,
  pullCloudState,
  pushCloudState,
  saveLocalState,
} from './utils/storage';
import HomeView from './components/HomeView';
import QuizView from './components/QuizView';
import SpeedRunView from './components/SpeedRunView';
import WritingView from './components/WritingView';
import WrongBookView from './components/WrongBookView';
import ReportView from './components/ReportView';
import CheatSheetModal from './components/CheatSheetModal';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [state, setState] = useState(() => loadLocalState());
  const [view, setView] = useState('home'); // home | quiz | speed | writing | wrongbook | report
  const [quizSession, setQuizSession] = useState({
    mode: 'mixed',
    title: '',
    questions: [],
    isReviewMode: false,
    selectedLevel: 'auto',
    isLoading: false,
  });
  const [speedPool, setSpeedPool] = useState([]);
  const [cheatOpen, setCheatOpen] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [pauseReason, setPauseReason] = useState(''); // 'idle' | 'hidden'
  const [toast, setToast] = useState(null);

  const lastActivityRef = useRef(Date.now());
  const wasPausedRef = useRef(false);
  const stateRef = useRef(state);
  const pushTimeoutRef = useRef(null);
  const goalPromptedDateRef = useRef(null);

  stateRef.current = state;

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  // Persist locally & debounce cloud push
  useEffect(() => {
    saveLocalState(state);
    if (isCloudConfigured(state.settings)) {
      if (pushTimeoutRef.current) clearTimeout(pushTimeoutRef.current);
      pushTimeoutRef.current = setTimeout(() => {
        pushCloudState(stateRef.current).catch(() => {});
      }, 3000);
    }
  }, [state]);

  // Initial cloud pull on load if configured
  useEffect(() => {
    if (!isCloudConfigured(state.settings)) return;
    pullCloudState(state.settings).then((res) => {
      if (res.ok && res.payload) {
        const remoteTime = res.payload.updatedAt || 0;
        if (remoteTime > (stateRef.current.updatedAt || 0)) {
          setState((prev) =>
            ensureTodayRollover({
              ...prev,
              ...res.payload,
              settings: {
                ...prev.settings,
                ...(res.payload.settings || {}),
                supabaseUrl: prev.settings.supabaseUrl,
                supabaseAnonKey: prev.settings.supabaseAnonKey,
              },
            })
          );
          showToast('已從雲端同步最新學習進度！');
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Real active study timer: counts exact seconds ONLY when visible & active within 60s
  useEffect(() => {
    const markActivity = () => {
      lastActivityRef.current = Date.now();
      if (wasPausedRef.current && !document.hidden) {
        wasPausedRef.current = false;
        setIsPaused(false);
        setPauseReason('');
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        if (!wasPausedRef.current) {
          wasPausedRef.current = true;
          setIsPaused(true);
          setPauseReason('hidden');
          const key = getHKDateKey();
          setState((prev) => {
            const rolled = ensureTodayRollover(prev);
            const cur = rolled.days[key];
            if (!cur) return rolled;
            return {
              ...rolled,
              days: {
                ...rolled.days,
                [key]: { ...cur, pausedCount: (cur.pausedCount || 0) + 1 },
              },
            };
          });
        }
      } else {
        lastActivityRef.current = Date.now();
        wasPausedRef.current = false;
        setIsPaused(false);
        setPauseReason('');
      }
    };

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((ev) => window.addEventListener(ev, markActivity, { passive: true }));
    document.addEventListener('visibilitychange', handleVisibility);

    const tick = setInterval(() => {
      const hidden = document.hidden;
      const idleSec = (Date.now() - lastActivityRef.current) / 1000;
      const shouldPause = hidden || idleSec >= IDLE_PAUSE_SECONDS;

      if (shouldPause) {
        if (!wasPausedRef.current) {
          wasPausedRef.current = true;
          setIsPaused(true);
          setPauseReason(hidden ? 'hidden' : 'idle');
          const key = getHKDateKey();
          setState((prev) => {
            const rolled = ensureTodayRollover(prev);
            const cur = rolled.days[key];
            if (!cur) return rolled;
            return {
              ...rolled,
              days: {
                ...rolled.days,
                [key]: { ...cur, pausedCount: (cur.pausedCount || 0) + 1 },
              },
            };
          });
        } else {
          // Track paused duration accurately
          const key = getHKDateKey();
          setState((prev) => {
            const rolled = ensureTodayRollover(prev);
            const cur = rolled.days[key];
            if (!cur) return rolled;
            return {
              ...rolled,
              days: {
                ...rolled.days,
                [key]: { ...cur, pausedSec: (cur.pausedSec || 0) + 1 },
              },
            };
          });
        }
        return;
      }

      // Active study second!
      const key = getHKDateKey();
      setState((prev) => {
        const rolled = ensureTodayRollover(prev);
        const cur = rolled.days[key];
        const nextActive = (cur.activeSec || 0) + 1;
        const justMetGoal = cur.activeSec < cur.targetSec && nextActive >= cur.targetSec;
        const nextState = {
          ...rolled,
          updatedAt: Date.now(),
          profile: {
            ...rolled.profile,
            totalActiveSec: (rolled.profile.totalActiveSec || 0) + 1,
          },
          days: {
            ...rolled.days,
            [key]: { ...cur, activeSec: nextActive },
          },
        };

        if (justMetGoal && goalPromptedDateRef.current !== key) {
          goalPromptedDateRef.current = key;
          const { badges, newlyUnlocked } = evaluateBadges(nextState);
          nextState.profile.badges = badges;
          setTimeout(() => {
            showToast(
              newlyUnlocked.length > 0
                ? `今日達標啦！解鎖徽章：${newlyUnlocked[0].name}`
                : '今日真實目標達標！可以去報告頁寄俾爸爸媽媽。'
            );
          }, 0);
        }
        return nextState;
      });
    }, 1000);

    return () => {
      clearInterval(tick);
      events.forEach((ev) => window.removeEventListener(ev, markActivity));
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [showToast]);

  const todayKey = getHKDateKey();
  const todayRecord = state.days[todayKey] || state.days[state.lastSeenDateKey];
  const wrongBookCount = Object.keys(state.wrongBook || {}).length;
  const metGoal = todayRecord.activeSec >= todayRecord.targetSec;

  const preferredLevel = state.settings?.preferredLevel ?? 'auto';

  const handleChangePreferredLevel = (nextLvl) => {
    setState((prev) => ({
      ...prev,
      updatedAt: Date.now(),
      settings: { ...prev.settings, preferredLevel: nextLvl },
    }));
    const label =
      nextLvl === 'auto'
        ? '自動漸進（小學→大學）'
        : `${LEVEL_META[nextLvl]?.label || ''}`;
    showToast(`已切換學習程度：${label}`);
  };

  const handleStartQuiz = async (mode, overrideLevel) => {
    const targetLevel = overrideLevel !== undefined ? overrideLevel : preferredLevel;
    const titles = {
      mixed: '綜合易錯特訓',
      confusing: '易混淆字擂台',
      tenses: '時態文法挑戰',
      prepositions: '介詞小偵探',
    };
    const title = titles[mode] || '綜合易錯特訓';
    setView('quiz');
    setQuizSession({
      mode,
      title,
      questions: QUIZ_QUESTIONS.slice(0, 12),
      isReviewMode: false,
      selectedLevel: targetLevel,
      isLoading: true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const progMap = stateRef.current.categoryProgress || {};
    if (mode === 'mixed') {
      const banks = await loadMixedQuizBank();
      const cw = pickProgressiveItems(banks.confusing, {
        currentLevel: progMap.confusing?.level || 1,
        modeLevel: targetLevel,
        masteredIds: progMap.confusing?.mastered || [],
        count: 4,
      });
      const tg = pickProgressiveItems(banks.tenses, {
        currentLevel: progMap.tenses?.level || 1,
        modeLevel: targetLevel,
        masteredIds: progMap.tenses?.mastered || [],
        count: 4,
      });
      const pr = pickProgressiveItems(banks.prepositions, {
        currentLevel: progMap.prepositions?.level || 1,
        modeLevel: targetLevel,
        masteredIds: progMap.prepositions?.mastered || [],
        count: 4,
      });
      setQuizSession({
        mode,
        title,
        questions: [...cw, ...tg, ...pr].sort((a, b) => (a.level || 1) - (b.level || 1)),
        isReviewMode: false,
        selectedLevel: targetLevel,
        isLoading: false,
      });
    } else {
      const bank = await loadCategoryBank(mode);
      const picked = pickProgressiveItems(bank, {
        currentLevel: progMap[mode]?.level || 1,
        modeLevel: targetLevel,
        masteredIds: progMap[mode]?.mastered || [],
        count: 15,
      });
      setQuizSession({
        mode,
        title,
        questions: picked,
        isReviewMode: false,
        selectedLevel: targetLevel,
        isLoading: false,
      });
    }
  };

  const handleChangeQuizLevel = (nextLvl) => {
    setState((prev) => ({
      ...prev,
      updatedAt: Date.now(),
      settings: { ...prev.settings, preferredLevel: nextLvl },
    }));
    handleStartQuiz(quizSession.mode, nextLvl);
  };

  const handleStartReview = (reviewQuestions) => {
    setQuizSession({
      mode: 'review',
      title: '錯題清倉特訓',
      questions: shuffle(reviewQuestions),
      isReviewMode: true,
      selectedLevel: 'auto',
      isLoading: false,
    });
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordAnswer = useCallback(
    ({ question, isCorrect, userAnswer, rightAnswer, xpEarned, isReviewMode }) => {
      const key = getHKDateKey();
      setState((prev) => {
        const rolled = ensureTodayRollover(prev);
        const cur = rolled.days[key];
        const cat = question.category || 'other';
        const prevCat = cur.byCategory?.[cat] || { total: 0, correct: 0 };
        const nextStreak = isCorrect ? (rolled.profile.currentStreak || 0) + 1 : 0;
        const nextBestStreak = Math.max(rolled.profile.bestStreak || 0, nextStreak);

        // Adaptive progressive difficulty update per category (Lv.1 小學 -> Lv.5 大學)
        const nextCategoryProgress = { ...(rolled.categoryProgress || {}) };
        let levelToast = null;
        if (['confusing', 'tenses', 'prepositions', 'proofreading', 'unscramble', 'upgrade'].includes(cat)) {
          const cp = nextCategoryProgress[cat] || {
            level: 1,
            streak: 0,
            missStreak: 0,
            answered: 0,
            mastered: [],
          };
          const masteredSet = new Set(cp.mastered || []);
          let nextLevel = cp.level || 1;
          let nextCatStreak = isCorrect ? (cp.streak || 0) + 1 : 0;
          let nextMissStreak = isCorrect ? 0 : (cp.missStreak || 0) + 1;
          if (isCorrect) {
            masteredSet.add(question.id);
            if (nextCatStreak >= 5 && nextLevel < 5) {
              nextLevel += 1;
              nextCatStreak = 0;
              levelToast = `太勁啦！「${CATEGORIES[cat]?.label || cat}」升到 ${LEVEL_META[nextLevel].short}（${LEVEL_META[nextLevel].label}）！`;
            }
          } else if (nextMissStreak >= 3 && nextLevel > 1) {
            nextLevel -= 1;
            nextMissStreak = 0;
          }
          nextCategoryProgress[cat] = {
            level: nextLevel,
            streak: nextCatStreak,
            missStreak: nextMissStreak,
            answered: (cp.answered || 0) + 1,
            mastered: Array.from(masteredSet),
          };
        }

        const nextWrongBook = { ...(rolled.wrongBook || {}) };
        let nextClearedCount = rolled.profile.clearedWrongCount || 0;

        if (!isCorrect) {
          const existing = nextWrongBook[question.id];
          nextWrongBook[question.id] = {
            id: question.id,
            category: cat,
            level: question.level || 1,
            misses: (existing?.misses || 0) + 1,
            reviewStreak: 0,
            lastMissedAt: Date.now(),
            lastUserAnswer: userAnswer,
            rightAnswer,
            snapshot: {
              id: question.id,
              category: cat,
              level: question.level || 1,
              type: question.type,
              prompt: question.prompt,
              zhPrompt: question.zhPrompt,
              original: question.original,
              goal: question.goal,
              options: question.options,
              accept: question.accept,
              answer: question.answer,
              tokens: question.tokens,
              wrongIndex: question.wrongIndex,
              fix: question.fix,
              words: question.words,
              zh: question.zh,
              example: question.example,
              contrast: question.contrast,
              tip: question.tip,
              hint: question.hint,
            },
          };
        } else if (isReviewMode && nextWrongBook[question.id]) {
          const nextRev = (nextWrongBook[question.id].reviewStreak || 0) + 1;
          if (nextRev >= 2) {
            delete nextWrongBook[question.id];
            nextClearedCount += 1;
          } else {
            nextWrongBook[question.id] = {
              ...nextWrongBook[question.id],
              reviewStreak: nextRev,
            };
          }
        }

        const nextWrongItems = isCorrect
          ? cur.wrongItems || []
          : [
              ...(cur.wrongItems || []),
              {
                id: question.id,
                category: cat,
                prompt: question.prompt || question.zhPrompt || question.original || '',
                userAnswer,
                rightAnswer,
                zh: question.zh,
                at: Date.now(),
              },
            ].slice(-30);

        const nextState = {
          ...rolled,
          updatedAt: Date.now(),
          profile: {
            ...rolled.profile,
            xp: (rolled.profile.xp || 0) + xpEarned,
            currentStreak: nextStreak,
            bestStreak: nextBestStreak,
            totalAnswered: (rolled.profile.totalAnswered || 0) + 1,
            totalCorrect: (rolled.profile.totalCorrect || 0) + (isCorrect ? 1 : 0),
            clearedWrongCount: nextClearedCount,
          },
          days: {
            ...rolled.days,
            [key]: {
              ...cur,
              questionCount: (cur.questionCount || 0) + 1,
              correctCount: (cur.correctCount || 0) + (isCorrect ? 1 : 0),
              byCategory: {
                ...(cur.byCategory || {}),
                [cat]: {
                  total: prevCat.total + 1,
                  correct: prevCat.correct + (isCorrect ? 1 : 0),
                },
              },
              wrongItems: nextWrongItems,
            },
          },
          wrongBook: nextWrongBook,
          categoryProgress: nextCategoryProgress,
        };

        const { badges, newlyUnlocked } = evaluateBadges(nextState);
        nextState.profile.badges = badges;
        if (levelToast) {
          setTimeout(() => showToast(levelToast), 200);
        } else if (newlyUnlocked.length > 0) {
          setTimeout(() => showToast(`解鎖新徽章：${newlyUnlocked[0].name}`), 250);
        }
        return nextState;
      });
    },
    [showToast]
  );

  const handleUseHint = useCallback(() => {
    const key = getHKDateKey();
    setState((prev) => {
      const rolled = ensureTodayRollover(prev);
      const cur = rolled.days[key];
      return {
        ...rolled,
        updatedAt: Date.now(),
        days: {
          ...rolled.days,
          [key]: { ...cur, hintCount: (cur.hintCount || 0) + 1 },
        },
      };
    });
  }, []);

  const handleFinishSpeedRun = useCallback((score) => {
    const key = getHKDateKey();
    setState((prev) => {
      const rolled = ensureTodayRollover(prev);
      const cur = rolled.days[key];
      const nextState = {
        ...rolled,
        updatedAt: Date.now(),
        profile: {
          ...rolled.profile,
          speedBestEver: Math.max(rolled.profile.speedBestEver || 0, score),
        },
        days: {
          ...rolled.days,
          [key]: { ...cur, speedBest: Math.max(cur.speedBest || 0, score) },
        },
      };
      const { badges } = evaluateBadges(nextState);
      nextState.profile.badges = badges;
      return nextState;
    });
  }, []);

  const handleMarkWrongCleared = (id) => {
    setState((prev) => {
      const nextBook = { ...(prev.wrongBook || {}) };
      if (nextBook[id]) delete nextBook[id];
      const nextState = {
        ...prev,
        updatedAt: Date.now(),
        profile: {
          ...prev.profile,
          clearedWrongCount: (prev.profile.clearedWrongCount || 0) + 1,
        },
        wrongBook: nextBook,
      };
      const { badges } = evaluateBadges(nextState);
      nextState.profile.badges = badges;
      return nextState;
    });
    showToast('已標記掌握，從錯題本移走！');
  };

  const handleUpdateSettings = (patch) => {
    setState((prev) => ({
      ...prev,
      updatedAt: Date.now(),
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleMarkReportSent = () => {
    const key = getHKDateKey();
    setState((prev) => ({
      ...prev,
      updatedAt: Date.now(),
      days: {
        ...prev.days,
        [key]: { ...prev.days[key], reportSentAt: Date.now() },
      },
    }));
  };

  const handleSyncNow = async (overrideSettings) => {
    const effective = { ...stateRef.current.settings, ...overrideSettings };
    const mergedState = { ...stateRef.current, settings: effective };
    const pull = await pullCloudState(effective);
    if (!pull.ok) {
      showToast(`同步失敗：${pull.error || '請檢查設定'}`);
      return;
    }
    if (pull.payload && (pull.payload.updatedAt || 0) > (stateRef.current.updatedAt || 0)) {
      const updated = ensureTodayRollover({
        ...mergedState,
        ...pull.payload,
        settings: {
          ...effective,
          ...(pull.payload.settings || {}),
          supabaseUrl: effective.supabaseUrl,
          supabaseAnonKey: effective.supabaseAnonKey,
        },
      });
      setState(updated);
      showToast('已拉取雲端最新進度！');
    } else {
      const push = await pushCloudState(mergedState);
      if (push.ok) showToast('已將最新進度上傳至雲端！');
      else showToast(`上傳失敗：${push.error || '請檢查資料表權限'}`);
    }
  };

  const handleResetAllData = () => {
    if (!window.confirm('確定要重設本地所有試玩進度同計時紀錄？')) return;
    const fresh = createDefaultState();
    setState(fresh);
    setView('home');
    showToast('已重設本地進度！');
  };

  const navItems = [
    { id: 'home', label: '首頁', icon: Home },
    { id: 'writing', label: '寫作', icon: PenTool },
    { id: 'speed', label: '快答', icon: Zap },
    { id: 'wrongbook', label: '錯題本', icon: BookmarkX, badge: wrongBookCount },
    { id: 'report', label: '報告', icon: BarChart3 },
  ];

  const handleNav = (id) => {
    setView(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (id === 'speed' && speedPool.length === 0) {
      loadMixedQuizBank().then((banks) => {
        const allMc = [...banks.confusing, ...banks.tenses, ...banks.prepositions].filter(
          (q) => q.type === 'mc'
        );
        setSpeedPool(allMc);
      });
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <button
            id="brand-home-btn"
            type="button"
            className="brand-btn"
            onClick={() => handleNav('home')}
          >
            <img src={mascotImg} alt="Katie改進計劃" className="brand-avatar" />
            <div className="brand-text">
              <span className="brand-title">Katie改進計劃</span>
              <span className="brand-subtitle">小學至大學 · 6,000 題</span>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="主選單">
            {navItems.map((n) => {
              const Icon = n.icon;
              return (
                <button
                  key={n.id}
                  id={`nav-desktop-${n.id}`}
                  type="button"
                  className={`nav-pill ${view === n.id ? 'active' : ''}`}
                  onClick={() => handleNav(n.id)}
                >
                  <Icon size={16} />
                  <span>{n.label}</span>
                  {n.badge > 0 && <span className="nav-badge">{n.badge}</span>}
                </button>
              );
            })}
          </nav>

          <div className="topbar-right">
            <button
              id="topbar-cheatsheet-btn"
              type="button"
              className="icon-btn"
              onClick={() => setCheatOpen(true)}
              title="打開文法速查卡"
            >
              <BookOpen size={15} />
              <span className="btn-label">速查卡</span>
            </button>
            <button
              id="topbar-timer-btn"
              type="button"
              className={`timer-pill ${metGoal ? 'is-done' : isPaused ? 'is-paused' : 'is-active'}`}
              onClick={() => handleNav('report')}
              title="點擊查看每日計時與報告"
            >
              <span className="timer-dot" />
              <span>
                {formatMMSS(todayRecord.activeSec)} / {formatMMSS(todayRecord.targetSec)}
              </span>
            </button>
          </div>
        </div>
      </header>

      {isPaused && (
        <div
          className="pause-banner"
          role="status"
          onClick={() => {
            lastActivityRef.current = Date.now();
            wasPausedRef.current = false;
            setIsPaused(false);
            setPauseReason('');
          }}
        >
          <PauseCircle size={17} />
          <span>
            {pauseReason === 'hidden'
              ? '偵測到切換分頁，真實計時已自動暫停。撳一下繼續專心溫書！'
              : '超過 60 秒冇操作，真實計時已自動暫停。繼續答題即刻恢復計時！'}
          </span>
        </div>
      )}

      <main className="main-content">
        {view === 'home' && (
          <HomeView
            state={state}
            todayRecord={todayRecord}
            isPaused={isPaused}
            wrongBookCount={wrongBookCount}
            preferredLevel={preferredLevel}
            onChangePreferredLevel={handleChangePreferredLevel}
            onStartQuiz={handleStartQuiz}
            onOpenView={handleNav}
            onOpenCheatSheet={() => setCheatOpen(true)}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            key={`${quizSession.mode}-${quizSession.selectedLevel}-${quizSession.isLoading ? 'loading' : quizSession.questions[0]?.id || 'empty'}`}
            title={quizSession.title}
            questions={quizSession.questions}
            isReviewMode={quizSession.isReviewMode}
            selectedLevel={quizSession.selectedLevel}
            onChangeLevel={handleChangeQuizLevel}
            isLoading={quizSession.isLoading}
            onRecordAnswer={handleRecordAnswer}
            onUseHint={handleUseHint}
            onOpenCheatSheet={() => setCheatOpen(true)}
            onExit={() => handleNav('home')}
          />
        )}

        {view === 'speed' && (
          <SpeedRunView
            bestEver={state.profile.speedBestEver}
            pool={
              preferredLevel === 'auto'
                ? speedPool
                : speedPool.filter((q) => (q.level || 1) === Number(preferredLevel))
            }
            onRecordAnswer={handleRecordAnswer}
            onFinishSpeedRun={handleFinishSpeedRun}
            onExit={() => handleNav('home')}
          />
        )}

        {view === 'writing' && (
          <WritingView
            categoryProgress={state.categoryProgress}
            preferredLevel={preferredLevel}
            onChangePreferredLevel={handleChangePreferredLevel}
            onRecordAnswer={handleRecordAnswer}
            onUseHint={handleUseHint}
            onOpenCheatSheet={() => setCheatOpen(true)}
          />
        )}

        {view === 'wrongbook' && (
          <WrongBookView
            wrongBook={state.wrongBook}
            clearedCount={state.profile.clearedWrongCount}
            onStartReview={handleStartReview}
            onMarkCleared={handleMarkWrongCleared}
            onOpenWriting={() => handleNav('writing')}
          />
        )}

        {view === 'report' && (
          <ReportView
            state={state}
            todayRecord={todayRecord}
            onUpdateSettings={handleUpdateSettings}
            onMarkReportSent={handleMarkReportSent}
            onSyncNow={handleSyncNow}
            onShowToast={showToast}
            onResetAllData={handleResetAllData}
          />
        )}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="bottom-nav" aria-label="手機主選單">
        {navItems.map((n) => {
          const Icon = n.icon;
          return (
            <button
              key={n.id}
              id={`nav-mobile-${n.id}`}
              type="button"
              className={`bottom-nav-btn ${view === n.id ? 'active' : ''}`}
              onClick={() => handleNav(n.id)}
            >
              <Icon size={20} />
              <span>{n.label}</span>
              {n.badge > 0 && <span className="bottom-nav-badge">{n.badge}</span>}
            </button>
          );
        })}
      </nav>

      <CheatSheetModal open={cheatOpen} onClose={() => setCheatOpen(false)} />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
