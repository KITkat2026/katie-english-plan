import { useState, useMemo, useEffect } from 'react';
import {
  Bug,
  ListOrdered,
  Sparkles,
  Lightbulb,
  Volume2,
  RotateCcw,
  Check,
  BookOpen,
} from 'lucide-react';
import {
  COUNTS_BY_CATEGORY,
  LEVEL_META,
  PROOFREADING_ITEMS,
  UNSCRAMBLE_ITEMS,
  UPGRADE_ITEMS,
} from '../data/questions';
import { loadCategoryBank, pickProgressiveItems } from '../utils/bankLoader';
import { speakEnglish } from '../utils/tts';
import FeedbackCard from './FeedbackCard';

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const FALLBACKS = {
  proofreading: PROOFREADING_ITEMS.map((q) => ({ ...q, level: 1 })),
  unscramble: UNSCRAMBLE_ITEMS.map((q) => ({ ...q, level: 1 })),
  upgrade: UPGRADE_ITEMS.map((q) => ({ ...q, level: 1 })),
};

export default function WritingView({
  categoryProgress = {},
  preferredLevel = 'auto',
  onChangePreferredLevel,
  onRecordAnswer,
  onUseHint,
  onOpenCheatSheet,
}) {
  const [subMode, setSubMode] = useState('proofreading'); // proofreading | unscramble | upgrade
  const [localLevel, setLocalLevel] = useState(preferredLevel);
  const selectedLevel = onChangePreferredLevel ? preferredLevel : localLevel;
  const setSelectedLevel = (lvl) => {
    if (onChangePreferredLevel) onChangePreferredLevel(lvl);
    else setLocalLevel(lvl);
  };
  const [banks, setBanks] = useState({});
  const isLoadingBank = !banks[subMode];

  useEffect(() => {
    let active = true;
    if (banks[subMode]) return undefined;
    loadCategoryBank(subMode).then((items) => {
      if (!active) return;
      setBanks((prev) => ({ ...prev, [subMode]: items }));
    });
    return () => {
      active = false;
    };
  }, [subMode, banks]);

  const cp = (cat) => categoryProgress[cat] || { level: 1, mastered: [] };
  const currentBank = banks[subMode] || FALLBACKS[subMode];

  const deck = useMemo(() => {
    const prog = cp(subMode);
    return pickProgressiveItems(currentBank, {
      currentLevel: prog.level || 1,
      modeLevel: selectedLevel,
      masteredIds: prog.mastered || [],
      count: 25,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentBank, subMode, selectedLevel]);

  return (
    <div className="quiz-wrap" style={{ maxWidth: 780 }}>
      <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'nowrap' }}>
        <div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>寫作銜接小遊戲</h1>
          <p className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            三大關卡各 1,000 題，由小學 P5–P6 自動漸進至 DSE 同大學學術寫作！
          </p>
        </div>
        <button
          type="button"
          className="icon-btn"
          style={{ flexShrink: 0, padding: '0 11px' }}
          onClick={onOpenCheatSheet}
        >
          <BookOpen size={15} />
          <span>速查</span>
        </button>
      </div>

      <div className="submode-tabs" role="tablist">
        <button
          id="writing-tab-proofreading"
          type="button"
          className={`submode-tab ${subMode === 'proofreading' ? 'active' : ''}`}
          onClick={() => setSubMode('proofreading')}
        >
          <Bug size={19} />
          <span>小老師捉蟲</span>
          <small>{cp('proofreading').mastered?.length || 0} / {COUNTS_BY_CATEGORY.proofreading}</small>
        </button>
        <button
          id="writing-tab-unscramble"
          type="button"
          className={`submode-tab ${subMode === 'unscramble' ? 'active' : ''}`}
          onClick={() => setSubMode('unscramble')}
        >
          <ListOrdered size={19} />
          <span>句子重組</span>
          <small>{cp('unscramble').mastered?.length || 0} / {COUNTS_BY_CATEGORY.unscramble}</small>
        </button>
        <button
          id="writing-tab-upgrade"
          type="button"
          className={`submode-tab ${subMode === 'upgrade' ? 'active' : ''}`}
          onClick={() => setSubMode('upgrade')}
        >
          <Sparkles size={19} />
          <span>句型升級</span>
          <small>{cp('upgrade').mastered?.length || 0} / {COUNTS_BY_CATEGORY.upgrade}</small>
        </button>
      </div>

      <div className="level-bar" role="group" aria-label="寫作難度選擇">
        {['auto', 1, 2, 3, 4, 5].map((lvl) => (
          <button
            key={lvl}
            id={`writing-level-${lvl}`}
            type="button"
            className={`level-pill ${String(selectedLevel) === String(lvl) ? 'active' : ''}`}
            onClick={() => setSelectedLevel(lvl)}
          >
            {lvl === 'auto'
              ? `自動漸進（目前 ${LEVEL_META[cp(subMode).level || 1].short}）`
              : LEVEL_META[lvl].short}
          </button>
        ))}
      </div>

      {isLoadingBank ? (
        <div className="surface-card empty-state">
          <h3>載入緊 1,000 題寫作題庫…</h3>
        </div>
      ) : deck.length === 0 ? (
        <div className="surface-card empty-state">
          <h3>此難度暫時未能載入</h3>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedLevel('auto')}
          >
            切換返「自動漸進」
          </button>
        </div>
      ) : (
        <>
          {subMode === 'proofreading' && (
            <ProofreadingGame
              key={`pf-${selectedLevel}-${deck[0]?.id || 'empty'}`}
              items={deck}
              onRecordAnswer={onRecordAnswer}
              onUseHint={onUseHint}
            />
          )}
          {subMode === 'unscramble' && (
            <UnscrambleGame
              key={`us-${selectedLevel}-${deck[0]?.id || 'empty'}`}
              items={deck}
              onRecordAnswer={onRecordAnswer}
              onUseHint={onUseHint}
            />
          )}
          {subMode === 'upgrade' && (
            <UpgradeGame
              key={`up-${selectedLevel}-${deck[0]?.id || 'empty'}`}
              items={deck}
              onRecordAnswer={onRecordAnswer}
              onUseHint={onUseHint}
            />
          )}
        </>
      )}
    </div>
  );
}

