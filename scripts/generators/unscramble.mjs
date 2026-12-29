// Generator for 1,000 progressive Sentence Unscrambling items (200 per level, Lv.1 小學 -> Lv.5 大學)

const NAMES = ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan'];
const PLACES = ['the library', 'Kowloon Park', 'the museum', 'the studio', 'the campus lab', 'Sha Tin', 'the auditorium', 'Central Pier'];
const OBJECTS = ['dinner', 'lunch', 'homework', 'the report', 'the notes', 'the project', 'the essay', 'the draft'];
const TIMES = ['last night.', 'yesterday.', 'every Sunday.', 'this morning.', 'last Friday.', 'after school.'];
const ACTIVITIES = ['reading novels', 'playing chess', 'solving puzzles', 'practising piano', 'drafting essays', 'reviewing grammar'];
const TOPICS = ['climate policy', 'public transit', 'digital privacy', 'urban housing', 'oral history', 'renewable energy'];

const BUILDERS = {
  1: [
    (c) => ({ zh: `${c.n} ${c.tmZh}喺 ${c.pZh} 完成咗 ${c.oZh}。`, words: [c.n, 'finished', c.o, 'at', c.p, c.tm], tip: '黃金語序：人 + 動作 + 物件 + 地點 + 時間！' }),
    (c) => ({ zh: `${c.n} 好鍾意喺 ${c.pZh} ${c.actZh}。`, words: [c.n, 'enjoys', ...c.act.split(' '), 'at', c.p + '.'], tip: 'enjoy 後面一定跟 V-ing！' }),
    (c) => ({ zh: `${c.n} 尋晚成日都會喺屋企做 ${c.oZh}。`, words: [c.n, 'always', 'prepares', c.o, 'at', 'home', c.tm], tip: '頻率副詞 always 企喺一般動詞前面！' }),
    (c) => ({ zh: `你可唔可以喺 ${c.pZh} 借 ${c.oZh} 畀 ${c.n}？`, words: ['Could', 'you', 'lend', c.n, c.o, 'at', c.p + '?'], tip: '借畀某人用 lend + 人 + 物！' }),
    (c) => ({ zh: `雖然好攰，${c.n} 都完成咗 ${c.oZh}。`, words: ['Although', c.n, 'was', 'tired,', 'she', 'finished', c.o + '.'], tip: 'Although 子句後面只落逗號，咪加 but！' }),
    (c) => ({ zh: `記住喺離開 ${c.pZh} 前熄燈。`, words: ['Remember', 'to', 'turn', 'off', 'the', 'lights', 'near', c.p + '.'], tip: '電器開關永遠用 turn on / turn off！' }),
    (c) => ({ zh: `${c.n} 好期待去 ${c.pZh} 參觀。`, words: [c.n, 'looks', 'forward', 'to', 'visiting', c.p, 'soon.'], tip: 'look forward to + V-ing！' }),
    (c) => ({ zh: `如果聽日落雨，${c.n} 會留喺 ${c.pZh}。`, words: ['If', 'it', 'rains', 'tomorrow,', c.n, 'will', 'stay', 'inside.'], tip: 'If 子句用 Simple Present，主句用 will！' }),
    (c) => ({ zh: `${c.n} 花咗半個鐘去準備 ${c.oZh}。`, words: [c.n, 'spent', 'half', 'an', 'hour', 'preparing', c.o + '.'], tip: '人 + spend + 時間 + V-ing！' }),
    (c) => ({ zh: `${c.n} 已經喺 ${c.pZh} 等咗好耐。`, words: [c.n, 'has', 'waited', 'at', c.p, 'for', 'hours.'], tip: 'for + 一段時間 配 Present Perfect！' }),
  ],
  2: [
    (c) => ({ zh: `喺 ${c.n} 抵達前，大家已經完成咗 ${c.oZh}。`, words: ['Before', c.n, 'arrived,', 'we', 'had', 'finished', c.o + '.'], tip: '過去之前再之前 → had + p.p.！' }),
    (c) => ({ zh: `${c.n} 習慣咗喺 ${c.pZh} ${c.actZh}。`, words: [c.n, 'is', 'used', 'to', ...c.act.split(' '), 'here.'], tip: 'be used to + V-ing = 習慣咗做某事！' }),
    (c) => ({ zh: `如果我係 ${c.n}，我會即刻檢查 ${c.oZh}。`, words: ['If', 'I', 'were', c.n + ',', 'I', 'would', 'check', c.o + '.'], tip: 'Second Conditional：If were, would + 原形！' }),
    (c) => ({ zh: `呢份 ${c.oZh} 係由 ${c.n} 喺 ${c.pZh} 整理嘅。`, words: ['This', 'copy', 'was', 'prepared', 'by', c.n, 'at', c.p + '.'], tip: '過去被動語態：was/were + p.p. + by 人！' }),
    (c) => ({ zh: `${c.n} 問我哋點解 ${c.oZh} 遲咗交。`, words: [c.n, 'asked', 'why', c.o, 'was', 'submitted', 'late.'], tip: '間接問句用返陳述語序（主語 + 動詞）！' }),
    (c) => ({ zh: `${c.n} 唔單止擅長 ${c.actZh}，仲好準時。`, words: [c.n, 'is', 'not', 'only', 'good', 'at', c.top + ',', 'but', 'punctual.'], tip: 'not only ... but also 並列對稱結構！' }),
    (c) => ({ zh: `儘管落大雨，${c.n} 依然照去 ${c.pZh}。`, words: ['Despite', 'the', 'heavy', 'rain,', c.n, 'visited', c.p + '.'], tip: 'Despite 後面直接跟名詞（冇 of）！' }),
    (c) => ({ zh: `${c.n} 太攰喇，所以行唔到去 ${c.pZh}。`, words: [c.n, 'was', 'too', 'tired', 'to', 'reach', c.p + '.'], tip: 'too + adj + to + 原形動詞！' }),
    (c) => ({ zh: `${c.n} 提醒我哋要帶備 ${c.oZh}。`, words: [c.n, 'reminded', 'us', 'to', 'bring', c.o, 'along.'], tip: 'remind + 人 + to + 原形動詞！' }),
    (c) => ({ zh: `你可唔可以解釋呢份 ${c.oZh} 畀我聽？`, words: ['Could', 'you', 'explain', c.o, 'clearly', 'to', 'me?'], tip: 'explain + 物 + to + 人！' }),
  ],
  3: [
    (c) => ({ zh: `檢查好 ${c.oZh} 後，${c.n} 就去咗 ${c.pZh}。`, words: ['Having', 'checked', c.o + ',', c.n, 'went', 'to', c.p + '.'], tip: '完成式分詞構句：Having + p.p., 主句！' }),
    (c) => ({ zh: `若非當初準備充足，${c.n} 就唔會成功。`, words: ['If', c.n, 'had', 'not', 'prepared,', 'it', 'would', 'have', 'failed.'], tip: 'Third Conditional：If had p.p., would have p.p.！' }),
    (c) => ({ zh: `${c.n} 一抵達 ${c.pZh}，討論就開始咗。`, words: ['No', 'sooner', 'had', c.n, 'arrived', 'than', 'it', 'began.'], tip: 'No sooner had + S + p.p. than + 過去式！' }),
    (c) => ({ zh: `就係因為 ${c.topZh}，${c.n} 決定去 ${c.pZh}。`, words: ['It', 'was', c.top, 'that', 'drew', c.n, 'to', c.p + '.'], tip: '強調句 Cleft Sentence：It was ... that ...！' }),
    (c) => ({ zh: `我們反對延遲處理關於 ${c.topZh} 的工作。`, words: ['We', 'object', 'to', 'delaying', 'work', 'on', c.top + '.'], tip: 'object to + V-ing！' }),
    (c) => ({ zh: `呢篇關於 ${c.topZh} 嘅文章令大家印象深刻。`, words: ['The', 'essay', 'on', c.top, 'impressed', c.n, 'deeply.'], tip: '核心主語 + 介詞短語 + 動詞 + 受詞！' }),
    (c) => ({ zh: `到下星期五為止，${c.n} 將會完成 ${c.oZh}。`, words: ['By', 'Friday,', c.n, 'will', 'have', 'completed', c.o + '.'], tip: 'By + 未來時間 → Future Perfect！' }),
    (c) => ({ zh: `${c.n} 好希望佢尋晚有檢查過 ${c.oZh}。`, words: [c.n, 'wishes', 'she', 'had', 'checked', c.o, 'earlier.'], tip: '對過去遺憾：wish + had + p.p.！' }),
    (c) => ({ zh: `啱啱開始 ${c.actZh}，電話就響起。`, words: ['Hardly', 'had', c.n, 'started', 'working', 'when', 'it', 'rang.'], tip: 'Hardly had + S + p.p. when + 過去式！' }),
    (c) => ({ zh: `嗰位幫過 ${c.n} 嘅導師好熟悉 ${c.topZh}。`, words: ['The', 'mentor', 'who', 'helped', c.n, 'knows', c.top + '.'], tip: '關係代名詞 who 引導定語從句！' }),
  ],
  4: [
    (c) => ({ zh: `${c.n} 從未喺 ${c.pZh} 見過咁嚴謹嘅研究。`, words: ['Never', 'had', c.n, 'seen', 'such', 'rigour', 'at', c.p + '.'], tip: 'Never 放句首引發倒裝！' }),
    (c) => ({ zh: `委員會堅持 ${c.n} 必須準時提交 ${c.oZh}。`, words: ['They', 'insisted', 'that', c.n, 'submit', c.o, 'promptly.'], tip: 'insist that + 主語 + 原形動詞（虛擬語氣）！' }),
    (c) => ({ zh: `如果 ${c.n} 當初再謹慎啲，就唔會出錯。`, words: ['Had', c.n, 'been', 'more', 'careful,', 'errors', 'would', 'vanish.'], tip: '省略 if 嘅條件倒裝：Had + S + p.p.！' }),
    (c) => ({ zh: `${c.n} 唔單止寫咗 ${c.oZh}，仲主持咗研討會。`, words: ['Not', 'only', 'did', c.n, 'write,', 'but', 'also', 'led.'], tip: 'Not only 句首倒裝！' }),
    (c) => ({ zh: `儘管 ${c.topZh} 好複雜，${c.n} 依然分析得好清楚。`, words: ['Complex', 'as', c.top, 'is,', c.n, 'explained', 'it', 'clearly.'], tip: '讓步倒裝：形容詞 + as + 主語 + 動詞！' }),
    (c) => ({ zh: `好少有學生會忽略 ${c.topZh} 嘅風險。`, words: ['Seldom', 'does', c.n, 'overlook', 'risks', 'in', c.top + '.'], tip: 'Seldom 放句首 → 補 does 倒裝！' }),
    (c) => ({ zh: `呢項措施對改善 ${c.topZh} 非常有助益。`, words: ['This', 'measure', 'is', 'conducive', 'to', 'improving', c.top + '.'], tip: 'be conducive to + V-ing！' }),
    (c) => ({ zh: `真正重要嘅係 ${c.n} 點樣應對 ${c.topZh}。`, words: ['What', 'matters', 'most', 'is', 'addressing', c.top, 'fairly.'], tip: 'What 強調句：What matters most is...！' }),
    (c) => ({ zh: `直到半夜 ${c.n} 先完成呢份 ${c.oZh}。`, words: ['Not', 'until', 'midnight', 'did', c.n, 'complete', c.o + '.'], tip: 'Not until 放句首，主句要倒裝！' }),
    (c) => ({ zh: `關於 ${c.topZh} 嘅調查充滿咗未知困難。`, words: ['The', 'review', 'of', c.top, 'remains', 'fraught', 'with', 'risks.'], tip: 'fraught with = 充滿（困難/風險）！' }),
  ],
  5: [
    (c) => ({ zh: `在任何情況下，${c.n} 都唔應該公開未經核實嘅 ${c.oZh}。`, words: ['Under', 'no', 'circumstances', 'should', c.n, 'publish', c.o + '.'], tip: 'Under no circumstances 句首倒裝！' }),
    (c) => ({ zh: `若不是當初 ${c.n} 堅持，${c.topZh} 就難以推進。`, words: ['Were', 'it', 'not', 'for', c.n + ',', c.top, 'would', 'stall.'], tip: '虛擬條件倒裝：Were it not for...! ' }),
    (c) => ({ zh: `學界認為 ${c.n} 喺 ${c.pZh} 嘅 ${c.oZh} 已被證實。`, words: ['The', c.o, 'at', c.p, 'is', 'believed', 'proven.'], tip: '學術被動表達：is believed proven！' }),
    (c) => ({ zh: `${c.n} 務必核實呢批 ${c.oZh} 以免出現疏漏。`, words: [c.n, 'checked', c.o, 'lest', 'errors', 'be', 'made.'], tip: 'lest（以免）配虛擬語氣原形 be！' }),
    (c) => ({ zh: `唯有透過交叉驗證，${c.n} 先能確認 ${c.topZh}。`, words: ['Only', 'by', 'verifying', 'could', c.n, 'confirm', c.top + '.'], tip: 'Only by V-ing 放句首 → 主句倒裝！' }),
    (c) => ({ zh: `${c.topZh} 嘅成功視乎 ${c.n} 能否獲得資金。`, words: ['Success', 'in', c.top, 'is', 'contingent', 'on', c.n + '.'], tip: 'contingent on = 取決於！' }),
    (c) => ({ zh: `其他條件不變下，${c.n} 嘅 ${c.oZh} 最為穩健。`, words: ['All', 'factors', 'being', 'equal,', c.n, 'refined', c.o + '.'], tip: '獨立主格結構：All factors being equal！' }),
    (c) => ({ zh: `研究 ${c.topZh} 越嚴謹，${c.oZh} 就越有說服力。`, words: ['The', 'more', 'rigorous', c.n + ',', 'the', 'stronger', c.o + '.'], tip: '雙重比較結構：The more..., the more...! ' }),
    (c) => ({ zh: `${c.n} 喺 ${c.pZh} 發現呢項結果同 ${c.topZh} 吻合。`, words: ['Findings', 'on', c.top, 'are', 'consonant', 'with', c.n + '.'], tip: 'consonant with = 與……一致吻合！' }),
    (c) => ({ zh: `如此延誤無疑等同於放棄對 ${c.topZh} 嘅承諾。`, words: [c.n, 'views', 'delay', 'as', 'tantamount', 'to', 'abandoning', c.top + '.'], tip: 'tantamount to + V-ing = 等同於！' }),
    (c) => ({ zh: `儘管 ${c.topZh} 具爭議性，${c.n} 仍於 ${c.pZh} 發表報告。`, words: ['Notwithstanding', c.top + ',', c.n, 'published', c.o, 'at', c.p + '.'], tip: 'Notwithstanding + 名詞（冇 of）！' }),
    (c) => ({ zh: `${c.n} 提醒大家，${c.topZh} 嘅風險唔可以忽視。`, words: [c.n, 'noted', 'that', c.top, 'remains', 'fraught', 'with', 'risks.'], tip: 'fraught with = 充滿（風險/困難）！' }),
    (c) => ({ zh: `無論如何，${c.n} 都必須於 ${c.pZh} 遵守有關 ${c.topZh} 嘅守則。`, words: [c.n, 'must', 'adhere', 'to', 'ethics', 'on', c.top, 'at', c.p + '.'], tip: 'adhere to = 嚴格遵守！' }),
    (c) => ({ zh: `${c.n} 認為呢批 ${c.oZh} 同 ${c.topZh} 嘅數據十分相稱。`, words: [c.n, 'found', c.o, 'commensurate', 'with', c.top + '.'], tip: 'commensurate with = 與……相稱！' }),
  ],
};

