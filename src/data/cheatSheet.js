// 文法速查卡 (Cheat Sheet) — 專為香港小五小六溫習設計

export const CHEAT_SECTIONS = [
  {
    id: 'preps',
    title: 'in / on / at 金字塔',
    subtitle: '時間同地點最易撈亂嘅介詞',
    rows: [
      { key: 'IN（大範圍）', usage: '年份、月份、季節、早/午/晚、城市/國家', example: 'in 2026 · in October · in winter · in the morning · in Hong Kong' },
      { key: 'ON（特定日/面）', usage: '日期、星期幾、星期幾嘅早午晚、交通特殊例', example: 'on 15th May · on Friday · on Saturday evening · on foot' },
      { key: 'AT（準確點）', usage: '鐘點時間、夜晚/正午、節日、細地點', example: 'at 7:30 · at night · at noon · at Christmas · at the station' },
      { key: '常見固定搭配', usage: '死記唔好轉錯！', example: 'good at · interested in · afraid of · proud of · famous for · different from · wait for · listen to · depend on' },
    ],
  },
  {
    id: 'tenses',
    title: '時態標記字',
    subtitle: '睇關鍵字即刻揀啱時態',
    rows: [
      { key: 'Simple Present', usage: 'every day, always, usually, often（he/she/it 加 -s）', example: 'She reads every night. / He doesn’t like spicy food.' },
      { key: 'Present Continuous', usage: 'now, right now, Look!, Listen!（am/is/are + V-ing）', example: 'Look! The cat is chasing a butterfly.' },
      { key: 'Simple Past', usage: 'yesterday, last ___, ___ ago, in 2022', example: 'We went to Tokyo last year. / Did you finish it?' },
      { key: 'Past Continuous', usage: 'while + 長動作（was/were + V-ing）', example: 'While I was walking home, it started to rain.' },
      { key: 'Present Perfect', usage: 'since（起點）, for（段）, already, yet（疑問/否定）, just, ever', example: 'I have lived here since 2016 / for ten years.' },
      { key: 'First Conditional', usage: 'If + Simple Present, will + 原形', example: 'If it rains tomorrow, we will stay at home.' },
    ],
  },
  {
    id: 'confusing',
    title: '十大易混淆字',
    subtitle: 'P5–P6 每次默書考試必出',
    rows: [
      { key: 'borrow vs lend', usage: 'borrow 借入；lend 借出（lend + 人 + 物）', example: 'May I borrow your pen? / Please lend me your pen.' },
      { key: 'fun vs funny', usage: 'fun 好玩（不可數）；funny 好笑滑稽', example: 'We had great fun. / That clown is very funny.' },
      { key: '-ed vs -ing', usage: '人嘅感受用 -ed；事物令人覺得用 -ing', example: 'I am excited about the exciting trip.' },
      { key: 'say vs tell vs speak', usage: 'say + 說話；tell + 人；speak + 語言', example: 'Tell me the truth. / She speaks English.' },
      { key: 'bring vs take', usage: 'bring 帶過嚟；take 帶去嗰邊', example: 'Bring your book here. / Take this bag home.' },
      { key: 'listen to vs hear', usage: 'listen to 專心聽；hear 自然聽到（冇 to）', example: 'Listen to the teacher. / I can hear a bird.' },
      { key: 'spend vs cost vs take', usage: '人 spend (+V-ing)；物 cost；It takes 人 to V', example: 'I spent 30 mins reading. / It cost $40.' },
      { key: 'too vs either', usage: '肯定句尾用 too；否定句尾用 either', example: 'I like it too. / I do not like it either.' },
      { key: 'a few vs a little', usage: 'a few 配可數複數；a little 配不可數', example: 'a few apples / a little water' },
      { key: 'win vs beat', usage: 'win 贏比賽/獎；beat 打敗對手/隊伍', example: 'We beat Class 6B and won the cup.' },
    ],
  },
  {
    id: 'writing',
    title: '寫作戒錯與升級',
    subtitle: '避開港式英文 Chinglish 攞高分',
    rows: [
      { key: '唔好雙重連接詞', usage: '一句唔可以同時有 although+but / because+so', example: '✓ Although it rained, we went out. (刪去 but)' },
      { key: '電器唔用 open/close', usage: '燈、冷氣、電視用 turn on / turn off', example: '✓ Please turn off the light.' },
      { key: '唔好講 very like', usage: '改用 really like 或 like ... very much', example: '✓ I really like reading detective stories.' },
      { key: '冇多餘介詞/副詞', usage: 'discuss / return / agree / go home 記住精簡', example: '✓ discuss the plan · return the book · I agree · go home' },
      { key: 'Look forward to', usage: '呢個 to 係介詞，後面一定加 V-ing！', example: '✓ I look forward to seeing you soon.' },
      { key: '高分升級連接詞', usage: '代替普通 and / so / because / then', example: 'Since · As soon as · Unless · so...that · not only...but also · Overjoyed' },
    ],
  },
];
