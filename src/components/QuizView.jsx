import { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Volume2,
  Lightbulb,
  BookOpen,
  Check,
  RotateCcw,
  Home,
} from 'lucide-react';
import { CATEGORIES, LEVEL_META } from '../data/questions';
import { speakEnglish } from '../utils/tts';
import FeedbackCard from './FeedbackCard';
import mascotImg from '../assets/mascot.jpg';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizView({
  title,
  questions,
  isReviewMode = false,
  selectedLevel = 'auto',
  onChangeLevel,
  isLoading = false,
  onRecordAnswer,
  onUseHint,
  onOpenCheatSheet,
  onExit,
}) {
  const [deck, setDeck] = useState(() => questions);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [fillValue, setFillValue] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionStats, setSessionStats] = useState({ total: 0, correct: 0, xpEarned: 0 });
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  const shuffledOptions = useMemo(() => {
    if (!current || current.type !== 'mc') return [];
    return shuffle(current.options);
  }, [current]);

  if (!deck || deck.length === 0) {
    return (
      <div className="summary-card">
        <h2>暫時冇題目喎！</h2>
        <button type="button" className="btn btn-primary" onClick={onExit}>
          返去首頁
        </button>
      </div>
    );
  }

  if (finished) {
    const acc =
      sessionStats.total > 0
        ? Math.round((sessionStats.correct / sessionStats.total) * 100)
        : 0;
    return (
      <div className="summary-card pop-in">
        <img
          src={mascotImg}
          alt="Mochi"
          style={{ width: 88, height: 88, borderRadius: 24, objectFit: 'cover', border: '1px solid var(--border-subtle)' }}
        />
        <h2>{acc >= 80 ? '超勁呀 Katie！' : '完成練習，繼續加油！'}</h2>
        <p className="muted" style={{ fontWeight: 600 }}>
          你啱啱完成咗「{title}」，啲錯題已經自動幫你儲入錯題重溫本。
        </p>
        <div className="summary-stats">
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>答對題數</div>
            <div className="stat-value">
              {sessionStats.correct}/{sessionStats.total}
            </div>
          </div>
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>正確率</div>
            <div className="stat-value" style={{ color: acc >= 80 ? 'var(--teal-600)' : 'var(--coral-600)' }}>
              {acc}%
            </div>
          </div>
          <div className="surface-soft">
            <div className="stat-label" style={{ justifyContent: 'center' }}>獲得 XP</div>
            <div className="stat-value" style={{ color: 'var(--amber-600)' }}>
              +{sessionStats.xpEarned}
            </div>
          </div>
        </div>
        <div className="flex-row" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setDeck(shuffle(questions));
              setIndex(0);
              setSelectedOption(null);
              setFillValue('');
              setSubmitted(false);
              setShowHint(false);
              setSessionStats({ total: 0, correct: 0, xpEarned: 0 });
              setFinished(false);
            }}
          >
            <RotateCcw size={16} /> 再玩一次
          </button>
          <button type="button" className="btn btn-secondary" onClick={onExit}>
            <Home size={16} /> 返去首頁
          </button>
        </div>
      </div>
    );
  }

  const catInfo = CATEGORIES[current.category] || { label: current.category, color: 'soft' };
  const progressPct = Math.round(((index + (submitted ? 1 : 0)) / deck.length) * 100);

  const handleRevealHint = () => {
    if (!showHint) {
      setShowHint(true);
      onUseHint?.();
    }
  };

  const evaluateAnswer = (rawAnswer) => {
    const cleaned = String(rawAnswer || '').trim();
    if (!cleaned) return;
    let ok = false;
    if (current.type === 'mc') {
      ok = cleaned === current.answer;
    } else {
      const normalized = cleaned.toLowerCase().replace(/\s+/g, ' ');
      const accepts = (current.accept || [current.answer]).map((a) =>
        String(a).toLowerCase().trim()
      );
      ok = accepts.includes(normalized);
    }

    setSubmitted(true);
    setIsCorrect(ok);
    const xp = ok ? (showHint ? 8 : 15) : 3;
    setSessionStats((prev) => ({
      total: prev.total + 1,
      correct: prev.correct + (ok ? 1 : 0),
      xpEarned: prev.xpEarned + xp,
    }));

    onRecordAnswer({
      question: current,
      isCorrect: ok,
      userAnswer: cleaned,
      rightAnswer: current.answer,
      xpEarned: xp,
      isReviewMode,
    });
  };

  const handleSelectMC = (opt) => {
    if (submitted) return;
    setSelectedOption(opt);
    evaluateAnswer(opt);
  };

  const handleFillSubmit = (e) => {
    e.preventDefault();
    if (submitted || !fillValue.trim()) return;
    evaluateAnswer(fillValue);
  };

  const handleNext = () => {
    if (index + 1 >= deck.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelectedOption(null);
      setFillValue('');
      setSubmitted(false);
      setIsCorrect(false);
      setShowHint(false);
    }
  };

  // Render prompt with styled blank slot
  const renderPrompt = () => {
    const parts = current.prompt.split('___');
    if (parts.length === 1) return current.prompt;
    const shownWord = submitted
      ? current.type === 'mc'
        ? selectedOption
        : fillValue.trim()
      : '     ';
    return (
      <>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span
                className={`blank-slot ${
                  submitted ? (isCorrect ? 'filled-ok' : 'filled-bad') : ''
                }`}
              >
                {shownWord}
              </span>
            )}
          </span>
        ))}
      </>
    );
  };

  if (isLoading) {
    return (
      <div className="summary-card">
        <h2>載入緊 1,000 題題庫…</h2>
        <p className="muted">第一次開啟會快取到本地，之後即開即用！</p>
      </div>
    );
  }

  const lvlMeta = LEVEL_META[current.level || 1] || LEVEL_META[1];

  return (
    <div className="quiz-wrap">
      <div className="quiz-topbar">
        <button id="quiz-back-btn" type="button" className="btn btn-ghost btn-sm" onClick={onExit}>
          <ArrowLeft size={16} /> 離開
        </button>
        <div className="quiz-progress-wrap">
          <div className="quiz-progress-label">
            <span>{title}</span>
            <span>
              第 {index + 1} / {deck.length} 題
            </span>
          </div>
          <div className="progress-track">
            <div className="progress-fill coral" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {!isReviewMode && onChangeLevel && (
        <div className="level-bar" role="group" aria-label="難度選擇">
          {['auto', 1, 2, 3, 4, 5].map((lvl) => (
            <button
              key={lvl}
              id={`quiz-level-${lvl}`}
              type="button"
              className={`level-pill ${String(selectedLevel) === String(lvl) ? 'active' : ''}`}
              onClick={() => onChangeLevel(lvl)}
            >
              {lvl === 'auto' ? '自動漸進' : LEVEL_META[lvl].short}
            </button>
          ))}
        </div>
      )}

      <article key={current.id} className="quiz-card">
        <div className="quiz-meta">
          <div className="quiz-tags">
            <span className={`tag tag-${catInfo.color}`}>{catInfo.label}</span>
            <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
            <span className="tag tag-soft">
              {current.type === 'mc' ? '選擇題' : '填充題'}
            </span>
            {isReviewMode && <span className="tag tag-amber">錯題清倉中</span>}
          </div>

          <div className="quiz-tools">
            <button
              id="quiz-tts-btn"
              type="button"
              className="icon-btn"
              onClick={() => speakEnglish(current.prompt.replace('___', current.answer))}
              title="聽英文讀音"
            >
              <Volume2 size={15} />
              <span className="btn-label">朗讀</span>
            </button>
            {!submitted && (
              <button
                id="quiz-hint-btn"
                type="button"
                className="icon-btn"
                onClick={handleRevealHint}
                title="睇小提示"
              >
                <Lightbulb size={15} />
                <span className="btn-label">提示</span>
              </button>
            )}
            <button
              id="quiz-cheatsheet-btn"
              type="button"
              className="icon-btn"
              onClick={onOpenCheatSheet}
              title="打開文法速查卡"
            >
              <BookOpen size={15} />
              <span className="btn-label">速查</span>
            </button>
          </div>
        </div>

        <h1 className="quiz-prompt">{renderPrompt()}</h1>

        {showHint && !submitted && (
          <div className="hint-box">
            <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>小提示：{current.hint}</div>
          </div>
        )}

        {current.type === 'mc' ? (
          <div className="options-grid">
            {shuffledOptions.map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              let cls = 'option-btn';
              if (submitted) {
                if (opt === current.answer) cls += ' correct';
                else if (opt === selectedOption) cls += ' wrong';
              }
              return (
                <button
                  key={opt}
                  id={`quiz-option-${idx}`}
                  type="button"
                  className={cls}
                  disabled={submitted}
                  onClick={() => handleSelectMC(opt)}
                >
                  <span className="option-key">{letter}</span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <form className="fill-row" onSubmit={handleFillSubmit}>
            <input
              id="quiz-fill-input"
              type="text"
              className={`text-input ${
                submitted ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
              }`}
              placeholder="輸入英文答案……"
              value={fillValue}
              onChange={(e) => setFillValue(e.target.value)}
              disabled={submitted}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck="false"
            />
            {!submitted && (
              <button
                id="quiz-fill-submit"
                type="submit"
                className="btn btn-primary"
                disabled={!fillValue.trim()}
              >
                <Check size={17} /> 提交答案
              </button>
            )}
          </form>
        )}

        {submitted && (
          <FeedbackCard
            item={current}
            isCorrect={isCorrect}
            correctDisplay={current.answer}
            onNext={handleNext}
            nextLabel={index + 1 >= deck.length ? '睇成績總結' : '下一題'}
            extraTag={isCorrect ? `+${showHint ? 8 : 15} XP` : '已加入錯題本'}
          />
        )}
      </article>
    </div>
  );
}
