// Refined generator for 1,000 progressive Sentence Unscrambling items — strictly natural activity-place pairings & parallel grammar!

const NAMES = ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan'];
const INDOOR_PLACES = ['the library', 'the study room', 'the campus lab', 'the music room', 'the studio', 'the classroom'];
const DOCS = ['the report', 'the notes', 'the project', 'the essay', 'the draft', 'the homework'];
const TIMES = ['last night.', 'yesterday.', 'last Friday.', 'this morning.', 'last Monday.', 'after school.'];
const TOPICS = ['climate policy', 'public transit', 'digital privacy', 'urban housing', 'oral history', 'renewable energy'];

// Strictly paired activity + natural venue!
const ACT_PAIRS = [
  { act: 'reading novels', zh: '睇小說', place: 'the library', pZh: '圖書館' },
  { act: 'playing chess', zh: '捉棋', place: 'the activity room', pZh: '活動室' },
  { act: 'solving puzzles', zh: '解謎', place: 'home', pZh: '屋企' },
  { act: 'practising piano', zh: '練琴', place: 'the music room', pZh: '音樂室' },
  { act: 'drafting essays', zh: '寫文章', place: 'the study room', pZh: '自修室' },
  { act: 'reviewing grammar', zh: '溫文法', place: 'the desk', pZh: '書枱' },
  { act: 'sketching portraits', zh: '畫人像', place: 'the studio', pZh: '畫室' },
  { act: 'playing badminton', zh: '打羽毛球', place: 'the sports hall', pZh: '體育館' },
];

const ZH_MAP = {
  'the library': '圖書館', 'the study room': '自修室', 'the campus lab': '校園實驗室',
  'the music room': '音樂室', 'the studio': '畫室', 'the classroom': '課室',
  'the report': '報告', 'the notes': '筆記', 'the project': '專題', 'the essay': '文章', 'the draft': '草稿', 'the homework': '功課',
  'last night.': '尋晚', 'yesterday.': '尋日', 'last Friday.': '上星期五', 'this morning.': '今朝', 'last Monday.': '上星期一', 'after school.': '放學後',
  'climate policy': '氣候政策', 'public transit': '公共交通', 'digital privacy': '數碼私隱', 'urban housing': '市區住屋', 'oral history': '口述歷史', 'renewable energy': '再生能源',
};

