import { CATEGORIES } from '../data/questions';
import { formatMinutesText, getProjectedTomorrow } from './storage';

export function buildReportData(dayRecord, settings) {
  const { shortfallSec, tomorrowTargetSec } = getProjectedTomorrow(dayRecord);
  const accuracy =
    dayRecord.questionCount > 0
      ? Math.round((dayRecord.correctCount / dayRecord.questionCount) * 100)
      : 0;
  const metGoal = dayRecord.activeSec >= dayRecord.targetSec;

  const categorySummary = Object.entries(dayRecord.byCategory || {}).map(([key, val]) => ({
    key,
    label: CATEGORIES[key]?.label || key,
    total: val.total,
    correct: val.correct,
    accuracy: val.total > 0 ? Math.round((val.correct / val.total) * 100) : 0,
  }));

  // 搵出最弱一項
  const sortedWeak = [...categorySummary].sort((a, b) => a.accuracy - b.accuracy);
  const weakest = sortedWeak.length > 0 && sortedWeak[0].accuracy < 100 ? sortedWeak[0] : null;

  return {
    studentName: settings?.studentDisplayName || 'Katie',
    dateKey: dayRecord.dateKey,
    baseTargetText: formatMinutesText(dayRecord.baseTargetSec),
    carryOverText: formatMinutesText(dayRecord.carryOverSec),
    carryOverSec: dayRecord.carryOverSec,
    targetText: formatMinutesText(dayRecord.targetSec),
    activeText: formatMinutesText(dayRecord.activeSec),
    pausedCount: dayRecord.pausedCount || 0,
    pausedText: formatMinutesText(dayRecord.pausedSec || 0),
    shortfallText: formatMinutesText(shortfallSec),
    tomorrowTargetText: formatMinutesText(tomorrowTargetSec),
    metGoal,
    questionCount: dayRecord.questionCount || 0,
    correctCount: dayRecord.correctCount || 0,
    accuracy,
    hintCount: dayRecord.hintCount || 0,
    categorySummary,
    weakest,
    topMistakes: (dayRecord.wrongItems || []).slice(-5).reverse(),
  };
}

export function buildPlainTextReport(dayRecord, settings) {
  const r = buildReportData(dayRecord, settings);
  const lines = [
    `【${r.studentName}改進計劃】每日學習報告 (${r.dateKey})`,
    `------------------------------------`,
    `今日目標：${r.targetText}（基本 ${r.baseTargetText} + 昨日累計欠時 ${r.carryOverText}）`,
    `真實活躍學習時間：${r.activeText}`,
    `自動暫停次數：${r.pausedCount} 次（暫停總計 ${r.pausedText}）`,
    `狀態：${r.metGoal ? '已達標！今日完成晒啦' : `尚欠 ${r.shortfallText}（將逐分鐘累計去明日）`}`,
    `明日目標：${r.tomorrowTargetText}`,
    ``,
    `作答表現：${r.correctCount} / ${r.questionCount} 題（正確率 ${r.accuracy}%）｜使用提示 ${r.hintCount} 次`,
  ];

  if (r.categorySummary.length > 0) {
    lines.push('', '各類別表現：');
    r.categorySummary.forEach((c) => {
      lines.push(`- ${c.label}：${c.correct}/${c.total} (${c.accuracy}%)`);
    });
  }

  if (r.weakest) {
    lines.push('', `建議重點加強：${r.weakest.label}（目前正確率 ${r.weakest.accuracy}%）`);
  }

  if (r.topMistakes.length > 0) {
    lines.push('', '今日重點錯題：');
    r.topMistakes.forEach((m, i) => {
      lines.push(`${i + 1}. [${CATEGORIES[m.category]?.label || m.category}] ${m.prompt}`);
      lines.push(`   正確答案：${m.rightAnswer}｜意思：${m.zh}`);
    });
  }

  return lines.join('\n');
}