// 1. 小老師捉蟲（Proofreading）
function ProofreadingGame({ items, onRecordAnswer, onUseHint }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const item = items[idx % items.length];
  const lvlMeta = LEVEL_META[item.level || 1] || LEVEL_META[1];

  const handlePickToken = (i) => {
    if (submitted) return;
    setPicked(i);
    const ok = i === item.wrongIndex;
    setIsCorrect(ok);
    setSubmitted(true);
    onRecordAnswer({
      question: { ...item, prompt: item.tokens.join(' ') },
      isCorrect: ok,
      userAnswer: item.tokens[i],
      rightAnswer: `${item.tokens[item.wrongIndex]} → ${item.fix}`,
      xpEarned: ok ? (showHint ? 10 : 18) : 3,
      isReviewMode: false,
    });
  };

  const next = () => {
    setIdx((n) => (n + 1) % items.length);
    setPicked(null);
    setSubmitted(false);
    setShowHint(false);
  };

  return (
    <article key={item.id} className="quiz-card">
      <div className="quiz-meta">
        <div className="quiz-tags">
          <span className="tag tag-amber">小老師捉蟲</span>
          <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
          <span className="tag tag-soft">第 {idx + 1} / {items.length} 句</span>
        </div>
        {!submitted && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              if (!showHint) {
                setShowHint(true);
                onUseHint?.();
              }
            }}
          >
            <Lightbulb size={15} />
            <span className="btn-label">提示</span>
          </button>
        )}
      </div>

      <div>
        <h2 style={{ fontSize: '1.15rem', marginBottom: 6 }}>
          請喺下面句子入面，撳出<strong>寫錯咗（或者多餘）</strong>嗰個字：
        </h2>
      </div>

      {showHint && !submitted && (
        <div className="hint-box">
          <Lightbulb size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>小提示：{item.hint}</span>
        </div>
      )}

      <div className="word-tokens">
        {item.tokens.map((tok, i) => {
          let cls = 'token-btn';
          if (submitted) {
            if (i === item.wrongIndex) cls += ' is-answer-ok';
            else if (i === picked) cls += ' is-answer-bad';
          } else if (i === picked) {
            cls += ' is-picked';
          }
          return (
            <button
              key={`${tok}-${i}`}
              id={`proof-token-${i}`}
              type="button"
              className={cls}
              disabled={submitted}
              onClick={() => handlePickToken(i)}
            >
              {tok}
            </button>
          );
        })}
      </div>

      {submitted && (
        <FeedbackCard
          item={item}
          isCorrect={isCorrect}
          correctDisplay={`錯字係「${item.tokens[item.wrongIndex]}」 → 改做：${item.fix}`}
          onNext={next}
          nextLabel="捉下一隻蟲"
          extraTag={isCorrect ? `+${showHint ? 10 : 18} XP` : '記得留意呢個陷阱'}
        />
      )}
    </article>
  );
}