const BUILDERS = {
  1: [
    (c) => ({ zh: `${c.n} ${c.tmZh}喺${c.pZh}完成咗${c.oZh}。`, words: [c.n, 'finished', c.o, 'at', c.p, c.tm], tip: '黃金語序：人 + 動作 + 物件 + 地點 + 時間！' }),
    (c) => ({ zh: `${c.n} 好鍾意喺${c.ap.pZh}${c.ap.zh}。`, words: [c.n, 'enjoys', ...c.ap.act.split(' '), 'at', c.ap.place + '.'], tip: 'enjoy 後面一定跟 V-ing！' }),
    (c) => ({ zh: `${c.n} 成日都會喺${c.pZh}準備${c.oZh}。`, words: [c.n, 'always', 'prepares', c.o, 'in', c.p + '.'], tip: '頻率副詞 always 企喺一般動詞前面！' }),
    (c) => ({ zh: `你可唔可以借${c.oZh}畀 ${c.n} 呀？`, words: ['Could', 'you', 'lend', c.n, c.o, 'after', 'class?'], tip: '借畀某人用 lend + 人 + 物！' }),
    (c) => ({ zh: `雖然好攰，${c.n} 都完成咗${c.oZh}。`, words: ['Although', c.n, 'was', 'tired,', c.pron, 'finished', c.o + '.'], tip: 'Although 子句後面只落逗號，咪加 but！' }),
    (c) => ({ zh: `記住喺離開${c.pZh}前熄燈。`, words: ['Remember', 'to', 'turn', 'off', 'the', 'lights', 'in', c.p + '.'], tip: '電器開關永遠用 turn on / turn off！' }),
    (c) => ({ zh: `${c.n} 好期待星期五去${c.pZh}。`, words: [c.n, 'looks', 'forward', 'to', 'visiting', c.p, 'soon.'], tip: 'look forward to + V-ing！' }),
    (c) => ({ zh: `如果聽日落雨，${c.n} 會留喺屋企。`, words: ['If', 'it', 'rains', 'tomorrow,', c.n, 'will', 'stay', 'home.'], tip: 'If 子句用 Simple Present，主句用 will！' }),
    (c) => ({ zh: `${c.n} 花咗半個鐘去準備${c.oZh}。`, words: [c.n, 'spent', 'half', 'an', 'hour', 'preparing', c.o + '.'], tip: '人 + spend + 時間 + V-ing！' }),
    (c) => ({ zh: `${c.n} 已經喺${c.pZh}溫咗幾個鐘。`, words: [c.n, 'has', 'studied', 'at', c.p, 'for', 'hours.'], tip: 'for + 一段時間 配 Present Perfect！' }),
  ],
  2: [
    (c) => ({ zh: `喺 ${c.n} 抵達前，我哋已經完成咗${c.oZh}。`, words: ['Before', c.n, 'arrived,', 'we', 'had', 'finished', c.o + '.'], tip: '過去之前再之前 → had + p.p.！' }),
    (c) => ({ zh: `${c.n} 習慣咗喺${c.ap.pZh}${c.ap.zh}。`, words: [c.n, 'is', 'used', 'to', ...c.ap.act.split(' '), 'at', c.ap.place + '.'], tip: 'be used to + V-ing = 習慣咗做某事！' }),
    (c) => ({ zh: `如果我係 ${c.n}，我會即刻檢查${c.oZh}。`, words: ['If', 'I', 'were', c.n + ',', 'I', 'would', 'check', c.o + '.'], tip: 'Second Conditional：If were, would + 原形！' }),
    (c) => ({ zh: `呢份${c.oZh}係由 ${c.n} 喺${c.pZh}整理嘅。`, words: ['This', 'copy', 'was', 'prepared', 'by', c.n, 'in', c.p + '.'], tip: '過去被動語態：was/were + p.p. + by 人！' }),
    (c) => ({ zh: `${c.n} 問我哋點解${c.oZh}遲咗交。`, words: [c.n, 'asked', 'why', c.o, 'was', 'submitted', 'late.'], tip: '間接問句用返陳述語序（主語 + 動詞）！' }),
    (c) => ({ zh: `${c.n} 唔單止有耐性，仲非常準時。`, words: [c.n, 'is', 'not', 'only', 'patient', 'but', 'also', 'punctual', 'with', c.o + '.'], tip: 'not only + adj + but also + adj（詞性對稱）！' }),
    (c) => ({ zh: `儘管落大雨，${c.n} 依然照去${c.pZh}。`, words: ['Despite', 'the', 'heavy', 'rain,', c.n, 'visited', c.p + '.'], tip: 'Despite 後面直接跟名詞（冇 of）！' }),
    (c) => ({ zh: `${c.n} 太攰喇，所以行唔到去${c.pZh}。`, words: [c.n, 'was', 'too', 'tired', 'to', 'walk', 'to', c.p + '.'], tip: 'too + adj + to + 原形動詞！' }),
    (c) => ({ zh: `${c.n} 提醒我哋要帶備${c.oZh}。`, words: [c.n, 'reminded', 'us', 'to', 'bring', c.o, 'today.'], tip: 'remind + 人 + to + 原形動詞！' }),
    (c) => ({ zh: `你可唔可以解釋${c.oZh}畀我聽？`, words: ['Could', 'you', 'explain', c.o, 'clearly', 'to', 'me?'], tip: 'explain + 物 + to + 人！' }),
  ],
  3: [
    (c) => ({ zh: `檢查好${c.oZh}後，${c.n} 就去咗${c.pZh}。`, words: ['Having', 'checked', c.o + ',', c.n, 'went', 'to', c.p + '.'], tip: '完成式分詞構句：Having + p.p., 主句！' }),
    (c) => ({ zh: `如果 ${c.n} 當初冇準備，呢份${c.oZh}就會失敗。`, words: ['If', c.n, 'had', 'not', 'prepared,', c.o, 'would', 'have', 'failed.'], tip: 'Third Conditional：If had p.p., would have p.p.！' }),
    (c) => ({ zh: `${c.n} 一抵達${c.pZh}，討論就開始咗。`, words: ['No', 'sooner', 'had', c.n, 'arrived', 'than', 'it', 'began.'], tip: 'No sooner had + S + p.p. than + 過去式！' }),
    (c) => ({ zh: `就係${c.topZh}引起 ${c.n} 對${c.pZh}嘅興趣。`, words: ['It', 'was', c.top, 'that', 'drew', c.n, 'to', c.p + '.'], tip: '強調句 Cleft Sentence：It was ... that ...！' }),
    (c) => ({ zh: `我哋反對延遲處理關於${c.topZh}嘅研究。`, words: ['We', 'object', 'to', 'delaying', 'work', 'on', c.top + '.'], tip: 'object to + V-ing！' }),
    (c) => ({ zh: `呢篇關於${c.topZh}嘅文章令 ${c.n} 印象深刻。`, words: ['The', 'essay', 'on', c.top, 'impressed', c.n, 'deeply.'], tip: '核心主語 + 介詞短語 + 動詞 + 受詞！' }),
    (c) => ({ zh: `到下星期五為止，${c.n} 將會完成${c.oZh}。`, words: ['By', 'Friday,', c.n, 'will', 'have', 'completed', c.o + '.'], tip: 'By + 未來時間 → Future Perfect！' }),
    (c) => ({ zh: `${c.n} 好希望佢當初有早啲檢查${c.oZh}。`, words: [c.n, 'wishes', c.pron, 'had', 'checked', c.o, 'earlier.'], tip: '對過去遺憾：wish + had + p.p.！' }),
    (c) => ({ zh: `${c.n} 啱啱開始準備${c.oZh}，電話就響起。`, words: ['Hardly', 'had', c.n, 'started', c.o, 'when', 'it', 'rang.'], tip: 'Hardly had + S + p.p. when + 過去式！' }),
    (c) => ({ zh: `嗰位幫過 ${c.n} 嘅導師好熟悉${c.topZh}。`, words: ['The', 'mentor', 'who', 'helped', c.n, 'knows', c.top + '.'], tip: '關係代名詞 who 引導定語從句！' }),
  ],
  4: [
    (c) => ({ zh: `${c.n} 從未喺${c.pZh}見過咁嚴謹嘅研究。`, words: ['Never', 'had', c.n, 'seen', 'such', 'rigour', 'in', c.p + '.'], tip: 'Never 放句首引發倒裝！' }),
    (c) => ({ zh: `委員會堅持 ${c.n} 必須準時提交${c.oZh}。`, words: ['They', 'insisted', 'that', c.n, 'submit', c.o, 'promptly.'], tip: 'insist that + 主語 + 原形動詞（虛擬語氣）！' }),
    (c) => ({ zh: `如果 ${c.n} 當初再謹慎啲，錯誤就唔會發生。`, words: ['Had', c.n, 'been', 'more', 'careful,', 'errors', 'would', 'not', 'occur.'], tip: '省略 if 嘅條件倒裝：Had + S + p.p.！' }),
    (c) => ({ zh: `${c.n} 唔單止寫好${c.oZh}，仲帶領咗討論。`, words: ['Not', 'only', 'did', c.n, 'write', c.o + ',', 'but', 'also', 'led.'], tip: 'Not only 放句首，第一半句部分倒裝！' }),
    (c) => ({ zh: `儘管${c.topZh}好複雜，${c.n} 依然解釋得好清楚。`, words: ['Complex', 'as', c.top, 'is,', c.n, 'explained', 'it', 'clearly.'], tip: '讓步倒裝：形容詞 + as + 主語 + 動詞！' }),
    (c) => ({ zh: `${c.n} 好少會忽略${c.topZh}嘅潛在風險。`, words: ['Seldom', 'does', c.n, 'overlook', 'risks', 'in', c.top + '.'], tip: 'Seldom 放句首 → 補 does 倒裝！' }),
    (c) => ({ zh: `呢項措施對改善${c.topZh}非常有助益。`, words: ['This', 'measure', 'is', 'conducive', 'to', 'improving', c.top + '.'], tip: 'be conducive to + V-ing！' }),
    (c) => ({ zh: `真正重要嘅係公平咁處理${c.topZh}。`, words: ['What', 'matters', 'most', 'is', 'addressing', c.top, 'fairly.'], tip: 'What 強調句：What matters most is...！' }),
    (c) => ({ zh: `直到半夜 ${c.n} 先完成呢份${c.oZh}。`, words: ['Not', 'until', 'midnight', 'did', c.n, 'complete', c.o + '.'], tip: 'Not until 放句首，主句要倒裝！' }),
    (c) => ({ zh: `關於${c.topZh}嘅改革依然充滿未知風險。`, words: ['The', 'reform', 'of', c.top, 'remains', 'fraught', 'with', 'risks.'], tip: 'fraught with = 充滿（困難/風險）！' }),
  ],
  5: [
    (c) => ({ zh: `在任何情況下，${c.n} 都唔應該公開未經核實嘅${c.oZh}。`, words: ['Under', 'no', 'circumstances', 'should', c.n, 'publish', c.o + '.'], tip: 'Under no circumstances 句首倒裝！' }),
    (c) => ({ zh: `若不是當初 ${c.n} 堅持，有關${c.topZh}嘅改革就會停滯。`, words: ['Were', 'it', 'not', 'for', c.n + ',', c.top, 'would', 'stall.'], tip: '虛擬條件倒裝：Were it not for...! ' }),
    (c) => ({ zh: `呢份喺${c.pZh}保存嘅${c.oZh}已被證實屬實。`, words: ['The', c.o.replace(/^the\s+/i, ''), 'in', c.p, 'is', 'believed', 'reliable.'], tip: '學術被動表達：is believed reliable！' }),
    (c) => ({ zh: `${c.n} 仔細核實呢批${c.oZh}，以免出現疏漏。`, words: [c.n, 'checked', c.o, 'lest', 'errors', 'be', 'made.'], tip: 'lest（以免）配虛擬語氣原形 be！' }),
    (c) => ({ zh: `唯有透過交叉驗證，${c.n} 先能確認${c.topZh}嘅結論。`, words: ['Only', 'by', 'verifying', 'could', c.n, 'confirm', c.top + '.'], tip: 'Only by V-ing 放句首 → 主句倒裝！' }),
    (c) => ({ zh: `${c.topZh}嘅進度視乎 ${c.n} 有冇足夠資金。`, words: ['Progress', 'in', c.top, 'is', 'contingent', 'on', 'funding.'], tip: 'contingent on = 取決於！' }),
    (c) => ({ zh: `其他條件不變下，${c.n} 喺${c.pZh}完善咗${c.oZh}。`, words: ['All', 'factors', 'being', 'equal,', c.n, 'refined', c.o + '.'], tip: '獨立主格結構：All factors being equal！' }),
    (c) => ({ zh: `分析${c.topZh}越嚴謹，論點就越有說服力。`, words: ['The', 'more', 'rigorous', c.n + ',', 'the', 'stronger', c.o + '.'], tip: '雙重比較結構：The more..., the more...! ' }),
    (c) => ({ zh: `呢項關於${c.topZh}嘅研究結果同先前理論吻合。`, words: ['Findings', 'on', c.top, 'are', 'consonant', 'with', c.o + '.'], tip: 'consonant with = 與……一致吻合！' }),
    (c) => ({ zh: `長期忽略${c.topZh}嘅標準等同於放棄問責。`, words: [c.n, 'views', 'neglect', 'as', 'tantamount', 'to', 'abandoning', c.top + '.'], tip: 'tantamount to + V-ing = 等同於！' }),
    (c) => ({ zh: `儘管${c.topZh}具爭議性，${c.n} 仍於${c.pZh}發表${c.oZh}。`, words: ['Notwithstanding', c.top + ',', c.n, 'shared', c.o, 'in', c.p + '.'], tip: 'Notwithstanding + 名詞（冇 of）！' }),
    (c) => ({ zh: `${c.n} 指出${c.topZh}嘅實施充滿潛在風險。`, words: [c.n, 'noted', 'that', c.top, 'remains', 'fraught', 'with', 'risks.'], tip: 'fraught with = 充滿（風險/困難）！' }),
    (c) => ({ zh: `無論如何，${c.n} 都必須於${c.pZh}嚴守有關${c.topZh}嘅守則。`, words: [c.n, 'must', 'adhere', 'to', 'ethics', 'in', c.p + '.'], tip: 'adhere to = 嚴格遵守！' }),
    (c) => ({ zh: `${c.n} 發現呢份${c.oZh}嘅投入同${c.topZh}嘅要求相稱。`, words: [c.n, 'found', c.o, 'commensurate', 'with', c.top + '.'], tip: 'commensurate with = 與……相稱！' }),
  ],
};

