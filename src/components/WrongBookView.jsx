import { BookmarkX, CheckCircle2, Play, Trash2, Volume2 } from 'lucide-react';
import { ALL_QUESTIONS_BY_ID, CATEGORIES, LEVEL_META } from '../data/questions';
import { getCachedQuestionById } from '../utils/bankLoader';
import { speakEnglish } from '../utils/tts';

export default function WrongBookView({
  wrongBook,
  clearedCount,
  onStartReview,
  onMarkCleared,
  onOpenWriting,
}) {
  const entries = Object.values(wrongBook || {})
    .map((entry) => {
      const q = ALL_QUESTIONS_BY_ID[entry.id] || getCachedQuestionById(entry.id) || entry.snapshot || null;
      return { ...entry, question: q };
    })
    .filter((e) => Boolean(e.question))
    .sort((a, b) => (b.lastMissedAt || 0) - (a.lastMissedAt || 0));

  const quizReviewable = entries.filter(
    (e) => e.question.type === 'mc' || e.question.type === 'fill'
  );

  return (
    <div className="quiz-wrap" style={{ maxWidth: 780 }}>
      <div className="flex-between">
        <div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>錯題重溫本</h1>
          <p className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            答錯嘅題目會自動記低（支援全部 6,000 題），清倉模式答啱 2 次就自動畢業！已清倉 {clearedCount || 0} 題。
          </p>
        </div>
        {quizReviewable.length > 0 && (
          <button
            id="wrongbook-start-review-btn"
            type="button"
            className="btn btn-primary"
            onClick={() => onStartReview(quizReviewable.map((e) => e.question))}
          >
            <Play size={16} /> 錯題清倉 ({quizReviewable.length} 題)
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="surface-card empty-state">
          <CheckCircle2 size={46} color="var(--teal-500)" />
          <h2>好乾淨！暫時冇錯題喎</h2>
          <p style={{ maxWidth: '40ch', fontWeight: 600 }}>
            每次做練習答錯，啲易錯題就會自動出現喺呢度，方便 Katie 用四合一中文解釋再重溫清倉。
          </p>
        </div>
      ) : (
        <div className="wrong-list">
          {entries.map((entry) => {
            const q = entry.question;
            const cat = CATEGORIES[q.category] || { label: q.category, color: 'soft' };
            const lvlMeta = LEVEL_META[q.level || entry.level || 1] || LEVEL_META[1];
            const isWriting = q.category === 'proofreading' || q.category === 'unscramble' || q.category === 'upgrade';
            const displayPrompt =
              q.prompt ||
              q.zhPrompt ||
              q.original ||
              (q.tokens ? q.tokens.join(' ') : '');
            const displayAnswer =
              q.answer ||
              entry.rightAnswer ||
              (q.words ? q.words.join(' ') : '') ||
              (q.tokens ? `${q.tokens[q.wrongIndex]} → ${q.fix}` : '');

            return (
              <div key={entry.id} className="wrong-item">
                <div className="wrong-item-head">
                  <div className="flex-row">
                    <span className={`tag tag-${cat.color}`}>{cat.label}</span>
                    <span className={`tag tag-${lvlMeta.color}`}>{lvlMeta.short}</span>
                    <span className="tag tag-soft">錯咗 {entry.misses || 1} 次</span>
                    {!isWriting && (
                      <span className="tag tag-teal">
                        清倉進度 {entry.reviewStreak || 0}/2
                      </span>
                    )}
                  </div>
                  <div className="flex-row">
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="朗讀"
                      onClick={() => speakEnglish(displayAnswer)}
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      title="手動標記已識"
                      onClick={() => onMarkCleared(entry.id)}
                    >
                      <Trash2 size={14} />
                      <span className="btn-label">已識</span>
                    </button>
                  </div>
                </div>

                <div style={{ fontWeight: 700, fontSize: '1rem' }}>{displayPrompt}</div>
                <div style={{ fontSize: '0.88rem', color: 'var(--teal-600)', fontWeight: 700 }}>
                  正確：{displayAnswer}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
                  {q.zh}
                </div>
                {q.tip && (
                  <div
                    style={{
                      fontSize: '0.82rem',
                      background: 'var(--amber-100)',
                      color: '#7a450d',
                      padding: '7px 10px',
                      borderRadius: 10,
                      fontWeight: 700,
                    }}
                  >
                    口訣：{q.tip}
                  </div>
                )}
                {isWriting && (
                  <div>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenWriting}>
                      <BookmarkX size={14} /> 去寫作小遊戲再練
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