// 2. 句子重組（Sentence Builder）
function UnscrambleGame({ items, onRecordAnswer, onUseHint }) {
  const [idx, setIdx] = useState(0);
  const item = items[idx % items.length];
  const lvlMeta = LEVEL_META[item.level || 1] || LEVEL_META[1];

  const initialBank = useMemo(
    () => shuffle(item.words.map((w, i) => ({ id: `${i}-${w}`, word: w }))),
    [item]
  );

  const [selected, setSelected] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const remaining = initialBank.filter((t) => !selected.some((s) => s.id === t.id));

  const handleCheck = () => {
    const built = selected.map((s) => s.word).join(' ');
    const target = item.words.join(' ');
    const ok = built === target;
    setIsCorrect(ok);
    setSubmitted(true);
    onRecordAnswer({
      question: { ...item, prompt: item.zhPrompt },
      isCorrect: ok,
      userAnswer: built,
      rightAnswer: target,
      xpEarned: ok ? (showHint ? 12 : 20) : 4,
      isReviewMode: false,
    });
  };

  const next = () => {
    setIdx((n) => (n + 1) % items.length);
    setSelected([]);
    setSubmitted(false);
    setShowHint(false);
  };

  return (
    <article key={item.id} className="quiz-card">
      <div className="quiz-meta">
        <div className="quiz-tags">
          <span className="tag tag-rose">句子重組</span>
          <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
          <span className="tag tag-soft">第 {idx + 1} / {items.length} 句</span>
        </div>
        <div className="quiz-tools">
          <button
            type="button"
            className="icon-btn"
            onClick={() => speakEnglish(item.words.join(' '))}
          >
            <Volume2 size={15} />
            <span className="btn-label">聽答案</span>
          </button>
          {!submitted && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                if (!showHint) {
                  setShowHint(true);
                  onUseHint?.();
                }
              }}
            >
              <Lightbulb size={15} />
              <span className="btn-label">提示</span>
            </button>
          )}
        </div>
      </div>

      <div>
        <div className="muted" style={{ fontSize: '0.82rem', fontWeight: 700, marginBottom: 4 }}>
          請將以下英文詞語排成正確句子：
        </div>
        <h2 className="quiz-prompt">{item.zhPrompt}</h2>
      </div>

      {showHint && !submitted && (
        <div className="hint-box">
          <Lightbulb size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>小提示：{item.hint}</span>
        </div>
      )}

      <div className="word-tokens" aria-label="已排列句子">
        {selected.length === 0 ? (
          <span className="muted" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
            撳下面嘅字詞去砌句子……
          </span>
        ) : (
          selected.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`token-btn ${submitted ? (isCorrect ? 'is-answer-ok' : 'is-answer-bad') : 'is-picked'}`}
              disabled={submitted}
              onClick={() => setSelected((prev) => prev.filter((x) => x.id !== t.id))}
            >
              {t.word}
            </button>
          ))
        )}
      </div>

      {!submitted && (
        <>
          <div className="sentence-bank">
            {remaining.map((t) => (
              <button
                key={t.id}
                type="button"
                className="token-btn"
                onClick={() => setSelected((prev) => [...prev, t])}
              >
                {t.word}
              </button>
            ))}
          </div>
          <div className="flex-row" style={{ justifyContent: 'space-between' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setSelected([])}
              disabled={selected.length === 0}
            >
              <RotateCcw size={15} /> 清空重排
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={selected.length !== item.words.length}
              onClick={handleCheck}
            >
              <Check size={17} /> 檢查語序
            </button>
          </div>
        </>
      )}

      {submitted && (
        <FeedbackCard
          item={item}
          isCorrect={isCorrect}
          correctDisplay={item.words.join(' ')}
          onNext={next}
          nextLabel="砌下一句"
          extraTag={isCorrect ? `+${showHint ? 12 : 20} XP` : '留意英文語序'}
        />
      )}
    </article>
  );
}