const ZH_MAP = {
  'the library': '圖書館', 'Kowloon Park': '九龍公園', 'the museum': '博物館', 'the studio': '工作室',
  'the campus lab': '校園實驗室', 'Sha Tin': '沙田', 'the auditorium': '禮堂', 'Central Pier': '中環碼頭',
  dinner: '晚飯', lunch: '午飯', homework: '功課', 'the report': '報告', 'the notes': '筆記',
  'the project': '專題', 'the essay': '文章', 'the draft': '草稿',
  'last night.': '尋晚', 'yesterday.': '尋日', 'every Sunday.': '每個星期日', 'this morning.': '今朝', 'last Friday.': '上星期五', 'after school.': '放學後',
  'reading novels': '睇小說', 'playing chess': '捉棋', 'solving puzzles': '解謎', 'practising piano': '練琴', 'drafting essays': '寫文章', 'reviewing grammar': '溫文法',
  'climate policy': '氣候政策', 'public transit': '公共交通', 'digital privacy': '數碼私隱', 'urban housing': '市區住屋', 'oral history': '口述歷史', 'renewable energy': '再生能源',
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
      const n = NAMES[attempt % NAMES.length];
      const p = PLACES[(attempt * 3 + Math.floor(attempt / 12)) % PLACES.length];
      const o = OBJECTS[(attempt * 5 + Math.floor(attempt / 8)) % OBJECTS.length];
      const tm = TIMES[(attempt * 2 + Math.floor(attempt / 6)) % TIMES.length];
      const act = ACTIVITIES[(attempt * 7 + Math.floor(attempt / 10)) % ACTIVITIES.length];
      const top = TOPICS[(attempt * 4 + Math.floor(attempt / 9)) % TOPICS.length];

      const ctx = {
        n, p, pZh: ZH_MAP[p], o, oZh: ZH_MAP[o], tm, tmZh: ZH_MAP[tm],
        act, actZh: ZH_MAP[act], top, topZh: ZH_MAP[top],
      };

      const b = builders[attempt % builders.length](ctx);
      // Clean tokens: split any spaces inside tokens so every chip is a clean single word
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
