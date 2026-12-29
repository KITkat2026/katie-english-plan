// Generator for 1,000 progressive Proofreading items (200 per level, Lv.1 小學 -> Lv.5 大學)

const NAMES = ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan'];
const TOPICS = ['the picnic', 'the project', 'the concert', 'the debate', 'the trip', 'the schedule', 'the proposal', 'the exhibition', 'the workshop', 'the match'];
const PLACES = ['school', 'the library', 'the park', 'the studio', 'the campus', 'the hall', 'the museum', 'the lab', 'the office', 'the forum'];
const NOUNS_PL = ['books', 'posters', 'notebooks', 'folders', 'pencils', 'articles', 'samples', 'charts', 'tickets', 'slides'];
const TIME_TAGS = ['yesterday', 'last week', 'last Monday', 'last night', 'two days ago', 'last month'];

const TEMPLATES = {
  1: [
    (c) => ({
      tokens: ['Although', c.n, 'felt', 'tired,', 'but', 'still', 'joined', c.t + '.'],
      wrongIndex: 4, fix: '（刪去 but）',
      hint: '英文唔可以同時用 although 同 but！',
      zh: 'although 同 but 唔可以並存於同一句，只需要刪去 but。',
      contrast: { bad: '✗ Although ..., but ...', good: '✓ Although ..., ...' },
      tip: 'Although 同 but 係死對頭，一句只留一個！',
    }),
    (c) => ({
      tokens: ['Because', c.n, 'studied', 'hard,', 'so', 'the', 'quiz', 'was', 'easy.'],
      wrongIndex: 4, fix: '（刪去 so）',
      hint: 'because 同 so 唔可以放喺同一句！',
      zh: '英文一句只可以揀 because 或者 so，刪去 so 先啱。',
      contrast: { bad: '✗ Because ..., so ...', good: '✓ Because ..., ...' },
      tip: 'Because 同 so 二選一，有你冇我！',
    }),
    (c) => ({
      tokens: [c.n, 'very', 'likes', 'reading', c.np, 'at', c.p + '.'],
      wrongIndex: 1, fix: 'really',
      hint: 'very 唔可以直接放喺動詞 likes 前面！',
      zh: '「好鍾意」唔可以寫 very like，應該改做 really like 或 like ... very much。',
      contrast: { bad: '✗ very likes', good: '✓ really likes' },
      tip: '想講「好鍾意」用 really like！',
    }),
    (c) => ({
      tokens: ['Please', 'open', 'the', 'light', 'inside', c.p, 'now.'],
      wrongIndex: 1, fix: 'turn on',
      hint: '電器開關唔用 open！',
      zh: '門窗用 open/close，電燈／冷氣／風扇用 turn on / turn off。',
      contrast: { bad: '✗ open the light', good: '✓ turn on the light' },
      tip: '有電嘅嘢用 turn on / turn off！',
    }),
    (c) => ({
      tokens: [c.n, 'don’t', 'want', 'to', 'miss', c.t, 'today.'],
      wrongIndex: 1, fix: 'doesn’t',
      hint: `主語 ${c.n} 係單數第三人稱！`,
      zh: 'He / She / 單數人名否定句要用 doesn’t，唔可以用 don’t。',
      contrast: { bad: `✗ ${c.n} don’t want`, good: `✓ ${c.n} doesn’t want` },
      tip: 'He/She/It 用 doesn’t！',
    }),
    (c) => ({
      tokens: ['We', 'discussed', 'about', c.t, 'at', c.p, c.tm + '.'],
      wrongIndex: 2, fix: '（刪去 about）',
      hint: 'discuss 本身已經有「討論關於」嘅意思！',
      zh: 'discuss 係及物動詞，後面唔可以再加多餘嘅 about。',
      contrast: { bad: '✗ discuss about the plan', good: '✓ discuss the plan' },
      tip: 'Discuss 直接跟事件（冇 about）！',
    }),
    (c) => ({
      tokens: ['Please', 'return', 'back', 'those', c.np, 'to', c.p + '.'],
      wrongIndex: 2, fix: '（刪去 back）',
      hint: 'return 已經包含 back 嘅意思！',
      zh: 'return back 係重複累贅，只需要刪去 back。',
      contrast: { bad: '✗ return back the book', good: '✓ return the book' },
      tip: 'Return 唔加 back；repeat 唔加 again！',
    }),
    (c) => ({
      tokens: ['Did', c.n, 'went', 'to', c.p, c.tm + '?'],
      wrongIndex: 2, fix: 'go',
      hint: '前面已經有過去式助動詞 Did！',
      zh: '疑問句用咗 Did 之後，主動詞必須變返原形 go。',
      contrast: { bad: '✗ Did he went?', good: '✓ Did he go?' },
      tip: 'Did 出場，動詞打回原形！',
    }),
    (c) => ({
      tokens: ['There', 'are', 'much', c.np, 'lying', 'inside', c.p + '.'],
      wrongIndex: 2, fix: 'many',
      hint: `${c.np} 係可數名詞複數！`,
      zh: '可數複數名詞要用 many，唔可以用 much。',
      contrast: { bad: `✗ much ${c.np}`, good: `✓ many ${c.np}` },
      tip: '數得到（加 s）用 many；數唔到用 much！',
    }),
    (c) => ({
      tokens: [c.n, 'am', 'agree', 'with', 'your', 'plan', 'for', c.t + '.'],
      wrongIndex: 1, fix: '（刪去 am）',
      hint: 'agree 本身已經係動詞！',
      zh: 'agree 係動詞唔係形容詞，前面唔可以加 am/is/are。',
      contrast: { bad: '✗ I am agree', good: '✓ I agree' },
      tip: 'Agree 前面永遠唔加 be 動詞！',
    }),
  ],
  2: [
    (c) => ({
      tokens: [c.n, 'suggested', 'to', 'postpone', c.t, 'until', 'Friday.'],
      wrongIndex: 2, fix: 'postponing',
      hint: 'suggest 後面唔可以直接跟 to + 原形動詞！',
      zh: 'suggest 後面應該接 V-ing（suggest postponing）或者 that 子句，唔可用 suggest to V。',
      contrast: { bad: '✗ suggest to go', good: '✓ suggest going' },
      tip: 'Suggest + V-ing（唔用 to V）！',
    }),
    (c) => ({
      tokens: ['Despite', 'of', 'the', 'rain,', c.n, 'attended', c.t + '.'],
      wrongIndex: 1, fix: '（刪去 of）',
      hint: 'Despite 後面直接跟名詞，冇 of！',
      zh: 'in spite of 先有 of；despite 自己一個用，千祈唔好寫 despite of！',
      contrast: { bad: '✗ Despite of the rain', good: '✓ Despite the rain' },
      tip: 'Despite 冇 of；In spite 有 of！',
    }),
    (c) => ({
      tokens: [c.n, 'emphasized', 'on', 'the', 'importance', 'of', c.t + '.'],
      wrongIndex: 2, fix: '（刪去 on）',
      hint: 'emphasize 係及物動詞，直接跟受詞！',
      zh: 'emphasize / mention / enter 後面唔需要加多餘介詞（on / about / into）。',
      contrast: { bad: '✗ emphasize on the point', good: '✓ emphasize the point' },
      tip: 'Verb emphasize 直接跟名詞，冇 on！',
    }),
    (c) => ({
      tokens: ['This', 'kit', 'comprises', 'of', 'six', c.np, 'from', c.p + '.'],
      wrongIndex: 3, fix: '（刪去 of）',
      hint: '主動語態 comprise 唔加 of！',
      zh: 'consist of 先配 of；comprise 係及物動詞（主動唔加 of，被動先用 be comprised of）。',
      contrast: { bad: '✗ comprises of six items', good: '✓ comprises six items' },
      tip: 'Consist OF = Comprise（冇 of）！',
    }),
    (c) => ({
      tokens: ['The', 'new', 'equipments', 'arrived', 'at', c.p, c.tm + '.'],
      wrongIndex: 2, fix: 'equipment',
      hint: 'equipment 係不可數名詞！',
      zh: 'equipment / information / furniture 都係不可數名詞，永遠唔加 -s。',
      contrast: { bad: '✗ equipments / informations', good: '✓ equipment / information' },
      tip: '不可數三寶：equipment, information, furniture！',
    }),
    (c) => ({
      tokens: ['According', 'to', 'me,', c.n, 'should', 'lead', c.t + '.'],
      wrongIndex: 2, fix: '（改用 In my opinion）',
      hint: '英文表達自己觀點唔用 According to me！',
      zh: 'According to 只用嚟引述他人或資料來源；講自己意見要用 In my opinion / In my view。',
      contrast: { bad: '✗ According to me...', good: '✓ In my opinion...' },
      tip: '引述別人用 According to；講自己用 In my opinion！',
    }),
    (c) => ({
      tokens: [c.n, 'married', 'with', 'a', 'musician', 'from', c.p, c.tm + '.'],
      wrongIndex: 2, fix: '（刪去 with）',
      hint: '主動動詞 marry 直接跟配偶！',
      zh: 'marry someone 冇介詞；只有被動形容詞 be married to 先加 to。',
      contrast: { bad: '✗ married with her', good: '✓ married her / was married to her' },
      tip: 'Marry + 人（冇 with）；be married TO + 人！',
    }),
    (c) => ({
      tokens: ['Please', 'explain', 'me', 'the', 'plan', 'for', c.t + '.'],
      wrongIndex: 2, fix: 'to me',
      hint: 'explain 後面跟人一定要加介詞 to！',
      zh: '唔可以寫 explain me something，正確係 explain something to me（或 explain to me ...）。',
      contrast: { bad: '✗ explain me the rule', good: '✓ explain the rule to me' },
      tip: 'Explain TO + 人！',
    }),
    (c) => ({
      tokens: ['These', c.np, 'are', 'too', 'much', 'expensive', 'at', c.p + '.'],
      wrongIndex: 4, fix: '（刪去 much）',
      hint: '形容詞 expensive 前面用 much too，唔用 too much！',
      zh: 'too much 修飾不可數名詞；形容詞前面應該用 much too（或直接用 too）。',
      contrast: { bad: '✗ too much expensive', good: '✓ much too expensive / too expensive' },
      tip: 'Too much + 不可數名詞；Much too + 形容詞！',
    }),
    (c) => ({
      tokens: ['She', 'cannot', 'cope', 'up', 'with', 'all', 'the', c.np + '.'],
      wrongIndex: 3, fix: '（刪去 up）',
      hint: 'cope with 入面冇 up！',
      zh: '正確片語係 cope with（應付），唔可以多加一個 up。',
      contrast: { bad: '✗ cope up with stress', good: '✓ cope with stress' },
      tip: '應付永遠係 cope WITH（冇 up）！',
    }),
  ],
  3: [
    (c) => ({
      tokens: ['Hardly', 'had', c.n, 'reached', c.p, 'than', 'it', 'rained.'],
      wrongIndex: 5, fix: 'when',
      hint: 'Hardly ... ___ 固定配 when，唔係 than！',
      zh: 'Hardly / Scarcely 配 when；No sooner 先配 than。',
      contrast: { bad: '✗ Hardly ... than ...', good: '✓ Hardly ... when ...' },
      tip: 'Hardly...WHEN；No sooner...THAN！',
    }),
    (c) => ({
      tokens: ['Each', 'of', 'the', c.np, 'are', 'kept', 'at', c.p + '.'],
      wrongIndex: 4, fix: 'is',
      hint: '主語核心係單數 Each！',
      zh: 'Each of + 複數名詞 作為主語時，動詞一律用單數（is / has / was）。',
      contrast: { bad: '✗ Each of the books are...', good: '✓ Each of the books is...' },
      tip: 'Each of 永遠當單數主語！',
    }),
    (c) => ({
      tokens: ['The', 'accident', 'was', 'happened', 'outside', c.p, c.tm + '.'],
      wrongIndex: 2, fix: '（刪去 was）',
      hint: 'happen 係不及物動詞，冇被動語態！',
      zh: 'happen / occur / take place / appear 都唔可以寫成被動（was happened）。',
      contrast: { bad: '✗ It was happened yesterday.', good: '✓ It happened yesterday.' },
      tip: 'Happen / occur 永無被動！',
    }),
    (c) => ({
      tokens: [c.n, 'objected', 'to', 'cancel', c.t, 'at', c.p + '.'],
      wrongIndex: 3, fix: 'cancelling',
      hint: 'object to 個 to 係介詞！',
      zh: 'object to + V-ing（反對做某事），同 look forward to 一樣後面要加 -ing。',
      contrast: { bad: '✗ object to cancel', good: '✓ object to cancelling' },
      tip: 'Object to + V-ing；Look forward to + V-ing！',
    }),
    (c) => ({
      tokens: ['Between', 'you', 'and', 'I,', c.t, 'needs', 'more', 'care.'],
      wrongIndex: 3, fix: 'me',
      hint: '介詞 Between 後面代名詞要用賓格！',
      zh: 'between 係介詞，所以後面必須係賓格 you and me，唔係主格 I。',
      contrast: { bad: '✗ between you and I', good: '✓ between you and me' },
      tip: '介詞後面永遠用賓格：between you and ME！',
    }),
    (c) => ({
      tokens: ['The', 'reason', 'why', c.n, 'left', 'is', 'because', 'of', 'rain.'],
      wrongIndex: 6, fix: 'that',
      hint: 'The reason ... is ___ 唔好重複用 because！',
      zh: '正式英文入面 The reason is that...（避免 reason 同 because 語意重複）。',
      contrast: { bad: '✗ The reason is because...', good: '✓ The reason is that...' },
      tip: 'The reason is THAT...！',
    }),
    (c) => ({
      tokens: ['Less', c.np, 'were', 'used', 'at', c.p, c.tm + '.'],
      wrongIndex: 0, fix: 'Fewer',
      hint: `${c.np} 係可數名詞複數！`,
      zh: 'fewer 配可數複數名詞；less 配不可數名詞（less water / less time）。',
      contrast: { bad: `✗ Less ${c.np}`, good: `✓ Fewer ${c.np}` },
      tip: '數得到用 fewer；數唔到用 less！',
    }),
    (c) => ({
      tokens: ['These', 'strict', 'criterias', 'guide', c.t, 'at', c.p + '.'],
      wrongIndex: 2, fix: 'criteria',
      hint: 'criteria 本身已經係拉丁複數！',
      zh: '單數 criterion → 複數 criteria（冇 -s！類似仲有 phenomenon → phenomena）。',
      contrast: { bad: '✗ criterias / phenomenons', good: '✓ criteria / phenomena' },
      tip: 'Criteria 已經係複數，永不加 s！',
    }),
    (c) => ({
      tokens: ['Neither', c.n, 'or', 'his', 'mentor', 'attended', c.t + '.'],
      wrongIndex: 2, fix: 'nor',
      hint: 'Neither 固定配邊個字？',
      zh: 'Neither 必須配 nor；Either 先配 or。',
      contrast: { bad: '✗ Neither A or B', good: '✓ Neither A nor B' },
      tip: 'N 配 N（neither...nor）；E 配 O（either...or）！',
    }),
    (c) => ({
      tokens: ['This', 'design', 'for', c.t, 'is', 'very', 'unique', 'indeed.'],
      wrongIndex: 5, fix: '（刪去 very）',
      hint: 'unique 屬於絕對形容詞！',
      zh: 'unique（獨一無二）唔可以加程度副詞 very 比較，可以刪去或用 truly / quite。',
      contrast: { bad: '✗ very unique', good: '✓ truly unique / unique' },
      tip: 'Unique / perfect 係絕對詞，少用 very！',
    }),
  ],
  4: [
    (c) => ({
      tokens: ['The', 'committee', 'insisted', 'that', c.n, 'submits', c.t, 'early.'],
      wrongIndex: 5, fix: 'submit',
      hint: 'insist that 後面係虛擬語氣 Subjunctive！',
      zh: 'insist / demand / recommend that 後面無論主語單複數，動詞一律用原形 submit。',
      contrast: { bad: '✗ insisted that he submits', good: '✓ insisted that he submit' },
      tip: 'Insist that + S + 原形動詞！',
    }),
    (c) => ({
      tokens: ['The', 'number', 'of', c.np, 'at', c.p, 'have', 'doubled.'],
      wrongIndex: 6, fix: 'has',
      hint: '主語係 The number（數目，單數）！',
      zh: 'The number of... 指一個數目，動詞必須用單數 has（A number of 先用 have）。',
      contrast: { bad: '✗ The number of books have...', good: '✓ The number of books has...' },
      tip: 'The number → 單數 has！',
    }),
    (c) => ({
      tokens: [c.n, 'had', 'better', 'to', 'revise', c.t, 'tonight.'],
      wrongIndex: 3, fix: '（刪去 to）',
      hint: 'had better 後面直接跟原形動詞！',
      zh: 'had better（最好）同 would rather 後面都跟裸不定詞（冇 to）。',
      contrast: { bad: '✗ had better to revise', good: '✓ had better revise' },
      tip: 'Had better + 原形（零 to）！',
    }),
    (c) => ({
      tokens: ['If', c.n, 'would', 'have', 'checked', c.t + ',', 'it', 'succeeded.'],
      wrongIndex: 2, fix: 'had',
      hint: 'If 子句入面唔可以用 would have！',
      zh: 'Third Conditional 嘅 If 子句必須用 had + p.p.（If he had checked...）。',
      contrast: { bad: '✗ If he would have checked', good: '✓ If he had checked' },
      tip: 'If 嗰半句永不用 would have！',
    }),
    (c) => ({
      tokens: ['Never', c.n, 'has', 'seen', 'such', 'clear', c.np, 'here.'],
      wrongIndex: 1, fix: `has ${c.n}`,
      hint: 'Never 放句首必須部分倒裝！',
      zh: 'Never 置於句首時，助動詞 has 必須提前至主語之前。',
      contrast: { bad: `✗ Never ${c.n} has seen`, good: `✓ Never has ${c.n} seen` },
      tip: '否定詞放句首 → 助動詞跳去前面！',
    }),
    (c) => ({
      tokens: ['She', 'would', 'rather', 'to', 'stay', 'inside', c.p, 'today.'],
      wrongIndex: 3, fix: '（刪去 to）',
      hint: 'would rather 後面唔加 to！',
      zh: 'would rather + 原形動詞（寧願……），千祈唔好加 to。',
      contrast: { bad: '✗ would rather to stay', good: '✓ would rather stay' },
      tip: 'Would rather + 原形動詞（冇 to）！',
    }),
    (c) => ({
      tokens: ['This', 'draft', 'for', c.t, 'is', 'more', 'superior', 'to', 'older', 'ones.'],
      wrongIndex: 5, fix: '（刪去 more）',
      hint: 'superior 本身已經帶有比較含義！',
      zh: 'superior / inferior / prior 已經含比較意思，唔可以加 more，而且配 to。',
      contrast: { bad: '✗ more superior to', good: '✓ superior to' },
      tip: 'Superior 唔加 more，亦唔用 than！',
    }),
    (c) => ({
      tokens: ['A', 'number', 'of', c.np, 'at', c.p, 'is', 'missing.'],
      wrongIndex: 6, fix: 'are',
      hint: 'A number of = 許多（複數主語）！',
      zh: 'A number of + 複數名詞 作為主語時，動詞必須用複數 are。',
      contrast: { bad: '✗ A number of books is...', good: '✓ A number of books are...' },
      tip: 'A number of → 複數 are！',
    }),
    (c) => ({
      tokens: ['Seldom', c.n, 'misses', 'any', 'session', 'for', c.t + '.'],
      wrongIndex: 1, fix: `does ${c.n} miss`,
      hint: 'Seldom 置於句首需要助動詞倒裝！',
      zh: `Seldom 放句首引發倒裝：Seldom does ${c.n} miss...。`,
      contrast: { bad: `✗ Seldom ${c.n} misses`, good: `✓ Seldom does ${c.n} miss` },
      tip: 'Seldom / Rarely 放句首 → 補 do/does/did 倒裝！',
    }),
    (c) => ({
      tokens: [c.n, 'is', 'the', 'scholar', 'whom', 'wrote', 'about', c.t, 'at', c.p + '.'],
      wrongIndex: 4, fix: 'who',
      hint: '關係子句入面缺主語（___ wrote），要用主格！',
      zh: 'wrote 之前需要主格關係代名詞 who，而唔係賓格 whom。',
      contrast: { bad: '✗ scholar whom wrote', good: '✓ scholar who wrote' },
      tip: '動詞前做主語用 who；受詞/介詞後用 whom！',
    }),
    (c) => ({
      tokens: ['The', 'draft', 'of', c.t, 'at', c.p, 'was', 'wrote', 'carefully.'],
      wrongIndex: 7, fix: 'written',
      hint: '被動語態 was 後面要跟過去分詞 p.p.！',
      zh: 'write 的三態係 write / wrote / written，被動語態必須用第三態 written。',
      contrast: { bad: '✗ was wrote', good: '✓ was written' },
      tip: 'be + p.p.：was written, was broken, was taken！',
    }),
    (c) => ({
      tokens: ['Scarcely', 'had', c.n, 'finished', c.t, 'than', 'the', 'bell', 'rang.'],
      wrongIndex: 5, fix: 'when',
      hint: 'Scarcely 同 Hardly 一樣配 when！',
      zh: 'Scarcely / Hardly had + S + p.p. 固定配 when，唔係 than。',
      contrast: { bad: '✗ Scarcely ... than', good: '✓ Scarcely ... when' },
      tip: 'Scarcely / Hardly 配 WHEN；No sooner 配 THAN！',
    }),
  ],
  5: [
    (c) => ({
      tokens: [c.n, 'reached', 'a', 'consensus', 'of', 'opinion', 'on', c.t, 'at', c.p + '.'],
      wrongIndex: 4, fix: '（刪去 of opinion）',
      hint: 'consensus 已經係「共同意見」嘅意思（累贅語）！',
      zh: '學術寫作忌諱語意重複（pleonasm），consensus of opinion 應簡化為 consensus。',
      contrast: { bad: '✗ consensus of opinion', good: '✓ consensus' },
      tip: '學術寫作戒冗詞：consensus 已經包含 opinion！',
    }),
    (c) => ({
      tokens: [c.n, 'must', 'revert', 'back', 'to', 'the', 'draft', 'of', c.t, 'at', c.p + '.'],
      wrongIndex: 3, fix: '（刪去 back）',
      hint: 'revert 已經包含「退回／回到」意思！',
      zh: 'revert back 屬於正式寫作常見重複語，刪去 back 即更精煉。',
      contrast: { bad: '✗ revert back to', good: '✓ revert to' },
      tip: 'Revert 唔加 back！',
    }),
    (c) => ({
      tokens: ['The', 'single', 'datum', 'from', c.t, 'at', c.p, 'are', 'anomalous.'],
      wrongIndex: 7, fix: 'is',
      hint: 'datum 係單數（data 先係複數）！',
      zh: 'datum 係拉丁單數名詞，必須配單數動詞 is（注意：data 喺學術寫作多作複數）。',
      contrast: { bad: '✗ The datum are anomalous', good: '✓ The datum is anomalous' },
      tip: 'Datum（單數 is）vs Data（複數 are）！',
    }),
    (c) => ({
      tokens: ['The', c.np, 'at', c.p, 'were', 'sealed', 'lest', 'errors', 'are', 'repeated.'],
      wrongIndex: 8, fix: 'be',
      hint: 'lest（以免）後面要配虛擬語氣原形 be！',
      zh: 'lest 引導正式目的從句，傳統學術英語使用虛擬語氣原形 be（省 should）。',
      contrast: { bad: '✗ lest errors are repeated', good: '✓ lest errors be repeated' },
      tip: 'Lest + S + 原形動詞 (be)！',
    }),
    (c) => ({
      tokens: [c.n, 'argued', 'that', c.t, 'at', c.p, 'is', 'conducive', 'for', 'clarity.'],
      wrongIndex: 8, fix: 'to',
      hint: 'conducive 固定介詞唔係 for！',
      zh: 'conducive to（有助於）係高階學術搭配，唔可以用 conducive for。',
      contrast: { bad: '✗ conducive for clarity', good: '✓ conducive to clarity' },
      tip: 'Conducive TO + 名詞！',
    }),
    (c) => ({
      tokens: ['The', 'outcome', 'of', c.t, 'at', c.p, 'is', 'contingent', 'to', 'funding.'],
      wrongIndex: 8, fix: 'on',
      hint: 'contingent（取決於）固定配邊個介詞？',
      zh: 'contingent on / upon（視乎……），唔可以用 contingent to。',
      contrast: { bad: '✗ contingent to funding', good: '✓ contingent on funding' },
      tip: 'Contingent ON（同 depend on 一樣配 on）！',
    }),
    (c) => ({
      tokens: ['Not', 'until', 'midnight', c.n, 'completed', 'the', 'draft', 'for', c.t + '.'],
      wrongIndex: 3, fix: `did ${c.n} complete`,
      hint: 'Not until 置於句首引發主句倒裝！',
      zh: 'Not until + 時間 放句首，主句必須部分倒裝（did + 主語 + 原形 complete）。',
      contrast: { bad: `✗ Not until midnight ${c.n} completed`, good: `✓ Not until midnight did ${c.n} complete` },
      tip: 'Not until 句首 → 主句補 did/had 倒裝！',
    }),
    (c) => ({
      tokens: [c.n, 'valued', 'mutual', 'cooperation', 'throughout', c.t, 'at', c.p + '.'],
      wrongIndex: 2, fix: '（刪去 mutual）',
      hint: 'cooperation 本身已經代表「雙方共同合作」！',
      zh: '學術精煉寫作避免 mutual cooperation 嘅語意重複，直接用 cooperation 即可。',
      contrast: { bad: '✗ mutual cooperation', good: '✓ cooperation' },
      tip: 'Cooperation 已經係互相合作，唔洗加 mutual！',
    }),
    (c) => ({
      tokens: [c.n, 'noted', 'that', 'neglect', 'of', c.t, 'is', 'tantamount', 'with', 'failure.'],
      wrongIndex: 8, fix: 'to',
      hint: 'tantamount（等同於）固定配邊個介詞？',
      zh: 'tantamount to（等同於……），係大學級法律與評論常見搭配。',
      contrast: { bad: '✗ tantamount with neglect', good: '✓ tantamount to neglect' },
      tip: 'Tantamount TO！',
    }),
    (c) => ({
      tokens: [c.n, 'published', c.np, 'which', 'method', 'remained', 'opaque', 'at', c.p + '.'],
      wrongIndex: 3, fix: 'whose',
      hint: '呢度表示「嗰啲資料嘅方法」，屬所有格！',
      zh: '所有格關係代名詞要用 whose（findings whose method...），唔可以用 which。',
      contrast: { bad: '✗ findings which method', good: '✓ findings whose method' },
      tip: '表示「……的 + 名詞」用 whose！',
    }),
  ],
};

