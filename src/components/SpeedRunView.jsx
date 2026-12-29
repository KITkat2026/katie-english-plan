import { useState, useEffect, useMemo, useRef } from 'react';
import { ArrowLeft, Zap, Flame, Play, RotateCcw, Home } from 'lucide-react';
import { QUIZ_QUESTIONS, CATEGORIES, LEVEL_META } from '../data/questions';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function SpeedRunView({ bestEver, pool, onRecordAnswer, onFinishSpeedRun, onExit }) {
  const mcPool = useMemo(
    () => (pool && pool.length > 0 ? pool : QUIZ_QUESTIONS).filter((q) => q.type === 'mc'),
    [pool]
  );
  const [phase, setPhase] = useState('ready'); // ready | playing | done
  const [timeLeft, setTimeLeft] = useState(60);
  const [deck, setDeck] = useState([]);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lastFeedback, setLastFeedback] = useState(null); // { ok, right, zh }
  const timerRef = useRef(null);

  useEffect(() => {
    if (phase !== 'playing') return undefined;
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          setPhase('done');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [phase]);

  useEffect(() => {
    if (phase === 'done') {
      onFinishSpeedRun?.(score);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startGame = () => {
    setDeck(shuffle(mcPool));
    setIdx(0);
    setScore(0);
    setAttempted(0);
    setCombo(0);
    setLastFeedback(null);
    setTimeLeft(60);
    setPhase('playing');
  };

  const current = deck[idx % (deck.length || 1)];
  const currentOptions = useMemo(() => {
    if (!current) return [];
    return shuffle(current.options);
  }, [current]);

  const handlePick = (opt) => {
    if (phase !== 'playing' || !current) return;
    const ok = opt === current.answer;
    setAttempted((a) => a + 1);
    if (ok) {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
      setLastFeedback({ ok: true, right: current.answer, zh: current.tip });
    } else {
      setCombo(0);
      setLastFeedback({ ok: false, right: current.answer, zh: current.zh });
    }
    onRecordAnswer({
      question: current,
      isCorrect: ok,
      userAnswer: opt,
      rightAnswer: current.answer,
      xpEarned: ok ? 10 : 2,
      isReviewMode: false,
    });
    setIdx((i) => i + 1);
  };

  if (phase === 'ready') {
    return (
      <div className="quiz-wrap">
        <div className="quiz-topbar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
            <ArrowLeft size={16} /> 返去
          </button>
        </div>
        <div className="summary-card pop-in">
          <div className="mode-icon-box amber" style={{ width: 64, height: 64, borderRadius: 20 }}>
            <Zap size={30} />
          </div>
          <h1>60 秒快答熱身挑戰</h1>
          <p className="muted" style={{ maxWidth: '42ch', fontWeight: 600 }}>
            睇下你 60 秒內可以答啱幾多條易錯選擇題！答錯嘅題目會即時閃出中文重點提示，仲會自動入錯題本。
          </p>
          <div className="tag tag-amber">歷史最佳紀錄：{bestEver || 0} 題</div>
          <button id="speed-start-btn" type="button" className="btn btn-primary btn-lg" onClick={startGame}>
            <Play size={18} /> 立即開始倒數
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done') {
    const acc = attempted > 0 ? Math.round((score / attempted) * 100) : 0;
    const isRecord = score > (bestEver || 0);
    return (
      <div className="summary-card pop-in">
        <Zap size={42} color="var(--amber-500)" />
        <h1>時間到！{isRecord ? '破咗新紀錄' : '好精彩嘅熱身'}</h1>
        <div className="summary-stats">
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>答對題數</div>
            <div className="stat-value" style={{ color: 'var(--teal-600)' }}>{score}</div>
          </div>
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>總作答</div>
            <div className="stat-value">{attempted}</div>
          </div>
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>準確率</div>
            <div className="stat-value">{acc}%</div>
          </div>
        </div>
        <div className="flex-row" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn btn-primary" onClick={startGame}>
            <RotateCcw size={16} /> 再挑戰一次
          </button>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            <Home size={16} /> 返去首頁
          </button>
        </div>
      </div>
    );
  }

  const catInfo = CATEGORIES[current.category] || { label: current.category, color: 'soft' };
  const lvlMeta = LEVEL_META[current.level || 1] || LEVEL_META[1];

  return (
    <div className="quiz-wrap">
      <div className="speed-header">
        <button type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          <ArrowLeft size={16} /> 退出
        </button>
        <div className="flex-row">
          <span className="tag tag-teal">得分 {score}</span>
          {combo >= 2 && (
            <span className="tag tag-amber">
              <Flame size={13} /> {combo} 連擊
            </span>
          )}
        </div>
        <div className="speed-clock">{timeLeft}s</div>
      </div>

      {lastFeedback && (
        <div className={`notice-banner ${lastFeedback.ok ? 'success' : 'error'}`}>
          <div>
            <strong>
              {lastFeedback.ok
                ? `啱晒！(${lastFeedback.right})`
                : `上一題正確係「${lastFeedback.right}」`}
            </strong>{' '}
            — {lastFeedback.zh}
          </div>
        </div>
      )}

      <article key={`${current.id}-${idx}`} className="quiz-card">
        <div className="quiz-tags">
          <span className={`tag tag-${catInfo.color}`}>{catInfo.label}</span>
          <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
          <span className="tag tag-soft">快答第 {attempted + 1} 題</span>
        </div>
        <h2 className="quiz-prompt">{current.prompt}</h2>
        <div className="options-grid">
          {currentOptions.map((opt, i) => (
            <button
              key={opt}
              id={`speed-option-${i}`}
              type="button"
              className="option-btn"
              onClick={() => handlePick(opt)}
            >
              <span className="option-key">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </article>
    </div>
  );
}
