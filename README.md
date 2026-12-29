# Katie改進計劃 — 互動英文文法與寫作網頁（小學至大學 · 6,000 題）

專為香港學生設計嘅互動英文練習網頁，由 **小學 P5–P6** 起步，難度循序漸進升到 **初中、高中、HKDSE 衝星及大學／學術程度（Lv.1 → Lv.5）**。重點加強 **Grammar（易混淆字、時態文法、介詞）** 同 **寫作（捉蟲改錯、句子重組、句型升級）**，支援電腦與手機響應式操作。

## 主要功能
- **6 大範疇 × 各 1,000 題 ＝ 共 6,000 題漸進題庫**（按需懶加載，初始載入依然極快）：
  - **Lv.1 小學 P5–P6 → Lv.2 初中 S1–S3 → Lv.3 高中 S4–S5 → Lv.4 DSE 衝星 → Lv.5 大學 / 學術**（每級 200 題）
  - 支援 **「自動漸進」**（連啱 5 題自動升一級、連錯 3 題溫柔降一級）或手動切換任意等級試做／預覽。
  - 題庫由 `scripts/generateQuestionBank.mjs` 產生及驗證（存於 `public/bank/*.json`），可隨時執行 `node scripts/generateQuestionBank.mjs` 重建驗證。
- **真實每日 30 分鐘計時 & 逐分鐘欠時累計**：
  - 只計算活躍學習時間；切換分頁／鎖屏或超過 **60 秒無操作** 即自動暫停。
  - 香港時間（`Asia/Hong_Kong`）00:00 結算；當日未做完嘅分鐘數**無上限逐分鐘累計**到第二日。
  - **冇抵銷獎勵**：今日多做 15 分鐘只會記錄真實學習時間，明日目標依然保持 30 分鐘。
- **四合一答錯中文回饋**：
  - 簡單易明 **中文解釋**
  - **正確例句**（附英式英語 TTS 語音朗讀）
  - **易錯對比**（錯 vs 啱並列）
  - **記憶口訣**
- **A–D 全套互動學習功能**：
  - 伴讀小狗 **Mochi** 經驗值升級、連勝火苗、榮譽徽章、60 秒快答熱身
  - **錯題重溫本**（答啱 2 次自動畢業清倉，支援全部 6,000 題快照）、作答前**提示按鈕**、隨時彈出**文法速查卡**
  - **寫作銜接小遊戲**：小老師捉蟲（Proofreading）、句子重組、句型升級挑戰
  - **家長報告**：7 日真實學習時間圖表、各範疇答對率、6 大範疇難度與進度格（`Lv.1–Lv.5`、`已掌握 / 1,000`）、**Email 一鍵寄出報告**（另支援複製文字／mailto）

## 本地即開即用
```bash
npm install
npm run dev
```
> 未連接 Supabase / Resend 前，網頁會自動以瀏覽器 `localStorage` 本地模式運作，所有題目、計時、錯題本、速查卡都可以即刻試玩。

## 放上 GitHub 並免費部署（Vercel + Supabase + Resend）

### 1. 推上 GitHub
```bash
git init
git add .
git commit -m "Initial commit: Katie improvement plan"
git branch -M main
git remote add origin https://github.com/你的帳號/katie-english-plan.git
git push -u origin main
```

### 2. 部署到 Vercel（自動支援 `/api/send-report` 安全寄 Email）
1. 登入 [vercel.com](https://vercel.com)，撳 **Add New → Project**，揀選你嘅 GitHub Repo。
2. Framework 會自動識別為 **Vite**，直接按 Deploy。

### 3. 開啟雲端跨裝置同步（Supabase 免費方案）
1. 建立免費 Supabase 專案。
2. 去 **SQL Editor** 執行本專案入面嘅 `supabase/schema.sql`。
3. 喺 Vercel **Settings → Environment Variables** 加入：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. 喺電腦同手機打開網頁，去 **「報告」頁 → 設定** 輸入同一組「家庭同步代碼」（例如 `katie-home-2026`），即可雙向即時同步！

### 4. 開啟自動寄送 Email 報告（Resend 免費方案）
1. 登入 [resend.com](https://resend.com) 取得 API Key。
2. 喺 Vercel **Settings → Environment Variables** 加入：
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`（未驗證自訂域名時可用 `Katie改進計劃 <onboarding@resend.dev>`，留意未驗證前只可寄去自己註冊 Resend 嘅 Email）
3. Redeploy 一次，之後去「報告」頁填寫爸爸媽媽 Email，撳「立即寄送 Email」即可！