export function generateProofreadingBank(seedItems = []) {
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seen = new Set(out.map((q) => q.tokens.join(' ').toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const tpls = TEMPLATES[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 40000) {
      attempt++;
      const c = {
        n: NAMES[attempt % NAMES.length],
        t: TOPICS[(attempt * 3 + Math.floor(attempt / 12)) % TOPICS.length],
        p: PLACES[(attempt * 5 + Math.floor(attempt / 10)) % PLACES.length],
        np: NOUNS_PL[(attempt * 7 + Math.floor(attempt / 8)) % NOUNS_PL.length],
        tm: TIME_TAGS[(attempt * 2 + Math.floor(attempt / 6)) % TIME_TAGS.length],
      };
      const built = tpls[attempt % tpls.length](c);
      const joined = built.tokens.join(' ');
      const key = joined.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);

      const badTok = built.tokens[built.wrongIndex];
      const fixedTokens = built.tokens.map((tok, i) =>
        i === built.wrongIndex
          ? (built.fix.includes('刪去') ? '' : built.fix.replace(/（[^）]*）/g, '').trim())
          : tok
      ).filter(Boolean);

      out.push({
        id: `pf-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'proofreading',
        level,
        tokens: built.tokens,
        wrongIndex: built.wrongIndex,
        fix: built.fix,
        acceptFixes: [built.fix.toLowerCase()],
        hint: built.hint,
        zh: `${built.zh}（錯字：「${badTok}」→ ${built.fix}）`,
        example: fixedTokens.join(' '),
        contrast: built.contrast,
        tip: built.tip,
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`proofreading level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
