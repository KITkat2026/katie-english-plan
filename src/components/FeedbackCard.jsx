import { CheckCircle2, XCircle, Volume2, BookOpen, GitCompare, Lightbulb, ArrowRight } from 'lucide-react';
import { speakEnglish } from '../utils/tts';

export default function FeedbackCard({
  item,
  isCorrect,
  correctDisplay,
  onNext,
  nextLabel = '下一題',
  extraTag,
}) {
  return (
    <div
      className={`feedback-card ${isCorrect ? 'is-correct' : 'is-wrong'}`}
      role="status"
      aria-live="polite"
    >
      <div className="feedback-head">
        <div className="feedback-title">
          {isCorrect ? <CheckCircle2 size={22} /> : <XCircle size={22} />}
          <span>{isCorrect ? '答啱咗！做得好' : '差少少！一齊睇下意思同點解'}</span>
        </div>
        {extraTag && <span className={`tag ${isCorrect ? 'tag-teal' : 'tag-coral'}`}>{extraTag}</span>}
      </div>

      {!isCorrect && correctDisplay && (
        <div className="fb-block">
          <div className="fb-label">正確答案</div>
          <div className="fb-text" style={{ color: 'var(--teal-600)', fontWeight: 800 }}>
            {correctDisplay}
          </div>
        </div>
      )}

      <div className="feedback-grid">
        {/* 1. 中文解釋 */}
        <div className="fb-block">
          <div className="fb-label">
            <BookOpen size={13} /> 中文解釋
          </div>
          <div className="fb-text">{item.zh}</div>
        </div>

        {/* 2. 正確例句 */}
        {item.example && (
          <div className="fb-block">
            <div className="fb-label">正確例句（撳喇叭可以聽讀音）</div>
            <div className="fb-example-row">
              <div className="fb-text">{item.example}</div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => speakEnglish(item.example)}
                aria-label="朗讀例句"
                style={{ flexShrink: 0 }}
              >
                <Volume2 size={15} />
              </button>
            </div>
          </div>
        )}

        {/* 3. 易錯對比 */}
        {item.contrast && (
          <div className="fb-block">
            <div className="fb-label">
              <GitCompare size={13} /> 易錯對比
            </div>
            <div className="contrast-pair">
              <div className="contrast-box bad">{item.contrast.bad}</div>
              <div className="contrast-box good">{item.contrast.good}</div>
            </div>
          </div>
        )}

        {/* 4. 記憶口訣 */}
        {item.tip && (
          <div className="fb-block" style={{ background: 'var(--amber-100)' }}>
            <div className="fb-label" style={{ color: 'var(--amber-600)' }}>
              <Lightbulb size={13} /> 記憶口訣
            </div>
            <div className="fb-text" style={{ color: '#7a450d', fontWeight: 700 }}>
              {item.tip}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          id="quiz-next-btn"
          type="button"
          className={`btn ${isCorrect ? 'btn-teal' : 'btn-primary'}`}
          onClick={onNext}
        >
          {nextLabel}
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}
