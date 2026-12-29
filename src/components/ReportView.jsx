import { useState, useMemo } from 'react';
import {
  Mail,
  Copy,
  Cloud,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Save,
  RotateCcw,
} from 'lucide-react';
import {
  addDaysToDateKey,
  formatMinutesText,
  getHKDateKey,
  getProjectedTomorrow,
  isCloudConfigured,
} from '../utils/storage';
import {
  buildMailtoHref,
  buildPlainTextReport,
  buildReportData,
  sendParentEmailReport,
} from '../utils/emailReport';
import { CATEGORIES, COUNTS_BY_CATEGORY, LEVEL_META } from '../data/questions';

export default function ReportView({
  state,
  todayRecord,
  onUpdateSettings,
  onMarkReportSent,
  onSyncNow,
  onShowToast,
  onResetAllData,
}) {
  const { settings, days } = state;
  const [sending, setSending] = useState(false);
  const [sendResult, setSendResult] = useState(null); // { ok, msg }
  const [syncing, setSyncing] = useState(false);

  // Settings form local copy
  const [parentEmail, setParentEmail] = useState(settings.parentEmail || '');
  const [studentName, setStudentName] = useState(settings.studentDisplayName || 'Katie');
  const [familyCode, setFamilyCode] = useState(settings.familyCode || '');
  const [supabaseUrl, setSupabaseUrl] = useState(settings.supabaseUrl || '');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState(settings.supabaseAnonKey || '');

  const report = useMemo(
    () => buildReportData(todayRecord, settings),
    [todayRecord, settings]
  );

  const { shortfallSec, tomorrowTargetSec } = getProjectedTomorrow(todayRecord);

  // Last 7 HK days chart data
  const weekSeries = useMemo(() => {
    const todayKey = getHKDateKey();
    const list = [];
    for (let i = 6; i >= 0; i--) {
      const k = addDaysToDateKey(todayKey, -i);
      const rec = days[k];
      const mins = rec ? Math.round((rec.activeSec || 0) / 60) : 0;
      const targetMins = rec ? Math.round((rec.targetSec || 1800) / 60) : 30;
      list.push({
        key: k,
        label: i === 0 ? '今日' : k.slice(5),
        mins,
        targetMins,
        met: rec ? rec.activeSec >= rec.targetSec : false,
      });
    }
    return list;
  }, [days]);

  const maxBarMins = Math.max(30, ...weekSeries.map((w) => Math.max(w.mins, 30)));

  // Aggregate overall category accuracy across all recorded days
  const overallCats = useMemo(() => {
    const totals = {};
    Object.values(days || {}).forEach((d) => {
      Object.entries(d.byCategory || {}).forEach(([k, v]) => {
        if (!totals[k]) totals[k] = { total: 0, correct: 0 };
        totals[k].total += v.total || 0;
        totals[k].correct += v.correct || 0;
      });
    });
    return Object.entries(totals)
      .map(([k, v]) => ({
        key: k,
        label: CATEGORIES[k]?.label || k,
        total: v.total,
        correct: v.correct,
        accuracy: v.total > 0 ? Math.round((v.correct / v.total) * 100) : 0,
      }))
      .sort((a, b) => a.accuracy - b.accuracy);
  }, [days]);

  const cloudReady = isCloudConfigured({
    supabaseUrl,
    supabaseAnonKey,
    familyCode,
  });

  const handleSaveSettings = (e) => {
    e.preventDefault();
    onUpdateSettings({
      parentEmail: parentEmail.trim(),
      studentDisplayName: studentName.trim() || 'Katie',
      familyCode: familyCode.trim(),
      supabaseUrl: supabaseUrl.trim(),
      supabaseAnonKey: supabaseAnonKey.trim(),
    });
    onShowToast('已儲存家長同雲端設定！');
  };

  const handleSendEmail = async () => {
    setSending(true);
    setSendResult(null);
    const effectiveSettings = {
      ...settings,
      parentEmail: parentEmail.trim(),
      studentDisplayName: studentName.trim() || 'Katie',
    };
    if (effectiveSettings.parentEmail !== settings.parentEmail) {
      onUpdateSettings(effectiveSettings);
    }
    const res = await sendParentEmailReport(todayRecord, effectiveSettings);
    setSending(false);
    if (res.ok) {
      onMarkReportSent();
      setSendResult({ ok: true, msg: '報告已成功寄去爸爸媽媽嘅 Email！' });
    } else {
      setSendResult({ ok: false, msg: res.error });
    }
  };

  const handleCopyText = async () => {
    const txt = buildPlainTextReport(todayRecord, {
      ...settings,
      studentDisplayName: studentName.trim() || 'Katie',
    });
    try {
      await navigator.clipboard.writeText(txt);
      onShowToast('已複製今日文字報告，可以直接貼上 WhatsApp / Email！');
    } catch {
      onShowToast('複製失敗，請手動選取內容。');
    }
  };

  const handleSyncClick = async () => {
    setSyncing(true);
    await onSyncNow({
      supabaseUrl: supabaseUrl.trim(),
      supabaseAnonKey: supabaseAnonKey.trim(),
      familyCode: familyCode.trim(),
      parentEmail: parentEmail.trim(),
      studentDisplayName: studentName.trim() || 'Katie',
    });
    setSyncing(false);
  };

  return (
    <div className="report-stack">
      <div className="flex-between">
        <div>
          <h1 style={{ fontSize: '1.45rem', fontWeight: 700 }}>家長學習報告 & 設定</h1>
          <p className="muted" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
            每日真實逐分鐘計算（多做唔抵銷聽日 30 分鐘），未做完嘅分鐘自動滾存累計去第二日。
          </p>
        </div>
        <span className={`tag ${report.metGoal ? 'tag-teal' : 'tag-coral'}`}>
          {report.metGoal ? '今日已達標' : `尚欠 ${report.shortfallText}`}
        </span>
      </div>

      {/* Today Key Metrics */}
      <section className="report-hero">
        <div className="stat-tile">
          <span className="stat-label">今日真實活躍時間</span>
          <span className="stat-value" style={{ color: report.metGoal ? 'var(--teal-600)' : 'var(--coral-600)' }}>
            {report.activeText}
          </span>
          <span className="stat-sub">
            暫停 {report.pausedCount} 次（共 {report.pausedText}）
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">今日總目標</span>
          <span className="stat-value">{report.targetText}</span>
          <span className="stat-sub">
            基本 30 分 + 昨日欠時 {report.carryOverText}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">明日預計目標</span>
          <span className="stat-value">{Math.ceil(tomorrowTargetSec / 60)} 分鐘</span>
          <span className="stat-sub">
            {shortfallSec > 0 ? `未完 ${formatMinutesText(shortfallSec)} 會累計` : '冇欠時，維持 30 分鐘'}
          </span>
        </div>
        <div className="stat-tile">
          <span className="stat-label">今日答題表現</span>
          <span className="stat-value">
            {report.questionCount > 0 ? `${report.accuracy}%` : '—'}
          </span>
          <span className="stat-sub">
            {report.correctCount}/{report.questionCount} 題 · 提示 {report.hintCount} 次
          </span>
        </div>
      </section>

      {/* Weekly Chart & Category Breakdown */}
      <section className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))' }}>
        <div className="surface-card">
          <div className="section-head">
            <h2 className="section-title">最近 7 日真實學習時間</h2>
            <span className="section-hint">單位：分鐘</span>
          </div>
          <div className="bar-chart">
            {weekSeries.map((d) => {
              const hPct = Math.round((d.mins / maxBarMins) * 100);
              return (
                <div key={d.key} className="bar-col">
                  <span className="bar-val">{d.mins}</span>
                  <div className="bar-track" title={`${d.key}: ${d.mins} / 目標 ${d.targetMins} 分鐘`}>
                    <div
                      className={`bar-fill ${d.met ? 'met' : ''}`}
                      style={{ height: `${Math.max(d.mins > 0 ? 6 : 2, hPct)}%` }}
                    />
                  </div>
                  <span className="bar-label">{d.label}</span>
                </div>
              );
            })}
          </div>
          <div className="muted" style={{ fontSize: '0.76rem', fontWeight: 600, marginTop: 10 }}>
            綠色＝當日已達標；珊瑚紅＝未達標（欠時已累計至翌日）。
          </div>
        </div>

        <div className="surface-card">
          <div className="section-head">
            <h2 className="section-title">各範疇累計答對率</h2>
            <span className="section-hint">最弱排最頂</span>
          </div>
          {overallCats.length === 0 ? (
            <div className="muted" style={{ padding: '24px 0', textAlign: 'center', fontWeight: 600 }}>
              做返幾題練習之後，呢度就會顯示邊類最強同最需要加強！
            </div>
          ) : (
            <div className="cat-bars">
              {overallCats.map((c) => (
                <div key={c.key} className="cat-row">
                  <div className="cat-row-head">
                    <span>{c.label}</span>
                    <span style={{ color: c.accuracy >= 80 ? 'var(--teal-600)' : 'var(--coral-600)' }}>
                      {c.correct}/{c.total} ({c.accuracy}%)
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className={`progress-fill ${c.accuracy >= 80 ? '' : 'coral'}`}
                      style={{ width: `${c.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Progressive Level Overview (6 x 1,000) */}
      <section className="surface-card">
        <div className="section-head">
          <h2 className="section-title">各範疇難度進度（小學 → 大學）</h2>
          <span className="section-hint">共 6,000 題 · 每項 1,000 題</span>
        </div>
        <div className="level-progress-grid">
          {['confusing', 'tenses', 'prepositions', 'proofreading', 'unscramble', 'upgrade'].map((catKey) => {
            const prog = state.categoryProgress?.[catKey] || { level: 1, mastered: [], answered: 0 };
            const lvl = LEVEL_META[prog.level || 1] || LEVEL_META[1];
            const masteredCount = prog.mastered?.length || 0;
            const total = COUNTS_BY_CATEGORY[catKey] || 1000;
            const pct = Math.min(100, Math.round((masteredCount / total) * 100));
            return (
              <div key={catKey} className="level-prog-card">
                <div className="flex-between">
                  <strong style={{ fontSize: '0.9rem' }}>{CATEGORIES[catKey]?.label || catKey}</strong>
                  <span className={`tag tag-${lvl.color}`}>{lvl.short}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${Math.max(masteredCount > 0 ? 3 : 0, pct)}%` }} />
                </div>
                <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                  已掌握 {masteredCount} / {total} 題（{pct}%）
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Email Report Sender & Preview */}
      <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="flex-between">
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Mail size={19} color="var(--coral-500)" /> 發送每日報告俾爸爸媽媽
            </h2>
            <p className="muted" style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: 2 }}>
              {todayRecord.reportSentAt
                ? `今日報告已於 ${new Date(todayRecord.reportSentAt).toLocaleTimeString('zh-HK', { hour: '2-digit', minute: '2-digit' })} 寄出`
                : '部署到 Vercel 並填入 Resend Key 後即可一鍵直寄 HTML 報告；本地亦支援複製或開電郵程式。'}
            </p>
          </div>
          <div className="flex-row">
            <button
              id="report-send-email-btn"
              type="button"
              className="btn btn-primary btn-sm"
              disabled={sending}
              onClick={handleSendEmail}
            >
              <Mail size={15} /> {sending ? '寄送中...' : '立即寄送 Email'}
            </button>
            <button
              id="report-copy-btn"
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleCopyText}
            >
              <Copy size={15} /> 複製文字報告
            </button>
            <a
              className="btn btn-ghost btn-sm"
              href={buildMailtoHref(todayRecord, {
                ...settings,
                parentEmail: parentEmail.trim(),
                studentDisplayName: studentName.trim() || 'Katie',
              })}
            >
              <ExternalLink size={15} /> 電郵程式開啟
            </a>
          </div>
        </div>

        {sendResult && (
          <div className={`notice-banner ${sendResult.ok ? 'success' : 'warn'}`}>
            {sendResult.ok ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{sendResult.msg}</span>
          </div>
        )}

        <div className="email-preview-frame">
          <div style={{ fontWeight: 800, marginBottom: 6 }}>
            報告預覽（收件人：{parentEmail.trim() || '未填寫 Email'}）
          </div>
          <pre
            style={{
              margin: 0,
              whiteSpace: 'pre-wrap',
              fontFamily: 'var(--font-body)',
              fontSize: '0.84rem',
              color: 'var(--ink-secondary)',
            }}
          >
            {buildPlainTextReport(todayRecord, {
              ...settings,
              studentDisplayName: studentName.trim() || 'Katie',
            })}
          </pre>
        </div>
      </section>

      {/* Parent Email & Supabase Cloud Sync Settings */}
      <section className="surface-card">
        <div className="flex-between" style={{ marginBottom: 14 }}>
          <div>
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Cloud size={19} color="var(--teal-500)" /> 家長 Email 與雲端跨裝置同步設定
            </h2>
            <p className="muted" style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: 2 }}>
              電腦同手機輸入同一組「家庭同步代碼」即可即時同步進度；未設定時會自動用本地儲存即開即用。
            </p>
          </div>
          <span className={`tag ${cloudReady ? 'tag-teal' : 'tag-soft'}`}>
            {cloudReady ? '雲端同步已設定' : '目前為本地模式'}
          </span>
        </div>

        <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="setting-parent-email">爸爸媽媽接收報告 Email</label>
              <input
                id="setting-parent-email"
                type="email"
                placeholder="例如 parents@example.com"
                value={parentEmail}
                onChange={(e) => setParentEmail(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="setting-student-name">學生稱呼</label>
              <input
                id="setting-student-name"
                type="text"
                placeholder="Katie"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="setting-family-code">家庭同步代碼（電腦與手機一致）</label>
              <input
                id="setting-family-code"
                type="text"
                placeholder="例如 katie-2026-home"
                value={familyCode}
                onChange={(e) => setFamilyCode(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="setting-supabase-url">Supabase Project URL（選填）</label>
              <input
                id="setting-supabase-url"
                type="url"
                placeholder="https://xxxx.supabase.co"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="setting-supabase-key">Supabase Anon Public Key（選填；部署 Vercel 後可用環境變數自動帶入）</label>
            <input
              id="setting-supabase-key"
              type="text"
              placeholder="eyJhbGciOi..."
              value={supabaseAnonKey}
              onChange={(e) => setSupabaseAnonKey(e.target.value)}
            />
          </div>

          <div className="flex-between">
            <div className="flex-row">
              <button id="settings-save-btn" type="submit" className="btn btn-teal btn-sm">
                <Save size={15} /> 儲存設定
              </button>
              <button
                id="settings-sync-btn"
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={syncing || !cloudReady}
                onClick={handleSyncClick}
              >
                <RefreshCw size={15} /> {syncing ? '同步中...' : '立即雲端同步'}
              </button>
            </div>
            <button
              id="settings-reset-btn"
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--rose-500)' }}
              onClick={onResetAllData}
            >
              <RotateCcw size={14} /> 重設本地試玩紀錄
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
