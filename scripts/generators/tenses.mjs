// Generator for 1,000 progressive Tenses & Grammar items (200 per level, Lv.1 小學 -> Lv.5 大學)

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

function makeOptions(answer, distractors, rng) {
  const unique = [answer];
  const extras = ['readed', 'was read', 'has readed', 'to reading', 'reading'];
  for (const d of [...distractors, ...extras]) {
    if (d && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique;
}

const NAMES = ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan', 'Grace', 'Leo'];
const PLACES = ['Hong Kong', 'Tokyo', 'Taipei', 'London', 'Sydney', 'Singapore', 'the library', 'Sha Tin', 'Central', 'the campus lab', 'Ocean Park', 'Kyoto'];
const DURATIONS = ['two years', 'five years', 'three hours', 'six months', 'ten years', 'four weeks', 'two decades'];
const YEARS = ['2016', '2018', '2019', '2020', '2021', '2022', '2023'];
const VERB_SETS = [
  { base: 'finish', past: 'finished', pp: 'finished', ing: 'finishing', s3: 'finishes', noun: 'the project' },
  { base: 'write', past: 'wrote', pp: 'written', ing: 'writing', s3: 'writes', noun: 'the essay' },
  { base: 'read', past: 'read', pp: 'read', ing: 'reading', s3: 'reads', noun: 'the novel' },
  { base: 'build', past: 'built', pp: 'built', ing: 'building', s3: 'builds', noun: 'the model' },
  { base: 'visit', past: 'visited', pp: 'visited', ing: 'visiting', s3: 'visits', noun: 'the museum' },
  { base: 'send', past: 'sent', pp: 'sent', ing: 'sending', s3: 'sends', noun: 'the report' },
  { base: 'study', past: 'studied', pp: 'studied', ing: 'studying', s3: 'studies', noun: 'the topic' },
  { base: 'prepare', past: 'prepared', pp: 'prepared', ing: 'preparing', s3: 'prepares', noun: 'the presentation' },
  { base: 'review', past: 'reviewed', pp: 'reviewed', ing: 'reviewing', s3: 'reviews', noun: 'the notes' },
  { base: 'repair', past: 'repaired', pp: 'repaired', ing: 'repairing', s3: 'repairs', noun: 'the bicycle' },
];

const PATTERNS = {
  1: [
    (ctx) => ({
      prompt: `${ctx.n} ___ ${ctx.v.noun} every evening before dinner.`,
      answer: ctx.v.s3,
      ds: [ctx.v.base, ctx.v.past, ctx.v.ing],
      hint: 'every evening 表示日常習慣，主語係單數第三人稱！',
      zh: 'Simple Present 描述習慣，主語係單數第三人稱（he/she/單數人名），動詞必須加 -s/-es。',
      tip: 'He/She/It + every day → 動詞記得加 -s！',
    }),
    (ctx) => ({
      prompt: `Look! ${ctx.n} ___ ${ctx.v.noun} in ${ctx.p} right now.`,
      answer: `is ${ctx.v.ing}`,
      ds: [ctx.v.s3, ctx.v.past, `has ${ctx.v.pp}`],
      hint: 'Look! 同 right now 提示動作「而家進行緊」。',
      zh: '見到 Look! / Listen! / right now，要用 Present Continuous（am/is/are + V-ing）。',
      tip: '而家做緊 → is/am/are + V-ing！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} ___ ${ctx.v.noun} in ${ctx.p} two days ago.`,
      answer: ctx.v.past,
      ds: [`has ${ctx.v.pp}`, ctx.v.s3, `is ${ctx.v.ing}`],
      hint: '句尾有明確過去時間 two days ago！',
      zh: '有 ago / yesterday / last week 等過去標記，必須用 Simple Past，唔好用 have/has。',
      tip: '明確過去時間 → 鎖定 Simple Past！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} has lived in ${ctx.p} ___ ${ctx.d}.`,
      answer: 'for',
      ds: ['since', 'during', 'from'],
      hint: `${ctx.d} 係「一段時間長度」，唔係起點！`,
      zh: 'Present Perfect 入面，for 配「一段時間」（for two years），since 配「時間起點」（since 2019）。',
      tip: 'For = 幾耐（段）；Since = 幾時開始（點）！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} has studied English ___ ${ctx.y}.`,
      answer: 'since',
      ds: ['for', 'from', 'in'],
      hint: `${ctx.y} 係「開始嗰一年（起點）」！`,
      zh: '年份屬於明確起點，配 Present Perfect 要用 since + 年份。',
      tip: '見到年份起點（since 2019）用 since！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} looks forward to ___ ${ctx.v.noun} next week.`,
      answer: ctx.v.ing,
      ds: [ctx.v.base, ctx.v.past, ctx.v.s3],
      hint: '考試頭號陷阱：look forward to 個 to 係介詞！',
      zh: 'look forward to 後面必須接 V-ing 動名詞，千祈唔好用動詞原形。',
      tip: '死記：look forward to + V-ing！',
    }),
    (ctx) => ({
      prompt: `Did ${ctx.n} ___ ${ctx.v.noun} yesterday evening?`,
      answer: ctx.v.base,
      ds: [ctx.v.past, ctx.v.s3, ctx.v.ing],
      hint: '前面已經有 Did 頂住過去式！',
      zh: '疑問句或否定句一旦用咗 did / didn’t，後面動詞要變返原形。',
      tip: 'Did / didn’t 出場，動詞打回原形！',
    }),
    (ctx) => ({
      prompt: `If ${ctx.n} ___ ${ctx.v.noun} early, we will visit ${ctx.p}.`,
      answer: ctx.v.s3,
      ds: [`will ${ctx.v.base}`, ctx.v.past, ctx.v.ing],
      hint: 'First Conditional：If 子句入面唔用 will！',
      zh: '條件句規則係 If + Simple Present, will + 原形動詞。',
      tip: 'If 嗰半句用 Simple Present，另一半先用 will！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} enjoys ___ ${ctx.v.noun} at ${ctx.p} on weekends.`,
      answer: ctx.v.ing,
      ds: [`to ${ctx.v.base}`, ctx.v.base, ctx.v.past],
      hint: 'enjoy / finish / practise / mind 後面永遠跟邊種形態？',
      zh: 'enjoy 後面必須接 V-ing，唔可以用 to + 動詞原形。',
      tip: 'Enjoy / finish / mind + V-ing！',
    }),
    (ctx) => ({
      prompt: `The teacher let ${ctx.n} ___ ${ctx.v.noun} after class.`,
      answer: ctx.v.base,
      ds: [`to ${ctx.v.base}`, ctx.v.ing, ctx.v.past],
      hint: 'make / let + 人 + 動詞（唔加 to！）',
      zh: '使役動詞 let / make 後面跟「人 + 原形動詞」，千祈唔好加 to。',
      tip: 'Let / make + 人 + 原形動詞！',
    }),
  ],
  2: [
    (ctx) => ({
      prompt: `By the time ${ctx.n} arrived at ${ctx.p}, the team had already ___ ${ctx.v.noun}.`,
      answer: ctx.v.pp,
      ds: [ctx.v.past, ctx.v.base, ctx.v.ing],
      hint: '過去「之前再之前」發生嘅事（had + p.p.）！',
      zh: 'Past Perfect Tense（had + 過去分詞 p.p.）表示喺過去某個動作（arrived）之前已經完成嘅事。',
      tip: '過去嘅過去 → had + 第三態 p.p.！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} told me that ${ctx.pron} ___ ${ctx.v.noun} the next day.`,
      answer: `would ${ctx.v.base}`,
      ds: [`will ${ctx.v.base}`, ctx.v.base, `has ${ctx.v.pp}`],
      hint: 'Reported Speech 主句係過去式 told，will 要點變？',
      zh: '間接引語（Reported Speech）入面，主句為過去式時，will 需退一步時態變成 would。',
      tip: 'Reported Speech 退一步：will → would, can → could！',
    }),
    (ctx) => ({
      prompt: `If I were ${ctx.n}, I ___ ${ctx.v.noun} before leaving ${ctx.p}.`,
      answer: `would ${ctx.v.base}`,
      ds: [`will ${ctx.v.base}`, ctx.v.past, `would have ${ctx.v.pp}`],
      hint: 'Second Conditional 假設語氣：If I were..., I ___ + V。',
      zh: '與現在事實相反嘅假設句用 Second Conditional：If + Simple Past (were), would + 原形動詞。',
      tip: 'If + 過去式 / were，另一邊配 would + 原形！',
    }),
    (ctx) => ({
      prompt: `All copies of ${ctx.v.noun} ___ by ${ctx.n} yesterday at ${ctx.p}.`,
      answer: `were ${ctx.v.pp}`,
      ds: [`was ${ctx.v.pp}`, ctx.v.past, `have ${ctx.v.pp}`],
      hint: '主語 All copies 係複數＋被動＋yesterday！',
      zh: '過去被動語態複數主語用 were + p.p.，動作執行者用 by 引出。',
      tip: '被動三要素：be (單複數+時態) + p.p.！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} has never visited ${ctx.p}, ___ ${ctx.pron}?`,
      answer: 'has',
      ds: ['hasn’t', 'does', 'didn’t'],
      hint: 'never 係「否定意思」，附加問句 Question Tag 要用肯定定否定？',
      zh: '含 never / seldom / hardly 嘅句子屬於否定句，所以 Question Tag 要用肯定助動詞 has。',
      tip: '前否後肯！見到 never / hardly → 尾用肯定！',
    }),
    (ctx) => ({
      prompt: `Neither ${ctx.n} nor the interns ___ ${ctx.v.noun} before noon.`,
      answer: ctx.v.base,
      ds: [ctx.v.s3, `is ${ctx.v.ing}`, `has ${ctx.v.pp}`],
      hint: 'Neither A nor B 動詞跟「最貼近佢嘅主語（the interns，複數）」！',
      zh: '就近原則：動詞跟靠近嘅主語 the interns（複數），所以 Simple Present 唔加 -s。',
      tip: 'Neither...nor → 邊個近動詞跟邊個！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} had ${ctx.v.noun} ___ by a specialist in ${ctx.p}.`,
      answer: ctx.v.pp,
      ds: [ctx.v.base, `to ${ctx.v.base}`, ctx.v.ing],
      hint: 'Causative 句型：have + 物件 + 過去分詞 p.p.（叫人幫手整）。',
      zh: '「have/get + 物件 + p.p.」表示安排別人為自己完成某件事。',
      tip: '叫人整嘢：have + 物件 + p.p.（如 have my hair cut）！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} couldn’t remember ___ ${ctx.v.noun} to ${ctx.p} last week.`,
      answer: ctx.v.ing,
      ds: [`to ${ctx.v.base}`, ctx.v.base, ctx.v.s3],
      hint: 'remember 已經發生咗嘅過去動作（last week）用 V-ing！',
      zh: 'remember + V-ing = 記得曾經做過；remember + to V = 記得要去（仲未做）。',
      tip: '做咗 → remember V-ing；未做 → remember to V！',
    }),
    (ctx) => ({
      prompt: `Could you tell me where ${ctx.n} ___ ${ctx.v.noun}?`,
      answer: ctx.v.past,
      ds: [`did ${ctx.v.base}`, `was ${ctx.v.base}`, `does ${ctx.v.base}`],
      hint: '間接問句（Indirect Question）要用返「陳述句語序」！',
      zh: '喺 Could you tell me where... 入面，後面必須係「主語 + 動詞」陳述語序，唔可以倒裝用 did。',
      tip: '間接問句唔倒裝：where + 主語 + 動詞！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} is used to ___ ${ctx.v.noun} late at ${ctx.p}.`,
      answer: ctx.v.ing,
      ds: [ctx.v.base, ctx.v.past, ctx.v.s3],
      hint: '前面有 be 動詞（is used to），呢度嘅 to 係介詞！',
      zh: 'be used to + V-ing 解作「習慣咗做某事」；而 used to + 原形 先解作「以前曾經」。',
      tip: '有 be（is/am/are used to）→ + V-ing；冇 be（used to）→ + 原形！',
    }),
  ],
  3: [
    (ctx) => ({
      prompt: `If ${ctx.n} had left ${ctx.p} earlier, ${ctx.pron} ___ ${ctx.v.noun} in time.`,
      answer: `would have ${ctx.v.pp}`,
      ds: [`would ${ctx.v.base}`, `will have ${ctx.v.pp}`, `had ${ctx.v.pp}`],
      hint: 'Third Conditional 講過去冇發生嘅後悔！',
      zh: 'Third Conditional：If + had + p.p., would/could/might have + p.p.。',
      tip: '對過去後悔：If had p.p., would have p.p.！',
    }),
    (ctx) => ({
      prompt: `By next Friday, ${ctx.n} ___ ${ctx.v.noun} for the seminar in ${ctx.p}.`,
      answer: `will have ${ctx.v.pp}`,
      ds: [`will ${ctx.v.base}`, `has ${ctx.v.pp}`, `is ${ctx.v.ing}`],
      hint: 'By next Friday 表示「到未來某個時間點為止將會完成」！',
      zh: 'by + 未來時間點 係 Future Perfect Tense（will have + p.p.）嘅典型訊號。',
      tip: 'By + 未來時間 → will have + p.p.！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} ___ ${ctx.v.noun} at ${ctx.p} for ${ctx.d} and is still working on it.`,
      answer: `has been ${ctx.v.ing}`,
      ds: [ctx.v.past, `was ${ctx.v.ing}`, `will be ${ctx.v.ing}`],
      hint: '由過去開始持續到依家而且「仍然進行中」！',
      zh: '強調動作由過去持續到此刻仍未停，要用 Present Perfect Continuous（has/have been + V-ing）。',
      tip: '仲做緊 + for 一段時間 → has/have been V-ing！',
    }),
    (ctx) => ({
      prompt: `___ ${ctx.v.noun} thoroughly, ${ctx.n} headed straight to ${ctx.p}.`,
      answer: `Having ${ctx.v.pp}`,
      ds: [`To ${ctx.v.base}`, ctx.v.past, `Being ${ctx.v.base}`],
      hint: '分詞構句強調「做完呢樣嘢之後，先再去另一邊」！',
      zh: '完成式分詞構句（Having + p.p.）明確表達先後次序，令寫作結構更緊湊。',
      tip: '先完成 A 再做 B → Having + p.p., 主句！',
    }),
    (ctx) => ({
      prompt: `I wish ${ctx.n} ___ ${ctx.v.noun} before the deadline in ${ctx.p} yesterday.`,
      answer: `had ${ctx.v.pp}`,
      ds: [ctx.v.past, `would ${ctx.v.base}`, `has ${ctx.v.pp}`],
      hint: 'wish 表達對「過去（yesterday）」嘅遺憾，要退到 Past Perfect！',
      zh: '對過去事實嘅遺憾用 I wish + had + p.p.；對現在嘅願望先用 Simple Past。',
      tip: 'Wish + 過去後悔 → had + p.p.！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} acts as though ${ctx.pron} ___ already ${ctx.v.pp} the entire archive at ${ctx.p}.`,
      answer: 'had',
      ds: ['has', 'have', 'was'],
      hint: 'as though 表達非真實假設，需要配合後面的過去分詞！',
      zh: 'as though / as if 引出與事實不符嘅假設，搭配過去分詞構成 had + p.p.。',
      tip: '假設似「好似已經……」→ as though + had p.p.！',
    }),
    (ctx) => ({
      prompt: `The manuscript ___ ${ctx.n} spent ${ctx.d} drafting is now displayed at ${ctx.p}.`,
      answer: 'which',
      ds: ['who', 'where', 'whose'],
      hint: '先行詞係物件 The manuscript！',
      zh: '修飾物件而且在從句中作受詞，用關係代名詞 which 或 that。',
      tip: '修飾物件 → which；修飾人 → who/whom！',
    }),
    (ctx) => ({
      prompt: `The mentor to ___ ${ctx.n} sent ${ctx.v.noun} praised its clarity.`,
      answer: 'whom',
      ds: ['who', 'which', 'whose'],
      hint: '緊跟介詞 to 後面，指代「人（The mentor）」！',
      zh: '介詞（to/for/with）後面指人嘅關係代名詞，正式英文必須用賓格 whom。',
      tip: '介詞 + 人（to whom / with whom）一定用 whom！',
    }),
    (ctx) => ({
      prompt: `The problem must ___ before ${ctx.n} returns to ${ctx.p}.`,
      answer: `be ${ctx.v.pp === 'finished' ? 'resolved' : 'addressed'}`,
      ds: ['resolve', 'resolving', 'have resolve'],
      hint: '情態動詞 must 後面配被動語態（be + p.p.）！',
      zh: '主語 The problem 係被處理，所以用情態動詞被動：must be + p.p.。',
      tip: '情態動詞被動：must / should / can + be + p.p.！',
    }),
    (ctx) => ({
      prompt: `No sooner had ${ctx.n} entered ${ctx.p} ___ the briefing commenced.`,
      answer: 'than',
      ds: ['when', 'then', 'while'],
      hint: '固定高分搭配：No sooner ... ___ ...！',
      zh: 'No sooner 必須配 than；而 Hardly / Scarcely 先會配 when！',
      tip: 'No sooner...THAN；Hardly...WHEN！',
    }),
  ],
  4: [
    (ctx) => ({
      prompt: `Never ___ ${ctx.n} encountered such meticulous feedback at ${ctx.p}.`,
      answer: 'had',
      ds: ['did', 'was', 'has been'],
      hint: '否定副詞 Never 放句首引發倒裝，後面係 p.p.（encountered）！',
      zh: 'Never / Seldom / Rarely 放喺句首時必須倒裝：Never + 助動詞 (had) + 主語 + p.p.。',
      tip: '否定詞句首 → 助動詞跳去主語前面倒裝！',
    }),
    (ctx) => ({
      prompt: `The committee insisted that ${ctx.n} ___ ${ctx.v.noun} before departing ${ctx.p}.`,
      answer: ctx.v.base,
      ds: [ctx.v.s3, ctx.v.past, `will ${ctx.v.base}`],
      hint: 'insist / recommend / demand that 後面係虛擬語氣 Subjunctive！',
      zh: '表示要求／建議嘅動詞後接 that 子句，無論主語是否單數，動詞都保持原形（省略 should）。',
      tip: 'Insist / suggest / vital that + 主語 + 原形動詞（冇 -s）！',
    }),
    (ctx) => ({
      prompt: `___ ${ctx.n} revised ${ctx.v.noun} more carefully, fewer errors would have occurred.`,
      answer: 'Had',
      ds: ['If', 'Were', 'Should'],
      hint: '省略 if 嘅 Third Conditional 條件倒裝！',
      zh: `If ${ctx.n} had revised... 可以省略 if 並將 Had 移去句首形成高級倒裝句。`,
      tip: '條件倒裝：Had + 主語 + p.p.（= If + 主語 + had p.p.）！',
    }),
    (ctx) => ({
      prompt: `It was in ${ctx.p} ___ ${ctx.n} finally ${ctx.v.past} ${ctx.v.noun}.`,
      answer: 'that',
      ds: ['where', 'which', 'what'],
      hint: 'Cleft Sentence 強調句型：It is/was + 強調部分 + ___！',
      zh: '強調句（It was ... that ...）中無論強調時間定地點，連接詞一律用 that。',
      tip: '見到 It was in/at/on... 強調句 → 一律填 that！',
    }),
    (ctx) => ({
      prompt: `A number of scholars in ${ctx.p} ___ questioned the methodology over ${ctx.d}.`,
      answer: 'have',
      ds: ['has', 'is', 'was'],
      hint: 'A number of（許多）vs The number of（……的數目）！',
      zh: 'A number of + 複數名詞 =「很多……」，動詞用複數 have；The number of 先用單數 has。',
      tip: 'A number of → 複數；The number of → 單數！',
    }),
    (ctx) => ({
      prompt: `The number of applicants visiting ${ctx.p} ___ risen steadily since ${ctx.y}.`,
      answer: 'has',
      ds: ['have', 'are', 'were'],
      hint: '主語核心係單數嘅「數目（The number）」！',
      zh: 'The number of + 複數名詞 指一個統計數目，視為單數主語，所以配 has。',
      tip: 'The number（數目只有一個）→ 配單數 has/is！',
    }),
    (ctx) => ({
      prompt: `Hardly ___ ${ctx.n} completed ${ctx.v.noun} when the power failed at ${ctx.p}.`,
      answer: 'had',
      ds: ['has', 'did', 'would'],
      hint: 'Hardly 放句首倒裝，後面係 p.p. completed！',
      zh: 'Hardly had + 主語 + p.p. when + Simple Past 係 DSE Paper 2 寫作滿分句型。',
      tip: 'Hardly had + S + p.p. when + 過去式！',
    }),
    (ctx) => ({
      prompt: `Not only ___ ${ctx.n} revise ${ctx.v.noun}, but ${ctx.pron} also led the seminar in ${ctx.p}.`,
      answer: 'did',
      ds: ['has', 'was', 'does'],
      hint: 'Not only 放句首必須部分倒裝，後面主動詞係原形 revise！',
      zh: '句中 led 係過去式，且 revise 係原形，所以 Not only 後面補過去式助動詞 did。',
      tip: 'Not only 放句首 → 淨係第一半句倒裝！',
    }),
    (ctx) => ({
      prompt: `___ as ${ctx.v.noun} may seem, ${ctx.n} completed it within ${ctx.d}.`,
      answer: 'Demanding',
      ds: ['Despite', 'Although', 'However'],
      hint: '讓步倒裝：形容詞/副詞 + as + 主語 + 動詞！',
      zh: 'Demanding as it may seem = Although it may seem demanding，極具 DSE 5** 文采。',
      tip: '形容詞 + as + 主語 + may be = 雖然……！',
    }),
    (ctx) => ({
      prompt: `${ctx.n} ___ have verified the data before submitting ${ctx.v.noun} to ${ctx.p}.`,
      answer: 'should',
      ds: ['mustn’t', 'will', 'had'],
      hint: '對過去「本來應該做但冇做」嘅檢討：___ have + p.p.！',
      zh: 'should have + p.p. 表達對過去未做到嘅事表示遺憾或批評；must have p.p. 則表推測。',
      tip: '本應做卻冇做 → should have + p.p.！',
    }),
  ],
  5: [
    (ctx) => ({
      prompt: `Were it not for ${ctx.n}’s oversight at ${ctx.p}, the findings ___ invalid.`,
      answer: 'would remain',
      ds: ['will remain', 'remained', 'had remained'],
      hint: '高級虛擬條件倒裝：Were it not for（要不是……）！',
      zh: 'Were it not for... 相當於 If it were not for...，主句搭配 would + 原形動詞。',
      tip: '要不是（現在）→ Were it not for..., would + V！',
    }),
    (ctx) => ({
      prompt: `The hypothesis is widely believed ___ by researchers in ${ctx.p} since ${ctx.y}.`,
      answer: 'to have been validated',
      ds: ['to validate', 'having validated', 'to be validating'],
      hint: '被動報告句＋「過去已經完成＋被動」→ 不定詞完成被動式！',
      zh: 'is believed to have been + p.p. 用於學術寫作，表達「過去以來一直被認為已被證實」。',
      tip: '學術高階被動：is believed to have been + p.p.！',
    }),
    (ctx) => ({
      prompt: `It is imperative that ${ctx.v.noun} ___ prior to publication in ${ctx.p}.`,
      answer: `be ${ctx.v.pp === 'finished' ? 'audited' : 'verified'}`,
      ds: ['is audited', 'was audited', 'will audit'],
      hint: 'imperative that + 虛擬語氣被動！',
      zh: '正式學術句型：It is imperative/crucial that + S + (should) be + p.p.。',
      tip: 'It is imperative that + S + be + p.p.！',
    }),
    (ctx) => ({
      prompt: `Under no circumstances ___ ${ctx.n} disclose raw data from ${ctx.p} unedited.`,
      answer: 'should',
      ds: ['will not', 'is', 'has'],
      hint: 'Under no circumstances 置於句首引發部分倒裝！',
      zh: '否定介詞片語置於句首，必須將情態動詞 should 提前至主語之前。',
      tip: 'Under no circumstances + should/must + 主語 + 原形！',
    }),
    (ctx) => ({
      prompt: `The archive in ${ctx.p} was catalogued lest vital records ___ lost over ${ctx.d}.`,
      answer: 'be',
      ds: ['are', 'were', 'will be'],
      hint: 'lest（唯恐、以免）後面搭配虛擬語氣原形動詞 be！',
      zh: 'lest 引導正式目的狀語從句（= for fear that），其後動詞多用原形（虛擬語氣）。',
      tip: 'Lest（以免）後面用原形 (should) + V！',
    }),
    (ctx) => ({
      prompt: `The more rigorously ${ctx.n} scrutinises {obj}, the more robust the findings ___.`.replace('{obj}', 'evidence'),
      answer: 'become',
      ds: ['will became', 'becoming', 'are became'],
      hint: '雙重比較句型：The more..., the more... + 現在式！',
      zh: 'The + 比較級..., the + 比較級... 描述兩個趨勢成比例變化，前後時態協調。',
      tip: '越……越……：The + 比較級 + S + V, the + 比較級 + S + V！',
    }),
    (ctx) => ({
      prompt: `Only by cross-checking sources in ${ctx.p} ___ ${ctx.n} confirm the claim.`,
      answer: 'could',
      ds: ['did not', 'was', 'has'],
      hint: 'Only + 介詞/狀語 置於句首必須倒裝！',
      zh: 'Only by V-ing 放句首時，主句必須部分倒裝（could + 主語 + 原形 confirm）。',
      tip: 'Only by... 放句首 → 後面主句要倒裝！',
    }),
    (ctx) => ({
      prompt: `All factors ___ equal, ${ctx.n}’s model outperforms earlier benchmarks from ${ctx.y}.`,
      answer: 'being',
      ds: ['are', 'be', 'were'],
      hint: '獨立主格結構 Absolute Construction（名詞 + 現在分詞）！',
      zh: 'All factors being equal（其他條件不變）是大學經濟與科學論文極常用嘅獨立分詞結構。',
      tip: '獨立主格：名詞 + being + 形容詞（無需連接詞）！',
    }),
    (ctx) => ({
      prompt: `The policy, albeit well-intentioned, ___ unintended disparities across ${ctx.p}.`,
      answer: 'exacerbated',
      ds: ['exacerbating', 'to exacerbate', 'has exacerbate'],
      hint: 'albeit well-intentioned 係插入嘅讓步修飾，主句仍需要過去式主動詞！',
      zh: '識破插入語 albeit...（儘管）後，主句 The policy 仍然需要完整嘅謂語動詞。',
      tip: '見到兩個逗號夾住插入語，先跳過佢搵主句動詞！',
    }),
    (ctx) => ({
      prompt: `Had it not been for archives preserved in ${ctx.p}, the treaty ___ unverified.`,
      answer: 'would have remained',
      ds: ['would remain', 'will remain', 'had remained'],
      hint: '與「過去」事實相反嘅倒裝虛擬句！',
      zh: 'Had it not been for...（若不是當初有……），主句配 would have + p.p.。',
      tip: '若非當初：Had it not been for..., would have + p.p.！',
    }),
  ],
};

export function generateTensesBank(seedItems = []) {
  const rng = mulberry32(20261228);
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seenPrompts = new Set(out.map((q) => q.prompt.toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const pats = PATTERNS[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 30000) {
      attempt++;
      const nIdx = attempt % NAMES.length;
      const ctx = {
        n: NAMES[nIdx],
        pron: nIdx % 2 === 0 ? 'she' : 'he',
        p: PLACES[(attempt * 3 + Math.floor(attempt / 14)) % PLACES.length],
        d: DURATIONS[(attempt * 5 + Math.floor(attempt / 10)) % DURATIONS.length],
        y: YEARS[(attempt * 2 + Math.floor(attempt / 7)) % YEARS.length],
        v: VERB_SETS[(attempt + Math.floor(attempt / 10)) % VERB_SETS.length],
      };
      const built = pats[attempt % pats.length](ctx);
      const isFill = made % 5 === 4 && !built.answer.includes(' ');
      const prompt = isFill ? `${built.prompt} (fill in one word)` : built.prompt;
      const key = prompt.toLowerCase();
      if (seenPrompts.has(key)) continue;
      seenPrompts.add(key);

      const exSentence = built.prompt.replace('___', built.answer);
      const wrongSample = built.ds[0] || built.answer;

      out.push({
        id: `tg-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'tenses',
        level,
        type: isFill ? 'fill' : 'mc',
        prompt,
        ...(isFill
          ? { accept: [built.answer.toLowerCase()] }
          : { options: makeOptions(built.answer, built.ds, rng) }),
        answer: built.answer,
        hint: built.hint,
        zh: built.zh,
        example: exSentence,
        contrast: {
          bad: `✗ ${built.prompt.replace('___', wrongSample)}`,
          good: `✓ ${exSentence}`,
        },
        tip: built.tip,
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`tenses level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
