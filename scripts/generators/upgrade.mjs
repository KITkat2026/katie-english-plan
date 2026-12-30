// Refined generator for 1,000 progressive Sentence Upgrade items — ZERO awkward verb+noun mismatches!

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const NAMES = ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan', 'Grace', 'Leo', 'Amy', 'Kevin', 'Mia'];
const TASKS = ['the essay', 'the report', 'the proposal', 'the research paper', 'the survey', 'the analysis', 'the presentation', 'the project', 'the field study', 'the draft', 'the review'];
const ISSUES = ['the technical problem', 'the scheduling conflict', 'the budget shortfall', 'the design flaw', 'the communication gap', 'the safety issue', 'the supply delay', 'the data discrepancy', 'the policy dispute', 'the staffing shortage'];

const ADJS = [
  { adj: 'heavy', noun: 'box', act: 'lift' },
  { adj: 'long', noun: 'article', act: 'finish' },
  { adj: 'hot', noun: 'soup', act: 'drink' },
  { adj: 'difficult', noun: 'puzzle', act: 'solve' },
  { adj: 'crowded', noun: 'train', act: 'board' },
  { adj: 'noisy', noun: 'hall', act: 'focus' },
  { adj: 'steep', noun: 'trail', act: 'climb' },
  { adj: 'tiny', noun: 'print', act: 'read' },
  { adj: 'complex', noun: 'chart', act: 'decode' },
  { adj: 'fragile', noun: 'vase', act: 'move' },
  { adj: 'tight', noun: 'schedule', act: 'adjust' },
];

// Strictly paired weather cause + indoor outcome!
const WEATHER_CAUSES = [
  { sent: 'It rained heavily.', lower: 'it rained heavily,', noun: 'the heavy rain' },
  { sent: 'Typhoon signals rose.', lower: 'typhoon signals rose,', noun: 'the typhoon warning' },
  { sent: 'A thunderstorm rolled in.', lower: 'a thunderstorm rolled in,', noun: 'the sudden thunderstorm' },
  { sent: 'The wind grew fierce.', lower: 'the wind grew fierce,', noun: 'the fierce wind' },
  { sent: 'Heavy fog covered the hills.', lower: 'heavy fog covered the hills,', noun: 'the dense fog' },
  { sent: 'The afternoon turned humid and stormy.', lower: 'the afternoon turned humid and stormy,', noun: 'the stormy weather' },
];

const INDOOR_OUTCOMES = [
  'everyone stayed indoors',
  'the team continued working inside',
  'the outdoor session moved indoors',
  'the club shifted the meeting online',
  'students revised calmly in the hall',
  'visitors waited safely at the station',
];