// 3. 句型升級挑戰（Sentence Upgrade）
function UpgradeGame({ items, onRecordAnswer, onUseHint }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const item = items[idx % items.length];
  const lvlMeta = LEVEL_META[item.level || 1] || LEVEL_META[1];
  const shuffledOpts = useMemo(() => shuffle(item.options), [item]);

  const handlePick = (opt) => {
    if (submitted) return;
    setPicked(opt);
    const ok = opt === item.answer;
    setIsCorrect(ok);
    setSubmitted(true);
    onRecordAnswer({
      question: { ...item, prompt: item.original },
      isCorrect: ok,
      userAnswer: opt,
      rightAnswer: item.answer,
      xpEarned: ok ? (showHint ? 12 : 20) : 4,
      isReviewMode: false,
    });
  };

  const next = () => {
    setIdx((n) => (n + 1) % items.length);
    setPicked(null);
    setSubmitted(false);
    setShowHint(false);
  };

  return (
    <article key={item.id} className="quiz-card">
      <div className="quiz-meta">
        <div className="quiz-tags">
          <span className="tag tag-teal">句型升級挑戰</span>
          <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
          <span className="tag tag-soft">第 {idx + 1} / {items.length} 題</span>
        </div>
        <div className="quiz-tools">
          <button
            type="button"
            className="icon-btn"
            onClick={() => speakEnglish(item.answer)}
          >
            <Volume2 size={15} />
            <span className="btn-label">聽示範</span>
          </button>
          {!submitted && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                if (!showHint) {
                  setShowHint(true);
                  onUseHint?.();
                }
              }}
            >
              <Lightbulb size={15} />
              <span className="btn-label">提示</span>
            </button>
          )}
        </div>
      </div>

      <div className="surface-soft">
        <div className="muted" style={{ fontSize: '0.78rem', fontWeight: 700, marginBottom: 4 }}>
          普通原句
        </div>
        <div style={{ fontSize: '1.08rem', fontWeight: 700 }}>{item.original}</div>
        <div style={{ fontSize: '0.84rem', color: 'var(--teal-600)', fontWeight: 700, marginTop: 6 }}>
          升級任務：{item.goal}
        </div>
      </div>

      {showHint && !submitted && (
        <div className="hint-box">
          <Lightbulb size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>小提示：{item.hint}</span>
        </div>
      )}

      <div className="options-grid" style={{ gridTemplateColumns: '1fr' }}>
        {shuffledOpts.map((opt, i) => {
          let cls = 'option-btn';
          if (submitted) {
            if (opt === item.answer) cls += ' correct';
            else if (opt === picked) cls += ' wrong';
          }
          return (
            <button
              key={opt}
              type="button"
              className={cls}
              disabled={submitted}
              onClick={() => handlePick(opt)}
            >
              <span className="option-key">{String.fromCharCode(65 + i)}</span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {submitted && (
        <FeedbackCard
          item={item}
          isCorrect={isCorrect}
          correctDisplay={item.answer}
          onNext={next}
          nextLabel="挑戰下一題"
          extraTag={isCorrect ? `+${showHint ? 12 : 20} XP` : '寫作升級要點'}
        />
      )}
    </article>
  );
}
