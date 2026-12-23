// Vercel Serverless Function: POST /api/send-report
// 使用 Resend 安全寄送每日學習報告俾爸爸媽媽（API Key 只存在伺服器端環境變數，不會暴露喺 GitHub 前端！）

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Katie改進計劃 <onboarding@resend.dev>';

  if (!apiKey) {
    return res.status(503).json({
      error: '尚未於 Vercel 環境變數設定 RESEND_API_KEY，暫時未能自動寄信。',
    });
  }

  try {
    const { to, subject, html, text } = req.body || {};
    if (!to || !subject || (!html && !text)) {
      return res.status(400).json({ error: '缺少收件人 Email、主旨或報告內容。' });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: Array.isArray(to) ? to : [to],
        subject,
        html,
        text,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.message || 'Resend 寄信失敗，請檢查收件電郵及發件域名設定。',
      });
    }

    return res.status(200).json({ ok: true, id: data.id });
  } catch (err) {
    return res.status(500).json({ error: err?.message || '伺服器錯誤，寄送失敗。' });
  }
}