const PATTERNS = {
  1: [
    (c) => ({
      original: `${c.w.sent} So ${c.n} stayed inside to work on ${c.t}.`,
      goal: '用高分因果連接詞 Since 合併（唔好再用 so！）',
      answer: `Since ${c.w.lower} ${c.n} stayed inside to work on ${c.t}.`,
      ds: [
        `Because ${c.w.lower} so ${c.n} stayed inside to work on ${c.t}.`,
        `Although ${c.w.lower} ${c.n} stayed inside to work on ${c.t}.`,
        `Unless ${c.w.lower} ${c.n} stayed inside to work on ${c.t}.`,
      ],
      hint: 'Since 放句首表達「因為」，後半句唔要加 so！',
      zh: '用 Since 代替普通 Because...so 可以避開雙重連接詞錯誤，寫作更流暢。',
      tip: 'Since = 因為（後面唔加 so）！',
    }),
    (c) => ({
      original: `${c.n} was very tired. ${c.n} still finished ${c.t}.`,
      goal: '用 Although 表達轉折（唔可以配 but！）',
      answer: `Although ${c.n} was very tired, ${c.pron} still finished ${c.t}.`,
      ds: [
        `Although ${c.n} was very tired, but ${c.pron} still finished ${c.t}.`,
        `Because ${c.n} was very tired, ${c.pron} still finished ${c.t}.`,
        `${c.n} was very tired so still finished ${c.t}.`,
      ],
      hint: 'Although 同 but 唔可以同時出現！',
      zh: '表達「雖然……但係……」用 Although + 逗號即可，千祈唔好加 but。',
      tip: 'Although 後面只落逗號，咪加 but！',
    }),
    (c) => ({
      original: `The ${c.a.noun} is very ${c.a.adj}. ${c.n} cannot ${c.a.act} it.`,
      goal: '用簡潔嘅 too ... to 句型升級',
      answer: `The ${c.a.noun} is too ${c.a.adj} for ${c.n} to ${c.a.act}.`,
      ds: [
        `The ${c.a.noun} is too ${c.a.adj} for ${c.n} to ${c.a.act} it.`,
        `The ${c.a.noun} is too ${c.a.adj} that ${c.n} cannot ${c.a.act}.`,
        `The ${c.a.noun} is so ${c.a.adj} to ${c.a.act} it.`,
      ],
      hint: 'too...to 句尾唔好重複寫多餘嘅 it！',
      zh: '主語已經係物件，所以句尾唔可以再加 it。',
      tip: 'Too + adj + for 人 + to V（句尾唔加 it）！',
    }),
    (c) => ({
      original: `${c.n} finished ${c.t}. Then ${c.pron} smiled with relief.`,
      goal: '用 As soon as 表達「一……就……」',
      answer: `As soon as ${c.n} finished ${c.t}, ${c.pron} smiled with relief.`,
      ds: [
        `As soon as ${c.n} finishes ${c.t}, ${c.pron} smiled with relief.`,
        `Until ${c.n} finished ${c.t}, ${c.pron} smiled with relief.`,
        `Because ${c.n} finished ${c.t}, so ${c.pron} smiled with relief.`,
      ],
      hint: '注意前後兩個動詞時態要一致（過去式）！',
      zh: 'As soon as 取代簡單嘅 Then，令記敘文更自然連貫。',
      tip: 'As soon as（一……就……）時態要前後一致！',
    }),
    (c) => ({
      original: `If ${c.n} does not hurry with ${c.t}, ${c.pron} will miss the deadline.`,
      goal: '用 Unless 簡潔改寫警告句',
      answer: `Unless ${c.n} hurries with ${c.t}, ${c.pron} will miss the deadline.`,
      ds: [
        `Unless ${c.n} does not hurry with ${c.t}, ${c.pron} will miss the deadline.`,
        `Unless ${c.n} will hurry with ${c.t}, ${c.pron} will miss the deadline.`,
        `If ${c.n} hurries with ${c.t}, ${c.pron} will miss the deadline.`,
      ],
      hint: 'unless 本身就等於 if...not（唔好再加 not）！',
      zh: 'Unless 後面用肯定嘅 Simple Present，唔好用否定亦唔用 will。',
      tip: 'Unless = If NOT（後面唔加 not、唔加 will）！',
    }),
  ],
  2: [
    (c) => ({
      original: `${c.n} prepared carefully. ${c.pron} wanted to excel in ${c.t}.`,
      goal: '用 in order to 簡潔表達目的',
      answer: `${c.n} prepared carefully in order to excel in ${c.t}.`,
      ds: [
        `${c.n} prepared carefully in order to excelling in ${c.t}.`,
        `${c.n} prepared carefully for excel in ${c.t}.`,
        `${c.n} prepared carefully so to excel in ${c.t}.`,
      ],
      hint: 'in order to 後面一定跟原形動詞！',
      zh: 'in order to + 原形動詞比普通 because she wanted to 更精簡有力。',
      tip: '表目的用 in order to + 原形動詞！',
    }),
    (c) => ({
      original: `${c.tCap} was very important. Everyone focused carefully on it.`,
      goal: '用 so ... that 句型加強因果關係',
      answer: `${c.tCap} was so important that everyone focused carefully on it.`,
      ds: [
        `${c.tCap} was too important that everyone focused carefully on it.`,
        `${c.tCap} was such important that everyone focused carefully on it.`,
        `${c.tCap} was very important so that everyone focused.`,
      ],
      hint: '後面跟完整句子 → 用 so + 形容詞 + that！',
      zh: 'so + 形容詞 + that + 完整句子，適合寫作強調程度。',
      tip: '形容詞用 so...that；名詞片語用 such...that！',
    }),
    (c) => ({
      original: `Even though ${c.w.lower} ${c.o}.`,
      goal: '簡化成自然俐落嘅 Despite + 名詞片語',
      answer: `Despite ${c.w.noun}, ${c.o} and finished ${c.t}.`,
      ds: [
        `Despite of ${c.w.noun}, ${c.o} and finished ${c.t}.`,
        `Although ${c.w.noun}, ${c.o} and finished ${c.t}.`,
        `Despite ${c.w.lower} ${c.o} and finished ${c.t}.`,
      ],
      hint: 'Despite 後面跟名詞片語，冇 of，亦唔跟完整句子！',
      zh: 'Despite + 名詞片語（唔加 of）令句子精煉好多。',
      tip: 'Despite + 名詞（零 of）！',
    }),
    (c) => ({
      original: `${c.n} likes clear slides. ${c.n} also likes neat citations in ${c.t}.`,
      goal: '用對稱結構 not only ... but also 合併',
      answer: `${c.n} likes not only clear slides but also neat citations in ${c.t}.`,
      ds: [
        `${c.n} likes both clear slides or neat citations in ${c.t}.`,
        `${c.n} likes not only clear slides and also neat citations in ${c.t}.`,
        `${c.n} not only likes clear slides but also neat citations in ${c.t}.`,
      ],
      hint: 'not only 同 but also 後面嘅詞性結構必須對稱！',
      zh: '兩個名詞片語（clear slides / neat citations）分別緊跟 not only 同 but also 最工整。',
      tip: 'Not only + A + but also + B（A、B 結構對稱）！',
    }),
    (c) => ({
      original: `It was a very useful guide. ${c.n} kept it while drafting ${c.t}.`,
      goal: '用 such a ... that 進階句型合併',
      answer: `It was such a useful guide that ${c.n} kept it while drafting ${c.t}.`,
      ds: [
        `It was so a useful guide that ${c.n} kept it while drafting ${c.t}.`,
        `It was such useful guide that ${c.n} kept it while drafting ${c.t}.`,
        `It was too a useful guide that ${c.n} kept it while drafting ${c.t}.`,
      ],
      hint: 'guide 係單數可數名詞，前面要加 such a/an！',
      zh: 'such + a/an + 形容詞 + 單數名詞 + that 係國中升高中必學句型。',
      tip: 'Such + a/an + adj + 名詞 + that！',
    }),
  ],
  3: [
    (c) => ({
      original: `${c.n} finished editing ${c.t}. Then ${c.pron} submitted it calmly.`,
      goal: '用完成式分詞構句（Having + p.p.）提升緊湊度',
      answer: `Having finished editing ${c.t}, ${c.n} submitted it calmly.`,
      ds: [
        `Finished editing ${c.t}, ${c.n} submitted it calmly.`,
        `To finish editing ${c.t}, ${c.n} submitted it calmly.`,
        `Have finished editing ${c.t}, ${c.n} submitted it calmly.`,
      ],
      hint: '主動完成第一個動作 → Having + p.p.！',
      zh: 'Having + p.p. 清楚顯示先後次序，係高中議論文與故事加分利器。',
      tip: '先完成 A 再做 B → Having + p.p., 主句！',
    }),
    (c) => ({
      original: `${c.n} did not double-check the sources in ${c.t}. Therefore, errors appeared.`,
      goal: '用 Third Conditional 寫出精準反思句',
      answer: `Had ${c.n} double-checked the sources in ${c.t}, no errors would have appeared.`,
      ds: [
        `If ${c.n} would check the sources in ${c.t}, no errors appeared.`,
        `If ${c.n} checked the sources in ${c.t}, no errors would have appeared.`,
        `Had ${c.n} double-checked the sources in ${c.t}, no errors will appear.`,
      ],
      hint: '過去假設倒裝：Had + 主語 + p.p., would have + p.p.！',
      zh: '省略 if 並將 Had 置於句首，令條件句更具正式書面語氣。',
      tip: 'Had + S + p.p., would have + p.p.！',
    }),
    (c) => ({
      original: `${c.n} started ${c.t} early. As a result, ${c.pron} avoided last-minute panic.`,
      goal: '用介詞短語 Owing to 名詞化升級',
      answer: `Owing to early preparation for ${c.t}, ${c.n} avoided last-minute panic.`,
      ds: [
        `Owing to ${c.n} prepared early for ${c.t}, ${c.pron} avoided last-minute panic.`,
        `Because of ${c.n} started ${c.t} early, ${c.pron} avoided last-minute panic.`,
        `Due to prepared early for ${c.t}, ${c.n} avoided last-minute panic.`,
      ],
      hint: 'Owing to / Due to 後面要接「名詞片語」，唔可以跟完整句子！',
      zh: '將動詞短語名詞化（early preparation）係高中至大學寫作最重要技巧。',
      tip: 'Owing to / Due to + 名詞片語！',
    }),
    (c) => ({
      original: `${c.n} felt discouraged by the delay. ${c.pron} kept refining ${c.t}.`,
      goal: '用過去分詞置於句首表現人物心態',
      answer: `Discouraged by the delay, ${c.n} kept refining ${c.t}.`,
      ds: [
        `Discouraging by the delay, ${c.n} kept refining ${c.t}.`,
        `Discouraged by the delay, ${c.t} was kept refining.`,
        `To discourage by the delay, ${c.n} kept refining ${c.t}.`,
      ],
      hint: '人「感到」灰心（被動感受）用 -ed 分詞，且主句主語必須係嗰個人！',
      zh: `分詞構句必須確保邏輯主語一致（係 ${c.n} 感到灰心）。`,
      tip: '分詞句首主語要一致：Discouraged..., 主語係人！',
    }),
    (c) => ({
      original: `The handbook is clear. ${c.n} relies on it for ${c.t}.`,
      goal: '用「介詞 + which」正式關係子句合併',
      answer: `The handbook on which ${c.n} relies for ${c.t} is clear.`,
      ds: [
        `The handbook on that ${c.n} relies for ${c.t} is clear.`,
        `The handbook which ${c.n} relies on it for ${c.t} is clear.`,
        `The handbook on who ${c.n} relies for ${c.t} is clear.`,
      ],
      hint: '介詞後面修飾物件只能用 which（唔可以用 that）！',
      zh: 'rely on + which → on which，令句子顯得成熟嚴謹。',
      tip: '介詞 + 物 → on/in/to WHICH（永不用 that）！',
    }),
  ],
  4: [
    (c) => ({
      original: `${c.n} rarely misses deadlines for ${c.t}.`,
      goal: '用否定副詞句首倒裝（DSE 5** 句型）',
      answer: `Rarely does ${c.n} miss deadlines for ${c.t}.`,
      ds: [
        `Rarely ${c.n} misses deadlines for ${c.t}.`,
        `Rarely does ${c.n} misses deadlines for ${c.t}.`,
        `Rarely did ${c.n} misses deadlines for ${c.t}.`,
      ],
      hint: 'Rarely 置於句首，補 does 並將主動詞打回原形 miss！',
      zh: '否定／半否定副詞放句首會引發部分倒裝，增強強調語氣。',
      tip: 'Rarely / Seldom 句首 → does + 主語 + 原形！',
    }),
    (c) => ({
      original: `Although ${c.t} was complex, ${c.n} mastered it swiftly.`,
      goal: '用讓步倒裝（形容詞 + as + S + V）提升文采',
      answer: `Complex as ${c.t} was, ${c.n} mastered it swiftly.`,
      ds: [
        `Complex although ${c.t} was, ${c.n} mastered it swiftly.`,
        `Complex as was ${c.t}, ${c.n} mastered it swiftly.`,
        `Despite complex ${c.t} was, ${c.n} mastered it swiftly.`,
      ],
      hint: '讓步倒裝結構：形容詞 + as + 主語 + be 動詞！',
      zh: 'Complex as it was 等同 Although it was complex，係 HKDSE Paper 2 頂尖句型。',
      tip: '讓步倒裝：Adj + as + 主語 + 動詞！',
    }),
    (c) => ({
      original: `${c.n} realised the value of ${c.t} only after receiving feedback.`,
      goal: '用 Only after 置於句首強調轉折點',
      answer: `Only after receiving feedback did ${c.n} realise the value of ${c.t}.`,
      ds: [
        `Only after receiving feedback ${c.n} realised the value of ${c.t}.`,
        `Only after receiving feedback did ${c.n} realised the value of ${c.t}.`,
        `Only after received feedback did ${c.n} realise the value of ${c.t}.`,
      ],
      hint: 'Only + 狀語 置於句首，後面主句必須倒裝（did + S + 原形）！',
      zh: 'Only after V-ing 放句首可以突出關鍵轉捩點，主句要補 did + 原形。',
      tip: 'Only after... 句首 → 主句必倒裝！',
    }),
    (c) => ({
      original: `Teamwork made ${c.t} succeed, not luck.`,
      goal: '用 It was ... that 強調句突出核心因素',
      answer: `It was teamwork rather than luck that ensured the success of ${c.t}.`,
      ds: [
        `It was teamwork rather than luck which ensuring ${c.t}.`,
        `What teamwork rather than luck ensured was ${c.t}.`,
        `It was teamwork rather than luck what ensured ${c.t}.`,
      ],
      hint: '強調句固定用 It was ... that ...！',
      zh: '用 rather than 配合 Cleft Sentence，同時提升用字精準度與強調感。',
      tip: 'It was X rather than Y that...! ',
    }),
    (c) => ({
      original: `The board thinks ${c.n} should revise ${c.t} urgently.`,
      goal: '用正式虛擬語氣（Subjunctive）表達建議',
      answer: `The board recommends that ${c.n} revise ${c.t} urgently.`,
      ds: [
        `The board recommends that ${c.n} revises ${c.t} urgently.`,
        `The board recommends ${c.n} to revising ${c.t} urgently.`,
        `The board recommends that ${c.n} revised ${c.t} urgently.`,
      ],
      hint: 'recommend that 後面動詞用原形 revise（唔加 -s）！',
      zh: '正式議論文常以 recommend/insist/propose that + 主語 + 原形動詞 表達莊重立場。',
      tip: 'Recommend that + S + 原形動詞（零 -s）！',
    }),
  ],
  5: [
    (c) => ({
      original: `People widely think ${c.n} solved ${c.i} in a very good way.`,
      goal: '升級成大學學術被動報告句＋精準用字',
      answer: `${c.n} is widely acknowledged to have resolved ${c.i} with notable rigour.`,
      ds: [
        `People think ${c.n} has been really good at solving ${c.i}.`,
        `${c.n} is widely acknowledged resolving ${c.i} very good.`,
        `${c.n} widely acknowledged to resolve ${c.i} rigorously.`,
      ],
      hint: '學術寫作用 is acknowledged to have + p.p. 取代空泛嘅 People think！',
      zh: '大學論文避免使用口語 People think / very good，改用被動報告式及精準用詞 resolved the issue。',
      tip: '學術升級：be widely acknowledged to have resolved + 問題！',
    }),
    (c) => ({
      original: `Because the data was not enough, we could not make a clear conclusion about ${c.t}.`,
      goal: '用學術名詞化（Nominalisation）精煉表達',
      answer: `Insufficient empirical evidence precluded drawing a definitive conclusion on ${c.t}.`,
      ds: [
        `Because of data not enough, we precluded a conclusion about ${c.t}.`,
        `Insufficient evidence precluded to draw a conclusion on ${c.t}.`,
        `Data insufficiency precluded us making clearly about ${c.t}.`,
      ],
      hint: '名詞化主語（Insufficient empirical evidence）+ 精準動詞 precluded + V-ing！',
      zh: '名詞化並搭配 preclude + V-ing 是 IELTS 8.0+ / 大學期刊嘅標準風格。',
      tip: '學術高分動詞：preclude + V-ing（阻止……發生）！',
    }),
    (c) => ({
      original: `${c.tCap} has good points, but there are still serious limits.`,
      goal: '用 Notwithstanding 寫出克制平衡嘅學術讓步句',
      answer: `Notwithstanding its merits, ${c.t} remains fraught with substantive limitations.`,
      ds: [
        `Notwithstanding of its merits, ${c.t} remains fraught with problems.`,
        `Albeit its merits, ${c.t} remains fraught to limitations.`,
        `Although its merits, ${c.t} remains fraught of limitations.`,
      ],
      hint: 'Notwithstanding 後面直接跟名詞（冇 of），且 fraught 固定配 with！',
      zh: '大學評論講求客觀平衡，用 Notwithstanding + 名詞 ＋ fraught with 非常專業。',
      tip: 'Notwithstanding + 名詞（冇 of）；fraught WITH！',
    }),
    (c) => ({
      original: `We should definitely not ignore ethical rules when doing ${c.t}.`,
      goal: '用 Under no circumstances 寫出莊重學術規範句',
      answer: `Under no circumstances should ethical protocols be compromised in ${c.t}.`,
      ds: [
        `Under no circumstances ethical protocols should be compromised in ${c.t}.`,
        `Under no circumstances should ethical protocols compromise in ${c.t}.`,
        `In no circumstances ethical protocols are compromised in ${c.t}.`,
      ],
      hint: 'Under no circumstances 置於句首引發倒裝，且 protocols 係被動 be compromised！',
      zh: '結合否定倒裝與學術被動語態，語氣權威嚴謹。',
      tip: 'Under no circumstances + should + 主語 + be + p.p.！',
    }),
    (c) => ({
      original: `The results might show that ${c.i} is really affected by early habits.`,
      goal: '用學術審慎語氣（Academic Hedging）精準表達',
      answer: `The findings tentatively suggest that ${c.i} may stem from early habits.`,
      ds: [
        `The findings prove forever that ${c.i} stems of early habits.`,
        `The findings tentatively suggests that ${c.i} may stem from habits.`,
        `Tentatively the findings shows ${c.i} depends of early habits.`,
      ],
      hint: '學術寫作忌諱絕對武斷，用 tentatively suggest + may stem from！',
      zh: 'Academic Hedging（審慎表述）係大學研究寫作核心能力，stem from 解作「源自」。',
      tip: '學術審慎語氣：tentatively suggest that ... may stem FROM！',
    }),
  ],
};