export function generateUnscrambleBank(seedItems = []) {
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seen = new Set(out.map((q) => q.words.join(' ').toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const builders = BUILDERS[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 40000) {
      attempt++;
      const bIdx = attempt % builders.length;
      const step = Math.floor(attempt / builders.length);
      const nIdx = step % NAMES.length;
      const n = NAMES[nIdx];
      const p = INDOOR_PLACES[(step + Math.floor(step / 12) * 5) % INDOOR_PLACES.length];
      const o = DOCS[(step * 5 + Math.floor(step / 7)) % DOCS.length];
      const tm = TIMES[(step + Math.floor(step / 5)) % TIMES.length];
      const ap = ACT_PAIRS[(step * 3 + Math.floor(step / 4)) % ACT_PAIRS.length];
      const top = TOPICS[(step * 7 + Math.floor(step / 9)) % TOPICS.length];

      const ctx = {
        n, pron: nIdx % 2 === 0 ? 'she' : 'he',
        p, pZh: ZH_MAP[p], o, oZh: ZH_MAP[o], tm, tmZh: ZH_MAP[tm],
        ap, top, topZh: ZH_MAP[top],
      };

      const b = builders[bIdx](ctx);
      const words = b.words.flatMap((w) => String(w).split(/\s+/)).filter(Boolean);
      const sentence = words.join(' ');
      const key = sentence.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      out.push({
        id: `us-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'unscramble',
        level,
        zhPrompt: b.zh,
        words,
        hint: b.tip,
        zh: `正確語序係：${sentence}`,
        example: sentence,
        contrast: {
          bad: '✗ 留意唔好直接跟中文次序逐字翻譯',
          good: `✓ ${sentence}`,
        },
        tip: b.tip,
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`unscramble level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
