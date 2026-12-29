// Generator for 1,000 progressive Confusing Words items (200 per level, Lv.1 小學 -> Lv.5 大學)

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
  for (const d of distractors) {
    if (d && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  const copy = [...unique];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PAIR_GROUPS = {
  1: [
    { a: 'borrow', b: 'lend', ds: ['keep', 'bring'], aZh: '借入（自己用）', bZh: '借出（借畀人）', tip: '借入用 borrow，借出用 lend（lend + 人 + 物）！',
      aFrames: [
        'Can I ___ {obj} from {person}?',
        'May {subj} ___ {obj} for {dur}?',
        '{subj} asked to ___ {obj} because {pron} forgot {poss}.',
        'Students can ___ {obj} from the library for {dur}.',
        'I need to ___ {obj} from {person} before class starts.',
      ],
      bFrames: [
        'Could you ___ me {obj} for {dur}?',
        'Thank you for agreeing to ___ {person} {obj}.',
        '{subj} kindly offered to ___ me {obj} yesterday.',
        'Please ___ {person} {obj} if you have finished using it.',
        'My teacher will ___ us {obj} during the lesson.',
      ],
    },
    { a: 'fun', b: 'funny', ds: ['enjoy', 'happy'], aZh: '好玩、愉快（不可數名詞）', bZh: '好笑、滑稽（令人發笑）', tip: 'Fun = 好玩（have fun）；Funny = 好笑（ha-ha）！',
      aFrames: [
        'We had great ___ at {place} yesterday.',
        'Playing {game} with {person} is always great ___.',
        '{subj} had a lot of ___ during the trip to {place}.',
        'Joining the school camp at {place} sounds like real ___.',
        'Everyone expects to have ___ playing {game} after school.',
      ],
      bFrames: [
        'The story about {person} was so ___ that everyone laughed.',
        '{subj} told a very ___ joke about {game} in class.',
        'That cartoon we watched at {place} was really ___.',
        'Our classmate drew a ___ picture during art class.',
        'The actor made a ___ face and the audience roared.',
      ],
    },
    { a: 'excited', b: 'exciting', ds: ['excite', 'excites'], aZh: '感到興奮（形容人嘅感受）', bZh: '令人興奮（形容事物）', tip: '人用 -ed（excited），物用 -ing（exciting）！',
      aFrames: [
        '{subj} felt very ___ about visiting {place}.',
        'The students are ___ to play {game} tomorrow.',
        '{person} looked ___ when opening the gift from {subj}.',
        'We were all ___ before the trip to {place}.',
        'Are you ___ about the upcoming competition at {place}?',
      ],
      bFrames: [
        'The match of {game} at {place} was extremely ___.',
        'We had an ___ afternoon exploring {place}.',
        'What an ___ announcement from {person} today!',
        'Reading that adventure novel was really ___ for {person}.',
        'The final round of {game} proved to be very ___.',
      ],
    },
    { a: 'bored', b: 'boring', ds: ['bore', 'bores'], aZh: '覺得悶（人嘅感受）', bZh: '令人覺得悶（事物）', tip: '我好悶用 bored；呢套戲好悶用 boring！',
      aFrames: [
        '{subj} felt ___ waiting at {place} for {dur}.',
        'Children quickly get ___ if they cannot play {game}.',
        '{person} looked ___ during the long ride to {place}.',
        'I became ___ after sitting quietly for {dur}.',
        'Were you ___ staying indoors for {dur}?',
      ],
      bFrames: [
        'The lecture at {place} was so ___ that I nearly slept.',
        '{subj} thought the long documentary was rather ___.',
        'Doing the same task for {dur} can be quite ___.',
        'Nobody likes a ___ speech during morning assembly.',
        'That rulebook for {game} sounded very ___ to {person}.',
      ],
    },
    { a: 'say', b: 'tell', ds: ['talk', 'speak'], aZh: '講出內容（say + 說話）', bZh: '告訴某人（tell + 人 + 事）', tip: 'Tell 後面即跟人；Say 後面跟說話內容！',
      aFrames: [
        'What did {person} ___ about the trip to {place}?',
        'Please ___ "thank you" when receiving {obj}.',
        '{subj} forgot to ___ goodbye before leaving {place}.',
        'I heard {person} ___ that {game} starts at noon.',
        'Always remember to ___ sorry after making a mistake.',
      ],
      bFrames: [
        'Please ___ me the truth about {obj}.',
        '{subj} will ___ {person} a secret after {game}.',
        'Did {person} ___ you the schedule for {place}?',
        'Grandma loves to ___ us stories for {dur}.',
        'Can you ___ the class where you found {obj}?',
      ],
    },
    { a: 'listen', b: 'hear', ds: ['sound', 'watch'], aZh: '專心去聽（常配 to）', bZh: '自然聽到（冇 to）', tip: 'Listen TO = 專心聽；Hear = 耳朵聽到（冇 to）！',
      aFrames: [
        'Please ___ carefully to {person} at {place}.',
        '{subj} likes to ___ to soft music for {dur}.',
        'Students must ___ to the safety rules before {game}.',
        'Always ___ to your partner during group discussions.',
        'We sat quietly to ___ to the instructions from {person}.',
      ],
      bFrames: [
        'Can you ___ someone knocking outside {place}?',
        '{subj} could clearly ___ the cheering from {game}.',
        'I did not ___ my alarm ring after sleeping for {dur}.',
        'Did {person} ___ that strange noise near the gate?',
        'We can ___ birds singing every morning at {place}.',
      ],
    },
    { a: 'bring', b: 'take', ds: ['fetch', 'carry'], aZh: '帶過嚟（去目的地／呢邊）', bZh: '帶走（離開去另一邊）', tip: '帶嚟呢度用 bring；帶走去嗰邊用 take！',
      aFrames: [
        'Remember to ___ {obj} to school tomorrow.',
        'Please ___ {obj} here when you come to {place}.',
        '{subj} promised to ___ snacks for {person}.',
        'Did you ___ your jacket to {place} today?',
        'Could you ___ {obj} back to the classroom?',
      ],
      bFrames: [
        'Don’t forget to ___ {obj} home when leaving {place}.',
        '{subj} will ___ {person} to the clinic later.',
        'Please ___ these finished forms away from {place}.',
        'Remember to ___ an umbrella with you on your way out.',
        'He needs to ___ his parcel to the post office.',
      ],
    },
    { a: 'few', b: 'little', ds: ['many', 'much'], aZh: '少許（配可數複數名詞）', bZh: '少許（配不可數名詞）', tip: '數得到用 a few；數唔到用 a little！',
      aFrames: [
        'Only a ___ students stayed at {place} for {dur}.',
        '{subj} bought a ___ notebooks before visiting {place}.',
        'There are a ___ seats left near {person}.',
        'A ___ friends joined us for {game} yesterday.',
        'We still have a ___ minutes before leaving {place}.',
      ],
      bFrames: [
        'We only have a ___ water left at {place}.',
        '{subj} added a ___ honey to the warm tea.',
        'There is a ___ time remaining for {game}.',
        'Please put a ___ sugar into {person}’s cup.',
        'We received a ___ useful feedback after {dur}.',
      ],
    },
    { a: 'win', b: 'beat', ds: ['lose', 'earn'], aZh: '贏得（比賽／獎項）', bZh: '打敗（對手／人）', tip: '贏比賽/獎用 win；打敗對手用 beat！',
      aFrames: [
        '{subj} hopes to ___ the championship at {place}.',
        'Our team worked hard to ___ first prize in {game}.',
        'Did {person} ___ a medal yesterday?',
        'They trained for {dur} to ___ the trophy.',
        'With teamwork, we can ___ this match easily.',
      ],
      bFrames: [
        'Our school managed to ___ the visitors at {place}.',
        '{subj} tried to ___ {person} at {game}.',
        'We trained for {dur} and finally ___ the champions.',
        'Can our class ___ Class 6A in the relay race?',
        '{person} is determined to ___ last year’s winner.',
      ],
    },
    { a: 'spend', b: 'cost', ds: ['take', 'pay'], aZh: '人做主語花費時間/金錢', bZh: '物件做主語價值幾多錢', tip: '人用 spend (+V-ing)；件貨用 cost！',
      aFrames: [
        '{subj} likes to ___ {dur} practising {game}.',
        'How much time did {person} ___ revising at {place}?',
        'I will ___ my pocket money buying {obj}.',
        'Students should ___ {dur} reading every day.',
        'We decided to ___ the weekend hiking near {place}.',
      ],
      bFrames: [
        'How much did {obj} ___ at the shop near {place}?',
        'A new ticket for {game} will ___ fifty dollars.',
        'This handmade gift for {person} did not ___ much.',
        'Repairing {obj} might ___ more than buying a new one.',
        'Lunch at the café near {place} will ___ eighty dollars.',
      ],
    },
  ],
  2: [
    { a: 'affect', b: 'effect', ds: ['effective', 'effort'], aZh: '影響（動詞 verb）', bZh: '影響／效果（名詞 noun）', tip: 'Affect = 動詞 (Action)；Effect = 名詞 (End result)！',
      aFrames: [
        'Lack of sleep can seriously ___ {person}’s focus at {place}.',
        'Heavy rain may ___ the schedule of {game} today.',
        'Eating junk food will ___ how well {subj} performs.',
        'Constant noise at {place} tends to ___ students’ reading.',
        'Stress for {dur} can negatively ___ one’s health.',
      ],
      bFrames: [
        'The new rule had a positive ___ on {place}.',
        'Regular exercise has a clear ___ on {person}’s mood.',
        'Studying for {dur} produced an immediate ___ in class.',
        'The medicine took ___ shortly after leaving {place}.',
        'We discussed the long-term ___ of {game} on teamwork.',
      ],
    },
    { a: 'rise', b: 'raise', ds: ['arise', 'lift'], aZh: '自己升起（不及物，冇受詞）', bZh: '舉起／提高（及物，有受詞）', tip: 'Rise 自己升；Raise 後面跟物件（舉手/加價）！',
      aFrames: [
        'Prices at {place} continue to ___ every year.',
        'The sun will ___ early while we camp at {place}.',
        'Temperatures began to ___ sharply after {dur}.',
        'Excitement will ___ before the finals of {game}.',
        'Smoke started to ___ from behind {place}.',
      ],
      bFrames: [
        'Please ___ your hand if you want to borrow {obj}.',
        '{subj} helped ___ money for charity at {place}.',
        'The school plans to ___ awareness about recycling.',
        '{person} had to ___ the banner higher during {game}.',
        'Parents try to ___ children to be polite and honest.',
      ],
    },
    { a: 'advice', b: 'advise', ds: ['advices', 'suggest'], aZh: '建議（不可數名詞，c 結尾）', bZh: '勸告／建議（動詞，s 結尾）', tip: 'Advice 係名詞（冇 s）；Advise 係動詞（s 發 /z/ 音）！',
      aFrames: [
        '{person} gave {subj} a helpful piece of ___ at {place}.',
        'Follow your mentor’s ___ before joining {game}.',
        'Thank you for offering practical ___ about {obj}.',
        'Good ___ saved us from wasting {dur} at {place}.',
        'Students often seek ___ when choosing subjects.',
      ],
      bFrames: [
        'Doctors strongly ___ {person} to rest for {dur}.',
        'I would ___ {subj} to double-check {obj}.',
        'Teachers ___ candidates to arrive early at {place}.',
        'Would you ___ us to postpone {game} until Friday?',
        '{person} chose to ___ the committee on safety.',
      ],
    },
    { a: 'accept', b: 'except', ds: ['expect', 'aspect'], aZh: '接受（動詞）', bZh: '除了……之外（介詞）', tip: 'Accept = 接受（A=agree）；Except = 除外（EX=exclude）！',
      aFrames: [
        '{subj} gladly decided to ___ the invitation to {place}.',
        'Did {person} ___ your apology for {obj}?',
        'The team refused to ___ defeat after playing {game}.',
        'Most shops at {place} ___ digital payment now.',
        'It takes courage to ___ constructive criticism.',
      ],
      bFrames: [
        'Everyone attended {place} ___ {person}, who was ill.',
        'All rules of {game} are simple ___ the final one.',
        '{subj} finished every exercise ___ the last page.',
        'The hall at {place} is open daily ___ Sundays.',
        'He brought everything ___ {obj}.',
      ],
    },
    { a: 'beside', b: 'besides', ds: ['behind', 'beyond'], aZh: '喺……隔離（位置）', bZh: '除……之外還有（加埋）', tip: 'Beside = next to；Besides = in addition to（多咗個 s 即係加多樣）！',
      aFrames: [
        '{subj} sat quietly ___ {person} at {place}.',
        'Please leave {obj} ___ the window before {game}.',
        'A neat café opened right ___ {place}.',
        'She placed her bag ___ the wooden bench.',
        'Wait for {person} standing ___ the entrance.',
      ],
      bFrames: [
        '___ {game}, {subj} also enjoys sketching at {place}.',
        'What languages do you speak ___ English?',
        '___ losing {obj}, he missed the bus by {dur}.',
        'Nobody else volunteered ___ {person}.',
        'We need water and fruit ___ sandwiches for the hike.',
      ],
    },
    { a: 'quiet', b: 'quite', ds: ['quit', 'calm'], aZh: '安靜（形容詞）', bZh: '相當／頗為（副詞）', tip: 'QuiET 似 silent（e 喺尾）；QuITE 似 very（t 喺入面）！',
      aFrames: [
        'Please keep ___ inside the reading corner at {place}.',
        '{subj} looked for a ___ room to study for {dur}.',
        'The streets around {place} became ___ after midnight.',
        'Remember to stay ___ while {person} explains {game}.',
        'It was surprisingly ___ during lunch today.',
      ],
      bFrames: [
        'The test at {place} was ___ challenging for {person}.',
        '{subj} felt ___ satisfied after practising for {dur}.',
        'Playing {game} outdoors is ___ refreshing.',
        'Your answer about {obj} is ___ accurate.',
        'We arrived at {place} ___ early this morning.',
      ],
    },
    { a: 'sensible', b: 'sensitive', ds: ['sensed', 'sensation'], aZh: '明智、合理嘅', bZh: '敏感、易受影響嘅', tip: 'Sensible = 有常識好明智；Sensitive = 敏感易唔開心/過敏！',
      aFrames: [
        'It is ___ to bring {obj} before heading to {place}.',
        '{subj} made a ___ decision after thinking for {dur}.',
        'Wearing comfortable shoes for {game} is very ___.',
        '{person} gave a ___ plan that saved everyone time.',
        'Saving a portion of allowance is a ___ habit.',
      ],
      bFrames: [
        'Her skin is very ___ to sunlight at {place}.',
        '{person} is ___ to loud noises during {game}.',
        'Teachers handle ___ topics with great care.',
        'This camera sensor is ___ even in dim light.',
        'Please be kind because {subj} is feeling ___ today.',
      ],
    },
    { a: 'economic', b: 'economical', ds: ['economy', 'economics'], aZh: '經濟上嘅（政策／發展）', bZh: '慳錢、經濟實惠嘅', tip: 'Economic = 國家經濟；Economical = 抵用慳錢！',
      aFrames: [
        'The forum at {place} focused on ___ growth.',
        'Tourism brings major ___ benefits to {place}.',
        '{subj} read an article about recent ___ trends.',
        'The report studied the ___ impact of remote work.',
        '{person} is preparing a presentation on ___ policy.',
      ],
      bFrames: [
        'Taking the MTR to {place} is more ___ than a taxi.',
        'LED bulbs are an ___ choice for saving power.',
        '{subj} prefers an ___ way to commute for {dur}.',
        'Buying {obj} in bulk is usually more ___.',
        'Small electric cars are known to be very ___.',
      ],
    },
    { a: 'historic', b: 'historical', ds: ['history', 'historian'], aZh: '具歷史性重大意義嘅', bZh: '同歷史有關嘅（書／背景）', tip: 'Historic = 創造歷史嘅大日子；Historical = 同歷史題材相關！',
      aFrames: [
        'Tourists admired the ___ monument near {place}.',
        'Winning {game} was a ___ moment for the school.',
        'Delegates signed a ___ agreement at {place}.',
        'We stood before a ___ clock tower built a century ago.',
        'It marked a ___ breakthrough for {person}’s team.',
      ],
      bFrames: [
        '{subj} enjoys reading ___ novels set in {place}.',
        'The museum stores rare ___ documents about {obj}.',
        'Our teacher checked the essay for ___ accuracy.',
        'We watched a ___ drama for {dur} last night.',
        '{person} specialises in ___ research on Asia.',
      ],
    },
    { a: 'principal', b: 'principle', ds: ['prince', 'primary'], aZh: '校長／主要嘅', bZh: '原則／信念／原理', tip: 'PrinciPAL = 校長係你嘅好朋友 (pal)；PrinciPLE = 原則 (rule)！',
      aFrames: [
        'The ___ welcomed every guest visiting {place}.',
        '{subj} spoke briefly with the ___ after {game}.',
        'Cost is the ___ reason we chose {obj}.',
        'The ___ announced a new reading challenge today.',
        'Our ___ praised {person} during assembly.',
      ],
      bFrames: [
        'Honesty is a fundamental ___ in our classroom.',
        'She explained the scientific ___ behind {obj}.',
        '{person} refuses to break a core moral ___.',
        'Fair play is the guiding ___ of {game}.',
        'In ___, everyone agreed with the proposal at {place}.',
      ],
    },
  ],
  3: [
    { a: 'assure', b: 'ensure', ds: ['insure', 'secure'], aZh: '向某人保證（消除疑慮，+ 人）', bZh: '確保（某件事發生）', tip: 'Assure + 人（令你放心）；Ensure + 事（確保做到）；Insure = 買保險！',
      aFrames: [
        'I can ___ you that {obj} is safe at {place}.',
        '{person} tried to ___ {subj} before the finals of {game}.',
        'The guide will ___ all travellers of a smooth trip.',
        'Teachers ___ parents that students are well supported.',
        'Let me ___ the team that every detail is checked.',
      ],
      bFrames: [
        'Locking the door helps ___ safety inside {place}.',
        'Please review {obj} carefully to ___ full accuracy.',
        'Clear rules ___ fair play throughout {game}.',
        '{subj} practised for {dur} to ___ a confident delivery.',
        'Measures were taken to ___ clean water for {person}.',
      ],
    },
    { a: 'imply', b: 'infer', ds: ['apply', 'refer'], aZh: '暗示（講嘅一方）', bZh: '推論（聽／讀嘅一方）', tip: '講話者 imply（暗示）；讀者/聽者 infer（推斷出嚟）！',
      aFrames: [
        'Did {person} ___ that {game} might be cancelled?',
        'The report seems to ___ a delay at {place}.',
        'Her silence seemed to ___ disagreement about {obj}.',
        'I did not mean to ___ that {subj} was careless.',
        'Does this headline ___ a change in school policy?',
      ],
      bFrames: [
        'Readers can ___ the author’s attitude from the tone.',
        'From the clues at {place}, we may ___ what happened.',
        '{subj} managed to ___ the meaning of {obj} in context.',
        'What can {person} ___ from the data gathered over {dur}?',
        'Listeners quickly ___ nervousness from his fast speech.',
      ],
    },
    { a: 'disinterested', b: 'uninterested', ds: ['bored', 'careless'], aZh: '公正無私、冇利益衝突', bZh: '唔感興趣、覺得悶', tip: 'Uninterested = 冇興趣；Disinterested = 客觀公平（評判）！',
      aFrames: [
        'A ___ judge must oversee the final of {game}.',
        'We sought advice from a ___ expert at {place}.',
        'A ___ referee keeps the contest fair for {person}.',
        'The panel required ___ reviewers to evaluate {obj}.',
        'Only a ___ third party can settle the dispute neutrally.',
      ],
      bFrames: [
        '{subj} appeared completely ___ in the talk at {place}.',
        'Several spectators grew ___ after watching for {dur}.',
        '{person} seemed ___ in discussing {obj} further.',
        'Students look ___ when lessons lack interaction.',
        'He looked ___ throughout the briefing on {game}.',
      ],
    },
    { a: 'continual', b: 'continuous', ds: ['constant', 'frequent'], aZh: '斷斷續續但重複不斷', bZh: '連續無間斷', tip: 'Continuous = 唔停（一條直線）；Continual = 停吓又嚟（好頻密）！',
      aFrames: [
        '___ interruptions at {place} distracted {person}.',
        '{subj} grew tired of the ___ arguments during {game}.',
        'Frequent and ___ complaints forced a review of {obj}.',
        'The teacher warned against ___ lateness for {dur}.',
        '___ phone alerts ruined my afternoon focus.',
      ],
      bFrames: [
        '___ rain flooded the footpath near {place} for {dur}.',
        'The machine produces a ___ hum without stopping.',
        'Athletes need ___ practice to maintain stamina in {game}.',
        'A ___ line of visitors waited outside {place}.',
        '{subj} kept ___ eye contact during the presentation.',
      ],
    },
    { a: 'explicit', b: 'implicit', ds: ['exact', 'obscure'], aZh: '明確直接講清楚', bZh: '含蓄暗示、未明講', tip: 'Explicit = 講出口寫到明 (EX=out)；Implicit = 藏喺入面 (IM=in)！',
      aFrames: [
        'The coach gave ___ instructions before {game} began.',
        'There was an ___ rule prohibiting food at {place}.',
        '{person} stated an ___ deadline for submitting {obj}.',
        'Contracts require ___ consent from every participant.',
        '{subj} appreciated the ___ feedback after {dur}.',
      ],
      bFrames: [
        'There is an ___ trust between {subj} and {person}.',
        'The ending carried an ___ criticism of greed.',
        'Nodding quietly showed ___ agreement at {place}.',
        'His frown conveyed an ___ warning about {obj}.',
        'Many rules of etiquette remain ___ in society.',
      ],
    },
    { a: 'perspective', b: 'prospective', ds: ['protective', 'productive'], aZh: '觀點／角度（名詞）', bZh: '潛在／未來可能嘅（形容詞）', tip: 'Perspective = 睇法角度；Prospective = 即將/未來（如準學生）！',
      aFrames: [
        'Travelling to {place} broadens {person}’s ___.',
        'From a student’s ___, {obj} should be clearer.',
        '{subj} gained a fresh ___ after talking for {dur}.',
        'The essay compares the issue from two cultural ___.',
        'Watching {game} live changed my ___ entirely.',
      ],
      bFrames: [
        '___ students toured the campus at {place} today.',
        'The committee interviewed several ___ coaches for {game}.',
        '{person} met a ___ sponsor interested in {obj}.',
        '___ buyers inspected the premises for {dur}.',
        'The university hosted an open day for ___ applicants.',
      ],
    },
    { a: 'precede', b: 'proceed', ds: ['exceed', 'recede'], aZh: '喺……之前發生', bZh: '繼續前進／進行', tip: 'Pre-cede = 前（pre = before）；Pro-ceed = 向前繼續（pro = forward）！',
      aFrames: [
        'A brief warm-up must ___ every match of {game}.',
        'Dark clouds often ___ heavy storms over {place}.',
        'Careful planning should ___ the purchase of {obj}.',
        'An opening speech will ___ the concert at {place}.',
        'Silence seemed to ___ {person}’s big announcement.',
      ],
      bFrames: [
        'After the pause, {subj} asked the team to ___.',
        'Once signed, the event at {place} may ___ as planned.',
        'Please ___ to the next question about {obj}.',
        'Work continued to ___ smoothly for {dur}.',
        'We should ___ with caution before changing {game}.',
      ],
    },
    { a: 'stationary', b: 'stationery', ds: ['stable', 'static'], aZh: '靜止唔郁（-ary 形容詞）', bZh: '文具（-ery 名詞）', tip: 'StationERy 有 E → Eraser / pEn（文具）；StationAry 有 A → stAnd still（企定）！',
      aFrames: [
        'The vehicle remained ___ outside {place} for {dur}.',
        'Keep the target ___ while practising {game}.',
        'A ___ bicycle allows indoor exercise anytime.',
        'The queue appeared completely ___ near the gate.',
        'Photographers need the tripod to stay ___.',
      ],
      bFrames: [
        '{subj} bought colourful ___ near {place} yesterday.',
        'Pack your ___ carefully inside {obj}.',
        'The school shop sells affordable ___ for {person}.',
        'Please restock office ___ before next week.',
        'She spent {dur} organising her desk ___.',
      ],
    },
    { a: 'elicit', b: 'illicit', ds: ['explicit', 'limit'], aZh: '引出／套取（反應或資料，動詞）', bZh: '非法、違禁嘅（形容詞）', tip: 'Elicit = 誘發出回應（e = out）；Illicit = 不合法（il = illegal）！',
      aFrames: [
        'The teacher’s question helped ___ thoughtful views at {place}.',
        '{person} hoped to ___ honest feedback about {obj}.',
        'His joke managed to ___ laughter during {game}.',
        'Surveys are designed to ___ clear data over {dur}.',
        'Open prompts ___ richer essays from students.',
      ],
      bFrames: [
        'Officers cracked down on ___ trade near {place}.',
        'Using ___ materials during exams leads to penalties.',
        'The investigation uncovered an ___ network of sales.',
        '{person} refused to join any ___ scheme involving {obj}.',
        'Strict laws deter ___ dumping of waste.',
      ],
    },
    { a: 'negligible', b: 'negligent', ds: ['negative', 'neglected'], aZh: '微不足道、可忽略嘅', bZh: '疏忽大意、失職嘅', tip: 'Negligible = 影響極細；Negligent = 做嘢唔小心疏忽！',
      aFrames: [
        'The cost difference at {place} was practically ___.',
        'Delaying by {dur} had a ___ effect on {game}.',
        'The error in {obj} proved statistically ___.',
        'Changes in wind speed remained ___ all morning.',
        'Overall risk to {person} was deemed ___.',
      ],
      bFrames: [
        'The driver was found ___ after ignoring signs at {place}.',
        'Being ___ with {obj} caused unnecessary trouble.',
        'Inspectors criticised the firm for ___ maintenance.',
        'It would be ___ to leave safety gates unlocked for {dur}.',
        'A ___ supervisor overlooked obvious hazards.',
      ],
    },
  ],
  4: [
    { a: 'ambiguous', b: 'ambivalent', ds: ['anxious', 'arbitrary'], aZh: '含糊不清、可有多種解釋', bZh: '內心矛盾、好壞參半', tip: 'Ambiguous = 意思模稜兩可；Ambivalent = 心情又愛又恨！',
      aFrames: [
        'The wording of {obj} was too ___ to enforce at {place}.',
        'An ___ rule often causes disputes during {game}.',
        'Reviewers flagged the conclusion as overly ___.',
        '{person} gave an ___ reply that confused {subj}.',
        'Avoid ___ phrasing when drafting exam answers.',
      ],
      bFrames: [
        '{subj} felt ___ about moving away from {place}.',
        'Many voters remain ___ toward the proposed policy.',
        '{person} was ___ about quitting {game} after {dur}.',
        'Students expressed ___ feelings about online testing.',
        'I feel ___ about accepting the demanding offer.',
      ],
    },
    { a: 'mitigate', b: 'militate', ds: ['meditate', 'motivate'], aZh: '緩和、減輕（風險／損害）', bZh: '不利於／阻礙（常配 against）', tip: 'Mitigate = 減輕壞事（mild）；Militate against = 阻礙/不利（military 抗衡）！',
      aFrames: [
        'Planting trees helps ___ urban heat around {place}.',
        'Clear guidelines ___ misunderstandings regarding {obj}.',
        'New drainage systems ___ flooding after storms lasting {dur}.',
        'Early preparation can ___ anxiety before {game}.',
        'Policies aim to ___ the financial burden on families.',
      ],
      bFrames: [
        'Poor lighting may ___ against safety at {place}.',
        'Unreliable data tends to ___ against adopting {obj}.',
        'Tight deadlines ___ against thorough research over {dur}.',
        'Heavy fatigue can ___ against peak performance in {game}.',
        'Public scepticism might ___ against rapid reform.',
      ],
    },
    { a: 'imminent', b: 'eminent', ds: ['prominent', 'permanent'], aZh: '迫在眉睫、即將發生', bZh: '傑出顯赫、享負盛名', tip: 'Imminent = 馬上要發生（危險/風暴）；Eminent = 德高望重嘅專家！',
      aFrames: [
        'Warnings signalled the ___ arrival of a typhoon at {place}.',
        'An ___ deadline prompted {subj} to finish {obj}.',
        'Tension grew before the ___ start of {game}.',
        'Forecasts predicted ___ disruption lasting {dur}.',
        'Staff prepared calmly for the ___ inspection.',
      ],
      bFrames: [
        'An ___ scholar delivered the keynote at {place}.',
        '{person} consulted an ___ surgeon regarding recovery.',
        'The university invited several ___ historians.',
        'Her grandfather was an ___ figure in civic life.',
        'An ___ architect redesigned the hall around {obj}.',
      ],
    },
    { a: 'credible', b: 'credulous', ds: ['incredible', 'credit'], aZh: '可信、有根據嘅', bZh: '輕信、容易受騙嘅', tip: 'Credible = 值得信賴嘅來源；Credulous = 太天真容易信人！',
      aFrames: [
        'Academic essays must cite ___ sources from {place}.',
        '{subj} offered a ___ explanation regarding {obj}.',
        'Police required ___ witnesses before closing the case.',
        'A ___ study spanning {dur} supported the theory.',
        'Journalists verify claims through ___ channels.',
      ],
      bFrames: [
        'Online scams often target ___ readers at {place}.',
        'Only a ___ observer would believe that rumour about {game}.',
        '{person} was too ___ to question the suspicious link.',
        'Media literacy protects students from becoming ___.',
        'A ___ crowd applauded the exaggerated advertisement.',
      ],
    },
    { a: 'discreet', b: 'discrete', ds: ['distinct', 'distant'], aZh: '謹慎低調、顧及私隱', bZh: '獨立分開、互不相連', tip: 'DiscrEET = 守秘密低調；DiscrETE = 被 t 隔開（各自獨立）！',
      aFrames: [
        '{person} made a ___ enquiry at {place} regarding {obj}.',
        'Counsellors must stay ___ about student records.',
        'A ___ reminder helped {subj} stay focused during {game}.',
        'Investigators maintained ___ surveillance for {dur}.',
        'Being ___ avoids embarrassing colleagues publicly.',
      ],
      bFrames: [
        'The syllabus is divided into six ___ modules at {place}.',
        'Researchers analysed ___ categories of data from {obj}.',
        'Speech consists of ___ sounds combined rapidly.',
        'The project comprises three ___ phases spanning {dur}.',
        'Keep the chemicals in ___ labelled containers.',
      ],
    },
    { a: 'deprecate', b: 'depreciate', ds: ['appreciate', 'deprive'], aZh: '反對／唔贊成（或淘汰）', bZh: '貶值、價值下跌', tip: 'Depreciate 有 i → price 價錢下跌；Deprecate = 表示反對！',
      aFrames: [
        'Critics strongly ___ the reckless shortcut taken at {place}.',
        'Engineers now ___ that outdated function in {obj}.',
        '{person} tended to ___ shortcuts during {game}.',
        'Many educators ___ rote memorisation without understanding.',
        'The committee chose to ___ harsh punitive measures.',
      ],
      bFrames: [
        'New electronics quickly ___ within {dur} of purchase.',
        'The currency continued to ___ amid market uncertainty.',
        'Real assets rarely ___ as sharply as vehicles.',
        'Neglect caused the value of {obj} at {place} to ___.',
        'Inflation may ___ household savings over time.',
      ],
    },
    { a: 'judicious', b: 'judicial', ds: ['just', 'judgemental'], aZh: '明智審慎、有判斷力', bZh: '司法／法庭嘅', tip: 'Judicious = 審慎聰明；Judicial = 法院司法系統！',
      aFrames: [
        '___ use of evidence strengthened {subj}’s essay at {place}.',
        '{person} made a ___ balance between study and {game}.',
        'Spending {dur} on revision proved a ___ strategy.',
        '___ editing sharpened the clarity of {obj}.',
        'Leaders rely on ___ judgement during crises.',
      ],
      bFrames: [
        'The reform aimed to uphold ___ independence.',
        'A ___ review examined the disputed regulation at {place}.',
        'Citizens expect transparent ___ procedures.',
        '___ rulings establish binding legal precedents.',
        'The matter was referred for ___ scrutiny.',
      ],
    },
    { a: 'prescribe', b: 'proscribe', ds: ['describe', 'inscribe'], aZh: '開藥方／規定應該做', bZh: '明令禁止', tip: 'PREscribe = 開方建議（醫生）；PROscribe = 禁止（prohibit）！',
      aFrames: [
        'The doctor decided to ___ rest for {dur}.',
        'Guidelines ___ clear formatting for {obj} at {place}.',
        'Coaches ___ stretching routines prior to {game}.',
        'No single model can ___ how every learner adapts.',
        'Physicians only ___ antibiotics when necessary.',
      ],
      bFrames: [
        'International treaties ___ the use of toxic weapons.',
        'School regulations ___ cheating or plagiarism at {place}.',
        'New bylaws ___ loud construction after sunset.',
        'The league voted to ___ unfair gear from {game}.',
        'Censors attempted to ___ the controversial pamphlet.',
      ],
    },
    { a: 'fortuitous', b: 'fortunate', ds: ['fateful', 'forceful'], aZh: '純屬偶然碰巧嘅（強調意外）', bZh: '幸運、有福氣嘅', tip: 'Fortuitous = 偶遇碰巧（by chance）；Fortunate = 好運（lucky）！',
      aFrames: [
        'A ___ encounter at {place} introduced {subj} to {person}.',
        'The timing of the power cut during {game} was ___.',
        'Many discoveries begin with a ___ observation.',
        'Their meeting after {dur} felt purely ___.',
        'A ___ typo revealed an unexpected flaw in {obj}.',
      ],
      bFrames: [
        '{subj} felt ___ to receive mentorship from {person}.',
        'We are ___ to have a safe library at {place}.',
        'Survivors were ___ that help arrived within {dur}.',
        'Players felt ___ to avoid injury in {game}.',
        'I am ___ to pursue higher education abroad.',
      ],
    },
    { a: 'reticent', b: 'reluctant', ds: ['resilient', 'resident'], aZh: '寡言、唔願透露想法', bZh: '唔情願、猶豫抗拒去做', tip: 'Reticent = 唔多講嘢；Reluctant = 唔太想去/做某事！',
      aFrames: [
        '{person} remained ___ about the details of {obj}.',
        'Witnesses were ___ when questioned at {place}.',
        'He grew ___ about his past achievements after {dur}.',
        'The novelist is notoriously ___ during interviews.',
        'She stayed ___ rather than reveal confidential plans.',
      ],
      bFrames: [
        '{subj} felt ___ to leave {place} after {dur}.',
        'Officials were ___ to endorse {obj} without proof.',
        'Many beginners are ___ to speak publicly at first.',
        'The committee seemed ___ to alter the rules of {game}.',
        'Patients may be ___ to adopt unfamiliar treatments.',
      ],
    },
  ],
  5: [
    { a: 'adverse', b: 'averse', ds: ['diverse', 'perverse'], aZh: '不利、有害嘅（形容影響/環境）', bZh: '厭惡、抗拒嘅（常配 to，指人）', tip: 'Adverse = 不利環境/後果；Averse to = 個人抗拒唔想！',
      aFrames: [
        '___ weather forced cancellation of fieldwork at {place}.',
        'Long-term exposure produced ___ effects on {person}.',
        'Analysts cited ___ market trends over the past {dur}.',
        'Unchecked bias leads to ___ scholarly outcomes.',
        'Budget cuts had an ___ impact on {obj}.',
      ],
      bFrames: [
        'Conservative investors remain ___ to sudden risk.',
        'The dean is not ___ to revising policies at {place}.',
        '{person} is deeply ___ to unverified claims about {obj}.',
        'Most researchers are ___ to rushing peer review.',
        'Few scholars are ___ to constructive critique.',
      ],
    },
    { a: 'ameliorate', b: 'exacerbate', ds: ['alleviate', 'evaluate'], aZh: '改善、緩和（壞情況）', bZh: '加劇、令情況惡化', tip: 'Ameliorate = 變好（a-melior- = better）；Exacerbate = 雪上加霜變差！',
      aFrames: [
        'Targeted subsidies aim to ___ inequality near {place}.',
        'Early dialogue can ___ friction between {subj} and {person}.',
        'Green corridors help ___ air pollution over {dur}.',
        'Transparent grading tends to ___ anxiety surrounding {obj}.',
        'Community clinics strive to ___ healthcare shortages.',
      ],
      bFrames: [
        'Spreading rumours will only ___ tension at {place}.',
        'Delayed maintenance may ___ structural damage to {obj}.',
        'Sudden rate hikes can ___ debt pressure over {dur}.',
        'Dismissive rhetoric tends to ___ political polarisation.',
        'Excessive screen use can ___ sleep deprivation.',
      ],
    },
    { a: 'flout', b: 'flaunt', ds: ['float', 'fault'], aZh: '公然漠視／違抗規則', bZh: '炫耀、賣弄（財富／才華）', tip: 'Flout = 違反規則 (rule)；Flaunt = 炫耀 (show off)！',
      aFrames: [
        'Firms that ___ safety norms at {place} face heavy fines.',
        'Drivers who ___ signals endanger everyone nearby.',
        'You must not ___ ethical standards when citing {obj}.',
        'Refusing to comply will openly ___ the spirit of {game}.',
        'Ignoring quarantine rules would ___ public trust.',
      ],
      bFrames: [
        'Critics accused the celebrity of opting to ___ wealth.',
        '{person} declined to ___ the trophy won at {place}.',
        'Academic humility avoids seeking to ___ credentials.',
        'Some influencers aggressively ___ luxury goods online.',
        'He seemed eager to ___ his victory after {game}.',
      ],
    },
    { a: 'obfuscate', b: 'elucidate', ds: ['fabricate', 'advocate'], aZh: '刻意混淆、令人難明', bZh: '闡明、解釋清楚', tip: 'Obfuscate = 搞到一頭霧水；Elucidate = 照亮講解清晰 (lucid=clear)！',
      aFrames: [
        'Dense jargon serves only to ___ the core thesis of {obj}.',
        'Selective graphs may ___ real trends over {dur}.',
        'Evading questions tends to ___ accountability at {place}.',
        'Overly convoluted sentences ___ an otherwise clear point.',
        'Vague disclaimers often ___ consumer rights.',
      ],
      bFrames: [
        'Visual diagrams help ___ complex theories at {place}.',
        'The seminar sought to ___ the nuances of {obj}.',
        'Case studies ___ how policies operate in practice.',
        '{person} spent {dur} striving to ___ the paradox.',
        'Clear examples ___ abstract philosophical concepts.',
      ],
    },
    { a: 'equivocal', b: 'unequivocal', ds: ['equivalent', 'ambivalent'], aZh: '模稜兩可、含糊閃縮', bZh: '明確無疑、毫不含糊', tip: 'Equivocal = 含糊；UNequivocal = 斬釘截鐵非常清楚！',
      aFrames: [
        'The spokesperson issued an ___ denial about {place}.',
        'An ___ stance on {obj} weakens academic arguments.',
        'Witnesses gave ___ testimony after {dur} of questioning.',
        'Critics faulted the paper for its ___ conclusions.',
        'His ___ reply left {person} uncertain of the plan.',
      ],
      bFrames: [
        'The empirical results provide ___ support for the claim.',
        'The board issued an ___ condemnation of fraud at {place}.',
        'She expressed ___ commitment to reforming {obj}.',
        'Over {dur}, evidence remained ___ and consistent.',
        'Peer reviewers praised the essay’s ___ clarity.',
      ],
    },
    { a: 'corroborate', b: 'collaborate', ds: ['cooperate', 'incorporate'], aZh: '印證、證實（證據或講法）', bZh: '合作、協作（同他人一齊做）', tip: 'Corroborate = 佐證 (proof)；Collaborate = 拍檔合作 (co-labour)！',
      aFrames: [
        'Independent datasets ___ the findings reported at {place}.',
        'CCTV footage served to ___ {person}’s account.',
        'Additional trials are needed to ___ the claim in {obj}.',
        'Archives spanning {dur} ___ this historical hypothesis.',
        'Witness records failed to ___ the disputed timeline.',
      ],
      bFrames: [
        'Universities frequently ___ across borders on research.',
        '{subj} hopes to ___ with {person} on {obj}.',
        'Engineers worked to ___ remotely for {dur}.',
        'Students should ___ constructively during {game}.',
        'Disciplines increasingly ___ to tackle climate risk.',
      ],
    },
    { a: 'ephemeral', b: 'perennial', ds: ['eternal', 'external'], aZh: '短暫、轉瞬即逝', bZh: '長年持續、反覆出現', tip: 'Ephemeral = 曇花一現；Perennial = 年年常在！',
      aFrames: [
        'Viral trends on social media are notoriously ___.',
        'Fame won in a single contest can prove ___.',
        'Spring blossoms around {place} are lovely yet ___.',
        'Critics dismissed the hype surrounding {obj} as ___.',
        'Moments of euphoria after {game} often feel ___.',
      ],
      bFrames: [
        'Affordable housing remains a ___ challenge at {place}.',
        'Balancing growth and ecology is a ___ debate.',
        'Syntax errors are a ___ issue in drafts of {obj}.',
        'Funding shortages have been a ___ concern for {dur}.',
        'Truth and justice are ___ themes in literature.',
      ],
    },
    { a: 'egregious', b: 'gregarious', ds: ['glorious', 'generous'], aZh: '極端惡劣、離譜刺眼', bZh: '合群健談、鍾意社交', tip: 'Egregious = 嚴重離譜錯誤；Gregarious = 好動社交達人！',
      aFrames: [
        'The audit exposed an ___ oversight regarding {obj}.',
        'Plagiarism constitutes an ___ breach of integrity at {place}.',
        'Editors corrected an ___ factual error before printing.',
        'Referees penalised the ___ foul committed during {game}.',
        'Such ___ delays over {dur} eroded public trust.',
      ],
      bFrames: [
        '{person} is remarkably ___ and makes friends everywhere.',
        'A ___ host ensured everyone felt welcome at {place}.',
        'Her ___ nature energized the team during {game}.',
        '___ colleagues tend to thrive in collaborative labs.',
        'Despite studying for {dur}, he stayed cheerful and ___.',
      ],
    },
    { a: 'onerous', b: 'honourable', ds: ['notorious', 'numerous'], aZh: '繁重艱巨、令人吃力', bZh: '光榮高尚、值得尊敬', tip: 'Onerous = 沉重負擔 (burden)；Honourable = 值得敬重！',
      aFrames: [
        'Complex compliance rules impose ___ burdens on {place}.',
        'Reviewing thousands of pages of {obj} proved ___.',
        'Students found the ___ workload demanding over {dur}.',
        'The contract carried ___ obligations for {person}.',
        'Excessive bureaucracy makes research unnecessarily ___.',
      ],
      bFrames: [
        'Admitting an error promptly is the ___ course.',
        '{person} earned an ___ mention at {place}.',
        'Public service remains an ___ career choice.',
        'Accepting defeat gracefully after {game} is ___.',
        'Scholars uphold ___ standards of attribution.',
      ],
    },
    { a: 'preclude', b: 'include', ds: ['exclude', 'conclude'], aZh: '排除、阻止發生', bZh: '包括、涵蓋', tip: 'Preclude = 預先擋住令唔可能發生；Include = 包含在內！',
      aFrames: [
        'Prior commitments ___ {person} from visiting {place}.',
        'Strict eligibility rules ___ late entries for {game}.',
        'Data gaps ___ drawing firm conclusions from {obj}.',
        'High inflation does not necessarily ___ steady growth.',
        'Safety protocols ___ working alone inside labs for {dur}.',
      ],
      bFrames: [
        'A rigorous paper must ___ opposing viewpoints on {obj}.',
        'The syllabus will ___ fieldwork near {place}.',
        'Remember to ___ accurate citations after drafting for {dur}.',
        'Modern curricula increasingly ___ digital literacy.',
        'Please ___ all participants in the final email summary.',
      ],
    },
  ],
};

const SLOTS = {
  subj: ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan'],
  person: ['my cousin', 'the coach', 'our mentor', 'Dr Lee', 'the librarian', 'our team leader', 'Prof. Chan', 'my classmate', 'the curator', 'the coordinator'],
  place: ['Kowloon Park', 'the Science Museum', 'the university library', 'Lantau Island', 'the auditorium', 'the campus lab', 'Sha Tin', 'Central Pier', 'the seminar hall', 'the botanical garden'],
  obj: ['the notebook', 'the dictionary', 'the draft report', 'the reference file', 'the wooden box', 'the consent form', 'the lab kit', 'the assignment', 'the spare charger', 'the printed handout'],
  game: ['badminton', 'chess', 'the debate contest', 'basketball', 'the quiz bowl', 'table tennis', 'the hackathon', 'the relay race'],
  dur: ['twenty minutes', 'two hours', 'three days', 'half an hour', 'an entire week', 'forty minutes', 'several months'],
  poss: ['hers', 'his'],
  pron: ['she', 'he'],
};

function fillFrame(frame, idx, rng) {
  const sIdx = idx % SLOTS.subj.length;
  const isFemale = sIdx % 2 === 0;
  return frame
    .replaceAll('{subj}', SLOTS.subj[sIdx])
    .replaceAll('{person}', SLOTS.person[Math.floor(rng() * SLOTS.person.length)])
    .replaceAll('{place}', SLOTS.place[Math.floor(rng() * SLOTS.place.length)])
    .replaceAll('{obj}', SLOTS.obj[Math.floor(rng() * SLOTS.obj.length)])
    .replaceAll('{game}', SLOTS.game[Math.floor(rng() * SLOTS.game.length)])
    .replaceAll('{dur}', SLOTS.dur[Math.floor(rng() * SLOTS.dur.length)])
    .replaceAll('{pron}', isFemale ? 'she' : 'he')
    .replaceAll('{poss}', isFemale ? 'hers' : 'his');
}

export function generateConfusingBank(seedItems = []) {
  const rng = mulberry32(20261227);
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seenPrompts = new Set(out.map((q) => q.prompt.toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const groups = PAIR_GROUPS[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 25000) {
      attempt++;
      const g = groups[attempt % groups.length];
      const useA = Math.floor(attempt / groups.length) % 2 === 0;
      const answer = useA ? g.a : g.b;
      const other = useA ? g.b : g.a;
      const frames = useA ? g.aFrames : g.bFrames;
      const frame = frames[Math.floor(attempt / (groups.length * 2)) % frames.length];
      const promptBase = fillFrame(frame, attempt, rng);
      const isFill = made % 5 === 4;
      const prompt = isFill ? `${promptBase} (${g.a} / ${g.b})` : promptBase;
      const key = prompt.toLowerCase();
      if (seenPrompts.has(key)) continue;
      seenPrompts.add(key);

      const exSentence = promptBase.replace('___', answer);
      const item = {
        id: `cw-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'confusing',
        level,
        type: isFill ? 'fill' : 'mc',
        prompt,
        ...(isFill
          ? { accept: [answer.toLowerCase()] }
          : { options: makeOptions(answer, [other, ...g.ds], rng) }),
        answer,
        hint: `比較「${g.a}」（${g.aZh}）同「${g.b}」（${g.bZh}），睇下句中詞性同語意！`,
        zh: `呢句需要表達「${useA ? g.aZh : g.bZh}」，所以應該用 ${answer}，唔係 ${other}（${useA ? g.bZh : g.aZh}）。`,
        example: exSentence,
        contrast: {
          bad: `✗ ${promptBase.replace('___', other)}`,
          good: `✓ ${exSentence}`,
        },
        tip: g.tip,
      };
      out.push(item);
      made++;
    }
    if (made < needed) {
      throw new Error(`confusing level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