export function generateUpgradeBank(seedItems = []) {
  const rng = mulberry32(20261230);
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seen = new Set(out.map((q) => q.original.toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const pats = PATTERNS[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 40000) {
      attempt++;
      const nIdx = attempt % NAMES.length;
      const n = NAMES[nIdx];
      const t = TASKS[(attempt * 3 + Math.floor(attempt / 12)) % TASKS.length];
      const i = ISSUES[(attempt * 5 + Math.floor(attempt / 10)) % ISSUES.length];
      const w = WEATHER_CAUSES[(attempt * 7 + Math.floor(attempt / 8)) % WEATHER_CAUSES.length];
      const ctx = {
        n,
        pron: nIdx % 2 === 0 ? 'she' : 'he',
        t,
        tCap: t.charAt(0).toUpperCase() + t.slice(1),
        i,
        w,
        o: INDOOR_OUTCOMES[(attempt * 2 + Math.floor(attempt / 6)) % INDOOR_OUTCOMES.length],
        a: ADJS[(attempt * 4 + Math.floor(attempt / 6)) % ADJS.length],
      };

      const built = pats[attempt % pats.length](ctx);
      const key = built.original.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      out.push({
        id: `up-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'upgrade',
        level,
        original: built.original,
        goal: built.goal,
        options: shuffle([built.answer, ...built.ds], rng),
        answer: built.answer,
        hint: built.hint,
        zh: built.zh,
        example: built.answer,
        contrast: {
          bad: `✗ ${built.ds[0]}`,
          good: `✓ ${built.answer}`,
        },
        tip: built.tip,
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`upgrade level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