export function buildHtmlEmailReport(dayRecord, settings) {
  const r = buildReportData(dayRecord, settings);
  const catRows = r.categorySummary
    .map(
      (c) => `
      <tr>
        <td style="padding:8px 10px;border-bottom:1px solid #ece6da;">${c.label}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #ece6da;text-align:center;">${c.correct}/${c.total}</td>
        <td style="padding:8px 10px;border-bottom:1px solid #ece6da;text-align:right;font-weight:700;color:${c.accuracy >= 80 ? '#0b7e73' : '#d14835'};">${c.accuracy}%</td>
      </tr>`
    )
    .join('');

  const mistakeRows = r.topMistakes
    .map(
      (m) => `
      <div style="background:#fff;border:1px solid #f4c6cf;border-radius:10px;padding:10px 12px;margin-bottom:8px;">
        <div style="font-size:12px;color:#a62c3f;font-weight:700;">${CATEGORIES[m.category]?.label || m.category}</div>
        <div style="font-size:14px;color:#22292f;font-weight:700;margin:3px 0;">${escapeHtml(m.prompt)}</div>
        <div style="font-size:13px;color:#0b7e73;"><strong>正確：</strong>${escapeHtml(m.rightAnswer)}</div>
        <div style="font-size:12px;color:#535f6b;margin-top:2px;">${escapeHtml(m.zh)}</div>
      </div>`
    )
    .join('');

  return `
  <div style="font-family:'Helvetica Neue',Arial,'Noto Sans TC',sans-serif;background:#faf6ee;padding:24px;color:#22292f;">
    <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:18px;border:1px solid #e9e1d2;overflow:hidden;">
      <div style="background:${r.metGoal ? '#0f9d8f' : '#e85d4a'};color:#ffffff;padding:20px 24px;">
        <div style="font-size:12px;opacity:0.9;font-weight:700;">${r.studentName}改進計劃 · 每日學習報告</div>
        <h2 style="margin:6px 0 0;font-size:22px;">${r.dateKey} ${r.metGoal ? '已達標完成' : '未達標（已累計明日）'}</h2>
      </div>
      <div style="padding:22px 24px;">
        <div style="display:flex;gap:12px;flex-wrap:wrap;margin-bottom:16px;">
          <div style="flex:1;min-width:120px;background:#faf6ee;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#7e8994;">真實活躍時間</div>
            <div style="font-size:20px;font-weight:800;color:#22292f;">${r.activeText}</div>
          </div>
          <div style="flex:1;min-width:120px;background:#faf6ee;padding:12px;border-radius:12px;">
            <div style="font-size:12px;color:#7e8994;">今日目標</div>
            <div style="font-size:20px;font-weight:800;color:#22292f;">${r.targetText}</div>
          </div>
        </div>
        <p style="font-size:13px;color:#535f6b;margin:0 0 14px;line-height:1.6;">
          • 目標明細：基本 ${r.baseTargetText} ＋ 昨日欠時累計 ${r.carryOverText}<br/>
          • 明日目標：<strong>${r.tomorrowTargetText}</strong>（多做唔會抵銷明日 30 分鐘）<br/>
          • 防發呆暫停記錄：${r.pausedCount} 次（共 ${r.pausedText}）<br/>
          • 作答表現：<strong>${r.correctCount}/${r.questionCount}</strong> 題（正確率 <strong>${r.accuracy}%</strong>）｜使用提示 ${r.hintCount} 次
        </p>
        ${
          catRows
            ? `<h3 style="font-size:15px;margin:18px 0 8px;">各類別答對率</h3>
               <table style="width:100%;border-collapse:collapse;font-size:13px;">${catRows}</table>`
            : ''
        }
        ${
          r.weakest
            ? `<div style="margin-top:14px;background:#fdf1e2;border-radius:10px;padding:10px 14px;font-size:13px;color:#8b4e0d;">
                 <strong>重點跟進建議：</strong>${r.weakest.label}（今日正確率 ${r.weakest.accuracy}%），可以喺屋企多睇速查卡重溫。
               </div>`
            : ''
        }
        ${
          mistakeRows
            ? `<h3 style="font-size:15px;margin:20px 0 8px;">今日錯題摘要（最多 5 題）</h3>${mistakeRows}`
            : ''
        }
      </div>
    </div>
  </div>`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function sendParentEmailReport(dayRecord, settings) {
  const to = settings?.parentEmail?.trim();
  if (!to) {
    return { ok: false, error: '請先填寫爸爸媽媽嘅 Email 地址。' };
  }

  const r = buildReportData(dayRecord, settings);
  const subject = `【${r.studentName}改進計劃】${r.dateKey} 學習報告（真實 ${r.activeText} / 目標 ${r.targetText}）`;
  const html = buildHtmlEmailReport(dayRecord, settings);
  const text = buildPlainTextReport(dayRecord, settings);

  try {
    const res = await fetch('/api/send-report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ to, subject, html, text }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        error:
          data?.error ||
          '目前未連接雲端寄信服務（部署到 Vercel 並設定 RESEND_API_KEY 後即可一鍵直寄）。你可以先用「複製文字報告」或「用電郵程式開啟」。',
      };
    }
    return { ok: true, id: data.id };
  } catch {
    return {
      ok: false,
      error:
        '目前為本地試玩模式，未能呼叫 /api/send-report 寄信。部署至 Vercel 並填入 RESEND_API_KEY 後即可自動寄出！',
    };
  }
}

export function buildMailtoHref(dayRecord, settings) {
  const to = encodeURIComponent(settings?.parentEmail?.trim() || '');
  const r = buildReportData(dayRecord, settings);
  const subject = encodeURIComponent(
    `【${r.studentName}改進計劃】${r.dateKey} 學習報告（${r.activeText}）`
  );
  const body = encodeURIComponent(buildPlainTextReport(dayRecord, settings));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
