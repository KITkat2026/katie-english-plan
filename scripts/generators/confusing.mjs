// Refined generator for 1,000 progressive Confusing Words items (natural real-world collocations)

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

function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function makeOptions(answer, distractors, rng) {
  const unique = [answer];
  for (const d of distractors) {
    if (d && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique;
}

const SLOTS = {
  subj: ['Katie', 'Daniel', 'Chloe', 'Lucas', 'Emily', 'Marcus', 'Sophia', 'Ethan', 'Hannah', 'Ryan', 'Olivia', 'Nathan'],
  person: ['my cousin', 'the coach', 'our mentor', 'Dr Lee', 'the librarian', 'our team leader', 'Prof. Chan', 'my classmate', 'the curator', 'the coordinator'],
  area: ['Hong Kong', 'Sha Tin', 'Lantau Island', 'Kowloon', 'Wan Chai', 'Tai Po', 'Sai Kung', 'Central'],
  venue: ['the library', 'the auditorium', 'the campus lab', 'the seminar hall', 'the museum', 'the studio', 'the classroom', 'the community centre'],
  outdoor: ['Kowloon Park', 'Lantau Island', 'the botanical garden', 'Sai Kung', 'Victoria Peak', 'the promenade'],
  obj: ['the dictionary', 'the notebook', 'the ruler', 'the umbrella', 'the spare charger', 'the textbook', 'the reference file', 'the folder'],
  doc: ['the draft report', 'the assignment', 'the research paper', 'the policy brief', 'the printed handout', 'the consent form', 'the lab report'],
  event: ['the debate contest', 'the relay race', 'the school concert', 'the quiz bowl', 'the badminton match', 'the robotics fair', 'the seminar'],
  hobby: ['badminton', 'chess', 'basketball', 'table tennis', 'swimming', 'cycling'],
  shortDur: ['twenty minutes', 'half an hour', 'forty minutes', 'an hour', 'two hours'],
  midDur: ['two days', 'three days', 'a week', 'two weeks', 'a month'],
  longDur: ['six months', 'several months', 'two years', 'three years', 'several years', 'a decade'],
};

const PAIR_GROUPS = {
  1: [
    { a: 'borrow', b: 'lend', ds: ['keep', 'bring'], aZh: '借入（自己用）', bZh: '借出（借畀人）', tip: '借入用 borrow，借出用 lend（lend + 人 + 物）！',
      aFrames: [
        'Can I ___ {obj} from {person}?',
        'May {subj} ___ {obj} for {shortDur}?',
        '{subj} asked to ___ {obj} after forgetting {poss} at home.',
        'Students may ___ {obj} from {venue} for {midDur}.',
        'I need to ___ {obj} from {person} before class begins.',
      ],
      bFrames: [
        'Could you ___ me {obj} for {shortDur}?',
        'Thank you for agreeing to ___ {person} {obj}.',
        '{subj} kindly offered to ___ me {obj} yesterday.',
        'Please ___ {person} {obj} once you have finished with it.',
        'Our teacher agreed to ___ us {obj} during the lesson.',
      ],
    },
    { a: 'fun', b: 'funny', ds: ['enjoy', 'happy'], aZh: '好玩、愉快（不可數名詞）', bZh: '好笑、滑稽（令人發笑）', tip: 'Fun = 好玩（have fun）；Funny = 好笑（ha-ha）！',
      aFrames: [
        'We had great ___ at {outdoor} yesterday.',
        'Playing {hobby} with {person} is always great ___.',
        '{subj} had a lot of ___ during the outing to {outdoor}.',
        'Joining the day camp at {outdoor} sounds like real ___.',
        'Everyone expects to have ___ at {event}.',
      ],
      bFrames: [
        'The story about {person} was so ___ that everyone laughed.',
        '{subj} told a very ___ joke in class today.',
        'That cartoon we watched at {venue} was really ___.',
        'My classmate drew a ___ comic during art class.',
        'The host pulled a ___ face and the audience roared.',
      ],
    },
    { a: 'excited', b: 'exciting', ds: ['excite', 'excites'], aZh: '感到興奮（形容人嘅感受）', bZh: '令人興奮（形容事物）', tip: '人用 -ed（excited），物用 -ing（exciting）！',
      aFrames: [
        '{subj} felt very ___ about visiting {outdoor}.',
        'The students are ___ to join {event} tomorrow.',
        '{person} looked ___ when opening the gift from {subj}.',
        'We were all ___ before our trip to {outdoor}.',
        'Are you ___ about taking part in {event}?',
      ],
      bFrames: [
        'The final round of {event} was extremely ___.',
        'We had an ___ afternoon exploring {outdoor}.',
        'What an ___ announcement from {person} today!',
        'Reading that adventure novel was really ___ for {subj}.',
        'Watching the live match of {hobby} was super ___.',
      ],
    },
    { a: 'bored', b: 'boring', ds: ['bore', 'bores'], aZh: '覺得悶（人嘅感受）', bZh: '令人覺得悶（事物）', tip: '我好悶用 bored；呢套戲好悶用 boring！',
      aFrames: [
        '{subj} felt ___ waiting at {venue} for {shortDur}.',
        'Children easily get ___ when stuck indoors for {shortDur}.',
        '{person} looked ___ during the long bus ride to {area}.',
        'I became ___ after sitting quietly for {shortDur}.',
        'Were you ___ waiting in the queue for {shortDur}?',
      ],
      bFrames: [
        'The lecture at {venue} was so ___ that I nearly nodded off.',
        '{subj} found the long documentary rather ___.',
        'Copying the same line for {shortDur} can feel quite ___.',
        'Nobody enjoys a ___ speech during morning assembly.',
        'That safety video shown at {venue} was a bit ___.',
      ],
    },
    { a: 'say', b: 'tell', ds: ['talk', 'speak'], aZh: '講出內容（say + 說話）', bZh: '告訴某人（tell + 人 + 事）', tip: 'Tell 後面即跟人；Say 後面跟說話內容！',
      aFrames: [
        'What did {person} ___ about {event}?',
        'Please ___ "thank you" when receiving {obj}.',
        '{subj} forgot to ___ goodbye before leaving {venue}.',
        'I heard {person} ___ that {event} starts at noon.',
        'Always remember to ___ sorry after making a mistake.',
      ],
      bFrames: [
        'Please ___ me the truth about what happened to {obj}.',
        '{subj} will ___ {person} the good news after {event}.',
        'Did {person} ___ you the schedule for {event}?',
        'Grandma loves to ___ us bedtime stories every night.',
        'Can you ___ the class where you found {obj}?',
      ],
    },
    { a: 'listen', b: 'hear', ds: ['sound', 'watch'], aZh: '專心去聽（常配 to）', bZh: '自然聽到（冇 to）', tip: 'Listen TO = 專心聽；Hear = 耳朵聽到（冇 to）！',
      aFrames: [
        'Please ___ carefully to {person} at {venue}.',
        '{subj} likes to ___ to soft music for {shortDur}.',
        'Students must ___ to the safety rules before {event}.',
        'Always ___ to your partner during group discussions.',
        'We sat quietly to ___ to the instructions from {person}.',
      ],
      bFrames: [
        'Can you ___ someone knocking outside {venue}?',
        '{subj} could clearly ___ the cheering from {event}.',
        'I did not ___ my alarm ring this morning.',
        'Did {person} ___ that strange noise near the gate?',
        'We can ___ birds singing every morning at {outdoor}.',
      ],
    },
    { a: 'bring', b: 'take', ds: ['fetch', 'carry'], aZh: '帶過嚟（去目的地／呢邊）', bZh: '帶走（離開去另一邊）', tip: '帶嚟呢度用 bring；帶走去嗰邊用 take！',
      aFrames: [
        'Remember to ___ {obj} to school tomorrow.',
        'Please ___ {obj} here when you come to {venue}.',
        '{subj} promised to ___ extra snacks for {person}.',
        'Did you ___ {obj} with you to {venue} today?',
        'Could you ___ {obj} back to the classroom?',
      ],
      bFrames: [
        'Don’t forget to ___ {obj} home when leaving {venue}.',
        '{subj} will ___ {person} to the clinic later.',
        'Please ___ these completed forms away from {venue}.',
        'Remember to ___ an umbrella with you on your way out.',
        'He needs to ___ the parcel to the post office.',
      ],
    },
    { a: 'few', b: 'little', ds: ['many', 'much'], aZh: '少許（配可數複數名詞）', bZh: '少許（配不可數名詞）', tip: '數得到用 a few；數唔到用 a little！',
      aFrames: [
        'Only a ___ students stayed at {venue} for {shortDur}.',
        '{subj} bought a ___ notebooks before heading to {venue}.',
        'There are only a ___ seats left inside {venue}.',
        'A ___ friends joined us for {hobby} yesterday.',
        'We still have a ___ minutes before {event} starts.',
      ],
      bFrames: [
        'We only have a ___ drinking water left at {outdoor}.',
        '{subj} added a ___ honey to the warm tea.',
        'There is only a ___ time left before {event}.',
        'Please put a ___ sugar into {person}’s cup.',
        'There is still a ___ room left inside {obj}.',
      ],
    },
    { a: 'win', b: 'beat', ds: ['lose', 'earn'], aZh: '贏得（比賽／獎項）', bZh: '打敗（對手／人）', tip: '贏比賽/獎用 win；打敗對手用 beat！',
      aFrames: [
        '{subj} hopes to ___ first prize at {event}.',
        'Our team worked hard to ___ the trophy in {event}.',
        'Did {person} ___ a gold medal yesterday?',
        'They practised {hobby} for {longDur} to ___ the title.',
        'With teamwork, we can ___ this competition.',
      ],
      bFrames: [
        'Our school managed to ___ the defending champions in {event}.',
        '{subj} tried hard to ___ {person} at {hobby}.',
        'We trained for {midDur} and finally ___ our rivals.',
        'Can our class ___ Class 6A in the relay race?',
        '{person} is determined to ___ last year’s winner at {hobby}.',
      ],
    },
    { a: 'spend', b: 'cost', ds: ['take', 'pay'], aZh: '人做主語花費時間/金錢', bZh: '物件做主語價值幾多錢', tip: '人用 spend (+V-ing)；件貨用 cost！',
      aFrames: [
        '{subj} likes to ___ {shortDur} practising {hobby}.',
        'How much time did {person} ___ revising at {venue}?',
        'I will ___ my pocket money buying a new dictionary.',
        'Students should ___ {shortDur} reading every day.',
        'We decided to ___ the weekend hiking at {outdoor}.',
      ],
      bFrames: [
        'How much did {obj} ___ at the shop in {area}?',
        'A ticket for {event} will ___ sixty dollars.',
        'This handmade gift for {person} did not ___ much.',
        'Replacing {obj} might ___ more than repairing it.',
        'Lunch at the café in {area} will ___ eighty dollars.',
      ],
    },
  ],
  2: [
    { a: 'affect', b: 'effect', ds: ['effective', 'effort'], aZh: '影響（動詞 verb）', bZh: '影響／效果（名詞 noun）', tip: 'Affect = 動詞 (Action)；Effect = 名詞 (End result)！',
      aFrames: [
        'Lack of sleep can seriously ___ {person}’s focus at {venue}.',
        'Heavy rain may ___ the schedule of {event} today.',
        'Eating junk food will ___ how well {subj} performs at {hobby}.',
        'Constant noise at {venue} tends to ___ students’ reading.',
        'Prolonged stress can negatively ___ one’s health.',
      ],
      bFrames: [
        'The new reading scheme had a positive ___ on {venue}.',
        'Regular {hobby} has a clear ___ on {person}’s mood.',
        'Revising consistently for {midDur} produced a clear ___.',
        'The medicine took ___ shortly after leaving the clinic.',
        'We discussed the long-term ___ of the policy in {area}.',
      ],
    },
    { a: 'rise', b: 'raise', ds: ['arise', 'lift'], aZh: '自己升起（不及物，冇受詞）', bZh: '舉起／提高（及物，有受詞）', tip: 'Rise 自己升；Raise 後面跟物件（舉手/加價）！',
      aFrames: [
        'Rent in {area} continues to ___ year after year.',
        'The sun begins to ___ early while we hike at {outdoor}.',
        'Summer temperatures tend to ___ sharply in {area}.',
        'Sea levels could ___ slowly over {longDur}.',
        'Smoke began to ___ from behind the hillside.',
      ],
      bFrames: [
        'Please ___ your hand if you have a question about {doc}.',
        '{subj} helped ___ funds for charity at {event}.',
        'The school plans to ___ awareness about recycling in {area}.',
        'Could {person} ___ the microphone stand a little higher?',
        'Good parents aim to ___ children to be honest and kind.',
      ],
    },
    { a: 'advice', b: 'advise', ds: ['advices', 'suggest'], aZh: '建議（不可數名詞，c 結尾）', bZh: '勸告／建議（動詞，s 結尾）', tip: 'Advice 係名詞（冇 s）；Advise 係動詞（s 發 /z/ 音）！',
      aFrames: [
        '{person} gave {subj} a helpful piece of ___ on {doc}.',
        'Follow your coach’s ___ before entering {event}.',
        'Thank you for offering practical ___ about {event}.',
        'Sound ___ saved {subj} hours of revision at {venue}.',
        'Many teenagers seek ___ when choosing senior subjects.',
      ],
      bFrames: [
        'Doctors strongly ___ patients to rest for {midDur}.',
        'I would ___ {subj} to double-check {doc}.',
        'Teachers ___ candidates to arrive early at {venue}.',
        'Would you ___ us to postpone {event} until Friday?',
        '{person} will ___ the committee on safety rules.',
      ],
    },
    { a: 'accept', b: 'except', ds: ['expect', 'aspect'], aZh: '接受（動詞）', bZh: '除了……之外（介詞）', tip: 'Accept = 接受（A=agree）；Except = 除外（EX=exclude）！',
      aFrames: [
        '{subj} gladly decided to ___ the invitation to {event}.',
        'Did {person} ___ your apology for misplacing {obj}?',
        'The team refused to ___ defeat after {event}.',
        'Most shops in {area} ___ contactless payment now.',
        'It takes maturity to ___ constructive feedback.',
      ],
      bFrames: [
        'Everyone attended {event} ___ {person}, who was unwell.',
        'All parts of {doc} are clear ___ the final paragraph.',
        '{subj} finished every question ___ the last one.',
        'The reading room at {venue} opens daily ___ Sundays.',
        'He packed everything in his bag ___ {obj}.',
      ],
    },
    { a: 'beside', b: 'besides', ds: ['behind', 'beyond'], aZh: '喺……隔離（位置）', bZh: '除……之外還有（加埋）', tip: 'Beside = next to；Besides = in addition to（多咗個 s 即係加多樣）！',
      aFrames: [
        '{subj} sat quietly ___ {person} inside {venue}.',
        'Please leave {obj} ___ the window near the desk.',
        'A cosy bakery opened right ___ {venue}.',
        'She placed her umbrella ___ the wooden bench.',
        'Wait for {person} standing ___ the entrance of {venue}.',
      ],
      bFrames: [
        '___ {hobby}, {subj} also enjoys sketching at {outdoor}.',
        'What other languages do you speak ___ English?',
        '___ misplacing {obj}, he missed the ferry by ten minutes.',
        'Nobody else volunteered to help at {event} ___ {person}.',
        'We need fruit and water ___ sandwiches for the hike.',
      ],
    },
    { a: 'quiet', b: 'quite', ds: ['quit', 'calm'], aZh: '安靜（形容詞）', bZh: '相當／頗為（副詞）', tip: 'QuiET 似 silent（e 喺尾）；QuITE 似 very（t 喺入面）！',
      aFrames: [
        'Please keep ___ inside the reading corner of {venue}.',
        '{subj} looked for a ___ corner to study for {shortDur}.',
        'The streets in {area} grow ___ after midnight.',
        'Stay ___ while {person} gives instructions for {event}.',
        'It was surprisingly ___ inside {venue} during lunch.',
      ],
      bFrames: [
        'The assessment at {venue} was ___ challenging for {subj}.',
        '{subj} felt ___ satisfied after revising {doc}.',
        'Playing {hobby} outdoors in {area} is ___ refreshing.',
        'Your summary of {doc} is ___ accurate.',
        'We reached {venue} ___ early this morning.',
      ],
    },
    { a: 'sensible', b: 'sensitive', ds: ['sensed', 'sensation'], aZh: '明智、合理嘅', bZh: '敏感、易受影響嘅', tip: 'Sensible = 有常識好明智；Sensitive = 敏感易過敏/唔開心！',
      aFrames: [
        'It is ___ to bring {obj} when travelling to {outdoor}.',
        '{subj} made a ___ decision after weighing the options.',
        'Wearing running shoes for {event} is very ___.',
        '{person} proposed a ___ budget for the club.',
        'Saving part of your pocket money is a ___ habit.',
      ],
      bFrames: [
        'Her skin is very ___ to bright sunlight at {outdoor}.',
        '{person} is ___ to loud noises inside {venue}.',
        'Teachers handle ___ personal topics with tact.',
        'This camera sensor stays ___ even in dim lighting.',
        'Be gentle because {subj} is feeling ___ today.',
      ],
    },
    { a: 'economic', b: 'economical', ds: ['economy', 'economics'], aZh: '經濟上嘅（政策／發展）', bZh: '慳錢、經濟實惠嘅', tip: 'Economic = 國家經濟；Economical = 抵用慳錢！',
      aFrames: [
        'The forum in {area} focused on regional ___ growth.',
        'Tourism brings vital ___ benefits to {area}.',
        '{subj} read an article about recent ___ trends.',
        'The report examined the ___ impact of hybrid work.',
        '{person} is preparing a lecture on ___ policy.',
      ],
      bFrames: [
        'Taking the MTR to {area} is more ___ than a taxi.',
        'LED bulbs are an ___ way to lower electricity bills.',
        'Packing lunch for {venue} is more ___ than eating out.',
        'Buying stationery in bulk is usually more ___.',
        'Compact electric cars are known to be very ___.',
      ],
    },
    { a: 'historic', b: 'historical', ds: ['history', 'historian'], aZh: '具歷史性重大意義嘅', bZh: '同歷史有關嘅（書／背景）', tip: 'Historic = 創造歷史嘅大日子；Historical = 同歷史題材相關！',
      aFrames: [
        'Tourists photographed the ___ monument in {area}.',
        'Winning {event} was a ___ moment for the school.',
        'Delegates signed a ___ agreement at {venue}.',
        'We visited a ___ clock tower built a century ago.',
        'It marked a ___ breakthrough for researchers in {area}.',
      ],
      bFrames: [
        '{subj} loves reading ___ novels set in {area}.',
        'The archive keeps rare ___ records on old Hong Kong.',
        'Our teacher checked {doc} for ___ accuracy.',
        'We watched a fascinating ___ drama last night.',
        '{person} specialises in ___ research on East Asia.',
      ],
    },
    { a: 'principal', b: 'principle', ds: ['prince', 'primary'], aZh: '校長／主要嘅', bZh: '原則／信念／原理', tip: 'PrinciPAL = 校長係你嘅好朋友 (pal)；PrinciPLE = 原則 (rule)！',
      aFrames: [
        'The ___ welcomed every visitor arriving at {venue}.',
        '{subj} spoke briefly with the ___ after {event}.',
        'Affordability is the ___ reason families choose {area}.',
        'The ___ launched a new reading campaign today.',
        'Our ___ commended {person} during assembly.',
      ],
      bFrames: [
        'Honesty is a fundamental ___ in our school.',
        'She explained the scientific ___ behind the experiment.',
        '{person} refuses to compromise a core moral ___.',
        'Fair play is the guiding ___ of {event}.',
        'In ___, everyone agreed with the proposal in {doc}.',
      ],
    },
  ],
  3: [
    { a: 'assure', b: 'ensure', ds: ['insure', 'secure'], aZh: '向某人保證（消除疑慮，+ 人）', bZh: '確保（某件事發生）', tip: 'Assure + 人（令你放心）；Ensure + 事（確保做到）；Insure = 買保險！',
      aFrames: [
        'I can ___ you that {obj} is safely kept at {venue}.',
        '{person} tried to ___ {subj} before the finals of {event}.',
        'The guide will ___ all passengers of a smooth ferry trip.',
        'Teachers ___ parents that every student is supported.',
        'Let me ___ the committee that every source is checked.',
      ],
      bFrames: [
        'Locking the cabinet helps ___ safety inside {venue}.',
        'Please proofread {doc} carefully to ___ accuracy.',
        'Clear rules ___ fair play throughout {event}.',
        '{subj} rehearsed for {shortDur} to ___ a confident talk.',
        'Upgrades were funded to ___ clean drinking water in {area}.',
      ],
    },
    { a: 'imply', b: 'infer', ds: ['apply', 'refer'], aZh: '暗示（講嘅一方）', bZh: '推論（聽／讀嘅一方）', tip: '講話者 imply（暗示）；讀者/聽者 infer（推斷出嚟）！',
      aFrames: [
        'Did {person} ___ that {event} might be postponed?',
        'The memo seems to ___ a schedule change at {venue}.',
        'Her silence seemed to ___ hesitation regarding {doc}.',
        'I did not mean to ___ that {subj} was careless.',
        'Does this editorial ___ a shift in education policy?',
      ],
      bFrames: [
        'Readers can ___ the author’s stance from her tone.',
        'From the clues in {doc}, we can ___ the main cause.',
        '{subj} managed to ___ the meaning of the idiom in context.',
        'What can {person} ___ from data collected over {longDur}?',
        'Listeners quickly ___ nervousness from his hurried pace.',
      ],
    },
    { a: 'disinterested', b: 'uninterested', ds: ['bored', 'careless'], aZh: '公正無私、冇利益衝突', bZh: '唔感興趣、覺得悶', tip: 'Uninterested = 冇興趣；Disinterested = 客觀公平（評判）！',
      aFrames: [
        'A ___ judge must oversee the final of {event}.',
        'We sought guidance from a ___ expert outside {area}.',
        'A ___ referee keeps {hobby} fair for everyone.',
        'The board appointed ___ reviewers to evaluate {doc}.',
        'Only a ___ third party can mediate this dispute neutrally.',
      ],
      bFrames: [
        '{subj} looked completely ___ in the talk at {venue}.',
        'Several guests grew ___ after waiting for {shortDur}.',
        '{person} seemed ___ in revising {doc} any further.',
        'Students look ___ when lessons lack interaction.',
        'He appeared ___ throughout the briefing on {event}.',
      ],
    },
    { a: 'continual', b: 'continuous', ds: ['constant', 'frequent'], aZh: '斷斷續續但重複不斷', bZh: '連續無間斷', tip: 'Continuous = 唔停（一條直線）；Continual = 停吓又嚟（好頻密）！',
      aFrames: [
        '___ interruptions inside {venue} distracted {subj}.',
        '{subj} grew weary of ___ complaints during {midDur}.',
        '___ delays forced organisers to revise {event}.',
        'The mentor cautioned against ___ lateness over {midDur}.',
        '___ phone notifications disrupted my evening study.',
      ],
      bFrames: [
        '___ rainfall flooded low-lying roads in {area} for {shortDur}.',
        'The air purifier produces a ___ hum all night.',
        'Athletes need ___ training over {longDur} for endurance.',
        'A ___ queue of visitors stretched outside {venue}.',
        'She kept ___ eye contact throughout her speech.',
      ],
    },
    { a: 'explicit', b: 'implicit', ds: ['exact', 'obscure'], aZh: '明確直接講清楚', bZh: '含蓄暗示、未明講', tip: 'Explicit = 講出口寫到明 (EX=out)；Implicit = 藏喺入面 (IM=in)！',
      aFrames: [
        'The coach gave ___ instructions before {event} began.',
        'There is an ___ rule prohibiting food inside {venue}.',
        '{person} set an ___ deadline for submitting {doc}.',
        'Ethics guidelines require ___ consent from participants.',
        '{subj} valued the ___ comments given on {doc}.',
      ],
      bFrames: [
        'There is an ___ trust between {subj} and {person}.',
        'The novel’s ending carried an ___ critique of greed.',
        'Nodding silently showed ___ approval inside {venue}.',
        'His frown conveyed an ___ warning about the error.',
        'Many social norms remain ___ rather than written down.',
      ],
    },
    { a: 'perspective', b: 'prospective', ds: ['protective', 'productive'], aZh: '觀點／角度（名詞）', bZh: '潛在／未來可能嘅（形容詞）', tip: 'Perspective = 睇法角度；Prospective = 即將/未來（如準學生）！',
      aFrames: [
        'Studying abroad broadens a student’s ___.',
        'From a learner’s ___, {doc} should be more concise.',
        '{subj} gained a fresh ___ after talking with {person}.',
        'The essay compares housing in {area} from two ___.',
        'Attending {event} live changed my ___ completely.',
      ],
      bFrames: [
        '___ students toured {venue} during the open day.',
        'The committee interviewed several ___ coaches for {hobby}.',
        '{person} met a ___ sponsor supporting {event}.',
        '___ tenants inspected the flat in {area} this week.',
        'The faculty hosted a briefing for ___ applicants.',
      ],
    },
    { a: 'precede', b: 'proceed', ds: ['exceed', 'recede'], aZh: '喺……之前發生', bZh: '繼續前進／進行', tip: 'Pre-cede = 前（pre = before）；Pro-ceed = 向前繼續（pro = forward）！',
      aFrames: [
        'A brief warm-up must ___ every session of {hobby}.',
        'Dark clouds often ___ summer storms over {area}.',
        'Careful outlining should ___ the drafting of {doc}.',
        'An opening address will ___ the concert at {venue}.',
        'A tense silence seemed to ___ {person}’s announcement.',
      ],
      bFrames: [
        'After the short break, {person} invited us to ___.',
        'Once approved, {event} at {venue} may ___ as scheduled.',
        'Please ___ to section two of {doc}.',
        'Renovation work continued to ___ smoothly for {midDur}.',
        'We should ___ cautiously before altering the timetable.',
      ],
    },
    { a: 'stationary', b: 'stationery', ds: ['stable', 'static'], aZh: '靜止唔郁（-ary 形容詞）', bZh: '文具（-ery 名詞）', tip: 'StationERy 有 E → Eraser / pEn（文具）；StationAry 有 A → stAnd still（企定）！',
      aFrames: [
        'The minibus remained ___ outside {venue} for ten minutes.',
        'Hold the camera ___ while filming {event}.',
        'A ___ bike lets you exercise comfortably at home.',
        'The queue stood almost ___ near the station in {area}.',
        'Keep the tripod ___ during long-exposure shots.',
      ],
      bFrames: [
        '{subj} bought pastel ___ at a bookshop in {area}.',
        'Pack your ___ neatly inside your backpack.',
        'The campus store stocks affordable ___ for students.',
        'Please restock office ___ before next Monday.',
        'She spent {shortDur} sorting out her desk ___.',
      ],
    },
    { a: 'elicit', b: 'illicit', ds: ['explicit', 'limit'], aZh: '引出／套取（反應或資料，動詞）', bZh: '非法、違禁嘅（形容詞）', tip: 'Elicit = 誘發出回應（e = out）；Illicit = 不合法（il = illegal）！',
      aFrames: [
        'Open questions help ___ thoughtful answers inside {venue}.',
        '{person} hoped to ___ candid feedback regarding {doc}.',
        'Her witty opener managed to ___ laughter at {event}.',
        'Focus groups are designed to ___ nuanced opinions.',
        'Case studies ___ richer reflections from undergraduates.',
      ],
      bFrames: [
        'Customs officers intercepted ___ goods entering {area}.',
        'Bringing ___ notes into exams triggers severe penalties.',
        'The inquiry exposed an ___ network of ticket resellers.',
        '{person} refused to participate in any ___ scheme.',
        'Stricter laws deter ___ waste dumping in {outdoor}.',
      ],
    },
    { a: 'negligible', b: 'negligent', ds: ['negative', 'neglected'], aZh: '微不足道、可忽略嘅', bZh: '疏忽大意、失職嘅', tip: 'Negligible = 影響極細；Negligent = 做嘢唔小心疏忽！',
      aFrames: [
        'The price gap between shops in {area} was ___.',
        'The rounding error in {doc} proved statistically ___.',
        'A delay of two minutes had a ___ effect on {event}.',
        'Changes in humidity remained ___ throughout the trial.',
        'Overall health risk to visitors at {outdoor} was ___.',
      ],
      bFrames: [
        'The contractor was ruled ___ after skipping checks in {area}.',
        'Being ___ with confidential files put {venue} at risk.',
        'Inspectors cited the operator for ___ maintenance.',
        'It is ___ to leave laboratory gates unlocked overnight.',
        'A ___ supervisor overlooked obvious safety hazards.',
      ],
    },
  ],
  4: [
    { a: 'ambiguous', b: 'ambivalent', ds: ['anxious', 'arbitrary'], aZh: '含糊不清、可有多種解釋', bZh: '內心矛盾、好壞參半', tip: 'Ambiguous = 意思模稜兩可；Ambivalent = 心情又愛又恨！',
      aFrames: [
        'The wording of {doc} was too ___ to apply consistently.',
        'An ___ rule often triggers disputes during {event}.',
        'Reviewers flagged the thesis statement as overly ___.',
        '{person} gave an ___ reply that left {subj} uncertain.',
        'Avoid ___ pronouns when drafting formal essays.',
      ],
      bFrames: [
        '{subj} felt ___ about leaving {area} for university.',
        'Many commuters remain ___ about the fare reform.',
        '{person} felt ___ about stepping down from {event}.',
        'Students expressed ___ views toward online exams.',
        'She remains ___ about accepting the overseas posting.',
      ],
    },
    { a: 'mitigate', b: 'militate', ds: ['meditate', 'motivate'], aZh: '緩和、減輕（風險／損害）', bZh: '不利於／阻礙（常配 against）', tip: 'Mitigate = 減輕壞事（mild）；Militate against = 阻礙/不利！',
      aFrames: [
        'Tree-lined avenues help ___ urban heat in {area}.',
        'Clear rubrics ___ grading disputes over {doc}.',
        'Upgraded drains help ___ flooding during heavy storms.',
        'Mock exams can ___ anxiety ahead of {event}.',
        'Targeted grants aim to ___ financial strain on families.',
      ],
      bFrames: [
        'Poor lighting may ___ against pedestrian safety in {area}.',
        'Flawed sampling tends to ___ against trusting {doc}.',
        'Tight deadlines ___ against thorough fieldwork over {midDur}.',
        'Severe fatigue can ___ against peak focus in {event}.',
        'Public scepticism might ___ against rapid policy change.',
      ],
    },
    { a: 'imminent', b: 'eminent', ds: ['prominent', 'permanent'], aZh: '迫在眉睫、即將發生', bZh: '傑出顯赫、享負盛名', tip: 'Imminent = 馬上要發生（危險/風暴）；Eminent = 德高望重嘅專家！',
      aFrames: [
        'Alerts warned residents of the ___ typhoon approaching {area}.',
        'An ___ submission deadline kept {subj} focused on {doc}.',
        'Excitement mounted ahead of the ___ start of {event}.',
        'Engineers warned of an ___ closure along the pier.',
        'Staff prepared calmly for the ___ safety audit at {venue}.',
      ],
      bFrames: [
        'An ___ scholar delivered the keynote lecture at {venue}.',
        '{person} consulted an ___ surgeon regarding knee recovery.',
        'The university invited several ___ historians from abroad.',
        'Her mentor was an ___ voice in public health in {area}.',
        'An ___ architect redesigned the exhibition wing.',
      ],
    },
    { a: 'credible', b: 'credulous', ds: ['incredible', 'credit'], aZh: '可信、有根據嘅', bZh: '輕信、容易受騙嘅', tip: 'Credible = 值得信賴嘅來源；Credulous = 太天真容易信人！',
      aFrames: [
        'Academic essays must cite ___ sources rather than blogs.',
        '{subj} provided a ___ explanation for revising {doc}.',
        'Editors demanded ___ evidence before publishing the story.',
        'A ___ longitudinal study spanning {longDur} backed the claim.',
        'Journalists confirm rumours through ___ witnesses.',
      ],
      bFrames: [
        'Online scams often exploit ___ users in {area}.',
        'Only a ___ reader would trust that exaggerated advert.',
        '{person} was too ___ to question the suspicious message.',
        'Media literacy prevents teenagers from becoming ___.',
        'A ___ audience fell for the dubious sales pitch.',
      ],
    },
    { a: 'discreet', b: 'discrete', ds: ['distinct', 'distant'], aZh: '謹慎低調、顧及私隱', bZh: '獨立分開、互不相連', tip: 'DiscrEET = 守秘密低調；DiscrETE = 被 t 隔開（各自獨立）！',
      aFrames: [
        '{person} made a ___ enquiry at {venue} regarding funding.',
        'Counsellors must stay ___ about student records.',
        'A ___ note helped {subj} avoid interrupting {event}.',
        'Auditors conducted ___ interviews over {midDur}.',
        'Being ___ spares colleagues unnecessary embarrassment.',
      ],
      bFrames: [
        'The curriculum is organised into six ___ modules.',
        'Researchers coded ___ variables before analysing {doc}.',
        'Spoken language comprises ___ phonetic units.',
        'The renovation unfolds in three ___ phases over {longDur}.',
        'Store each chemical reagent in ___ labelled bottles.',
      ],
    },
    { a: 'deprecate', b: 'depreciate', ds: ['appreciate', 'deprive'], aZh: '反對／唔贊成（或淘汰）', bZh: '貶值、價值下跌', tip: 'Depreciate 有 i → price 價錢下跌；Deprecate = 表示反對！',
      aFrames: [
        'Educators strongly ___ relying solely on rote drilling.',
        'Software engineers plan to ___ that legacy function next year.',
        '{person} tended to ___ hasty shortcuts during {event}.',
        'Reviewers chose to ___ unsubstantiated claims in {doc}.',
        'Many parents ___ overly punitive grading systems.',
      ],
      bFrames: [
        'Most consumer electronics ___ sharply within {longDur}.',
        'The currency continued to ___ amid market volatility.',
        'Well-kept property rarely ___ as fast as new cars.',
        'Neglect caused the market value of the asset to ___.',
        'Persistent inflation can ___ household savings over {longDur}.',
      ],
    },
    { a: 'judicious', b: 'judicial', ds: ['just', 'judgemental'], aZh: '明智審慎、有判斷力', bZh: '司法／法庭嘅', tip: 'Judicious = 審慎聰明；Judicial = 法院司法系統！',
      aFrames: [
        '___ use of citations strengthened {doc} noticeably.',
        '{person} struck a ___ balance between study and {hobby}.',
        'Allocating {midDur} for proofreading proved a ___ move.',
        '___ editing sharpened the logic of the argument.',
        'City planners rely on ___ foresight when expanding {area}.',
      ],
      bFrames: [
        'Constitutional safeguards preserve ___ independence.',
        'A ___ review examined the disputed bylaw in {area}.',
        'Citizens expect transparent and impartial ___ hearings.',
        '___ precedents guide lower courts in similar cases.',
        'The dispute was referred for formal ___ scrutiny.',
      ],
    },
    { a: 'prescribe', b: 'proscribe', ds: ['describe', 'inscribe'], aZh: '開藥方／規定應該做', bZh: '明令禁止', tip: 'PREscribe = 開方建議（醫生）；PROscribe = 禁止（prohibit）！',
      aFrames: [
        'The physician opted to ___ rest for {midDur}.',
        'Formatting guides ___ consistent margins for {doc}.',
        'Coaches ___ gentle stretching prior to {event}.',
        'No single formula can ___ how every learner improves.',
        'Doctors only ___ antibiotics when clinically warranted.',
      ],
      bFrames: [
        'International treaties ___ the use of chemical weapons.',
        'Exam rules strictly ___ plagiarism inside {venue}.',
        'New bylaws ___ noisy construction late at night in {area}.',
        'The league moved to ___ unsafe equipment from {event}.',
        'Authorities sought to ___ unlawful data harvesting.',
      ],
    },
    { a: 'fortuitous', b: 'fortunate', ds: ['fateful', 'forceful'], aZh: '純屬偶然碰巧嘅（強調意外）', bZh: '幸運、有福氣嘅', tip: 'Fortuitous = 偶遇碰巧（by chance）；Fortunate = 好運（lucky）！',
      aFrames: [
        'A ___ encounter at {venue} introduced {subj} to {person}.',
        'The timing of the pause during {event} was purely ___.',
        'Several scientific breakthroughs began with a ___ observation.',
        'Running into each other in {area} after {longDur} felt ___.',
        'A ___ check revealed a subtle calculation error in {doc}.',
      ],
      bFrames: [
        '{subj} feels ___ to study under an experienced mentor.',
        'Residents are ___ to enjoy clean trails at {outdoor}.',
        'The hikers were ___ that shelter was only ten minutes away.',
        'Players felt ___ to escape injury during {event}.',
        'She felt ___ to earn a scholarship in {area}.',
      ],
    },
    { a: 'reticent', b: 'reluctant', ds: ['resilient', 'resident'], aZh: '寡言、唔願透露想法', bZh: '唔情願、猶豫抗拒去做', tip: 'Reticent = 唔多講嘢；Reluctant = 唔太想去/做某事！',
      aFrames: [
        '{person} remained ___ about the confidential terms in {doc}.',
        'Witnesses grew ___ when questioned inside {venue}.',
        'He stays ___ about his own achievements after {longDur}.',
        'The novelist is notoriously ___ during press interviews.',
        'She remained ___ rather than speculate without facts.',
      ],
      bFrames: [
        '{subj} felt ___ to leave {area} after living there for {longDur}.',
        'Officials were ___ to endorse {doc} without fresh data.',
        'Many novices are ___ to speak publicly at {event}.',
        'The board seemed ___ to alter long-standing rules.',
        'Patients may be ___ to try unfamiliar treatments.',
      ],
    },
  ],
  5: [
    { a: 'adverse', b: 'averse', ds: ['diverse', 'perverse'], aZh: '不利、有害嘅（形容影響/環境）', bZh: '厭惡、抗拒嘅（常配 to，指人）', tip: 'Adverse = 不利環境/後果；Averse to = 個人抗拒唔想！',
      aFrames: [
        '___ weather forced cancellation of fieldwork at {outdoor}.',
        'Chronic sleep loss produces ___ effects on cognition.',
        'Analysts cited ___ global headwinds over the past {longDur}.',
        'Unchecked sampling bias leads to ___ research outcomes.',
        'Sudden budget cuts had an ___ impact on {venue}.',
      ],
      bFrames: [
        'Conservative investors remain ___ to sudden volatility.',
        'The faculty board is not ___ to reforming {doc}.',
        '{person} is deeply ___ to making unverified claims.',
        'Most editors are ___ to bypassing peer review.',
        'Few scholars are ___ to constructive scholarly critique.',
      ],
    },
    { a: 'ameliorate', b: 'exacerbate', ds: ['alleviate', 'evaluate'], aZh: '改善、緩和（壞情況）', bZh: '加劇、令情況惡化', tip: 'Ameliorate = 變好（a-melior- = better）；Exacerbate = 雪上加霜變差！',
      aFrames: [
        'Targeted subsidies aim to ___ inequality in {area}.',
        'Early dialogue can ___ friction within the team.',
        'Urban greening helps ___ summer heat over {longDur}.',
        'Transparent rubrics tend to ___ anxiety around assessments.',
        'Community clinics strive to ___ local healthcare shortages.',
      ],
      bFrames: [
        'Spreading rumours will only ___ tension at {venue}.',
        'Deferred maintenance may ___ structural wear over {longDur}.',
        'Abrupt interest-rate hikes can ___ debt pressure over {longDur}.',
        'Dismissive rhetoric tends to ___ public polarisation.',
        'Excessive late-night screen use can ___ insomnia.',
      ],
    },
    { a: 'flout', b: 'flaunt', ds: ['float', 'fault'], aZh: '公然漠視／違抗規則', bZh: '炫耀、賣弄（財富／才華）', tip: 'Flout = 違反規則 (rule)；Flaunt = 炫耀 (show off)！',
      aFrames: [
        'Firms that ___ safety standards in {area} face steep fines.',
        'Drivers who ___ red lights endanger pedestrians.',
        'Researchers must not ___ ethical protocols when drafting {doc}.',
        'Ignoring referee warnings would ___ the spirit of {event}.',
        'Breaking confidentiality rules would ___ public trust.',
      ],
      bFrames: [
        'Critics accused the executive of opting to ___ wealth.',
        '{person} declined to ___ the medal won at {event}.',
        'Intellectual humility avoids seeking to ___ credentials.',
        'Some influencers aggressively ___ luxury goods online.',
        'He seemed overly eager to ___ his victory after {event}.',
      ],
    },
    { a: 'obfuscate', b: 'elucidate', ds: ['fabricate', 'advocate'], aZh: '刻意混淆、令人難明', bZh: '闡明、解釋清楚', tip: 'Obfuscate = 搞到一頭霧水；Elucidate = 照亮講解清晰 (lucid=clear)！',
      aFrames: [
        'Dense jargon serves only to ___ the core thesis of {doc}.',
        'Selective charts may ___ underlying trends over {longDur}.',
        'Evading scrutiny tends to ___ accountability in {area}.',
        'Overly convoluted clauses ___ an otherwise sound point.',
        'Vague disclaimers frequently ___ consumer rights.',
      ],
      bFrames: [
        'Clear diagrams help ___ complex mechanisms at {venue}.',
        'The seminar sought to ___ key nuances in {doc}.',
        'Comparative case studies ___ how reforms work in practice.',
        'Her lectures consistently ___ abstract economic models.',
        'Concrete examples ___ difficult philosophical concepts.',
      ],
    },
    { a: 'equivocal', b: 'unequivocal', ds: ['equivalent', 'ambivalent'], aZh: '模稜兩可、含糊閃縮', bZh: '明確無疑、毫不含糊', tip: 'Equivocal = 含糊；UNequivocal = 斬釘截鐵非常清楚！',
      aFrames: [
        'The spokesperson issued an ___ denial about the delay.',
        'An ___ thesis statement weakens academic writing.',
        'Several witnesses gave ___ accounts during the inquiry.',
        'Reviewers faulted {doc} for its ___ conclusions.',
        'His ___ reply left {person} uncertain of next steps.',
      ],
      bFrames: [
        'Empirical evidence offers ___ support for the hypothesis.',
        'The senate issued an ___ rejection of plagiarism at {venue}.',
        'She expressed ___ commitment to fair access in {area}.',
        'Across {longDur}, measurements remained ___ and robust.',
        'Referees commended {doc} for its ___ clarity.',
      ],
    },
    { a: 'corroborate', b: 'collaborate', ds: ['cooperate', 'incorporate'], aZh: '印證、證實（證據或講法）', bZh: '合作、協作（同他人一齊做）', tip: 'Corroborate = 佐證 (proof)；Collaborate = 拍檔合作 (co-labour)！',
      aFrames: [
        'Independent datasets ___ the findings cited in {doc}.',
        'Station footage served to ___ {person}’s account.',
        'Follow-up trials are required to ___ the claim.',
        'Historical archives spanning {longDur} ___ this thesis.',
        'Public logs failed to ___ the disputed timeline in {area}.',
      ],
      bFrames: [
        'Universities routinely ___ across borders on climate science.',
        '{subj} hopes to ___ with {person} on {doc}.',
        'Engineers learned to ___ seamlessly across time zones.',
        'Teams should ___ constructively ahead of {event}.',
        'Biologists and ethicists increasingly ___ inside {venue}.',
      ],
    },
    { a: 'ephemeral', b: 'perennial', ds: ['eternal', 'external'], aZh: '短暫、轉瞬即逝', bZh: '長年持續、反覆出現', tip: 'Ephemeral = 曇花一現；Perennial = 年年常在！',
      aFrames: [
        'Viral memes on social media are notoriously ___.',
        'Fame earned from one trend often proves ___.',
        'Spring blossoms around {outdoor} are lovely yet ___.',
        'Analysts dismissed the short-lived buzz as ___.',
        'Moments of euphoria after {event} can feel ___.',
      ],
      bFrames: [
        'Affordable housing remains a ___ challenge in {area}.',
        'Balancing growth and conservation is a ___ debate.',
        'Citation errors are a ___ flaw in student drafts.',
        'Funding constraints have remained a ___ concern for {longDur}.',
        'Justice and empathy are ___ themes in literature.',
      ],
    },
    { a: 'egregious', b: 'gregarious', ds: ['glorious', 'generous'], aZh: '極端惡劣、離譜刺眼', bZh: '合群健談、鍾意社交', tip: 'Egregious = 嚴重離譜錯誤；Gregarious = 好動社交達人！',
      aFrames: [
        'The audit exposed an ___ oversight in {doc}.',
        'Data fabrication represents an ___ breach of academic ethics.',
        'Editors corrected an ___ factual blunder prior to printing.',
        'Referees penalised the ___ foul committed at {event}.',
        'Repeated delays over {longDur} reflected ___ mismanagement.',
      ],
      bFrames: [
        '{person} is remarkably ___ and welcomes every newcomer.',
        'A ___ host ensured guests felt at ease at {venue}.',
        'Her ___ personality lifted morale throughout {event}.',
        '___ colleagues often thrive in interdisciplinary labs.',
        'Even after long days in {area}, he stays warm and ___.',
      ],
    },
    { a: 'onerous', b: 'honourable', ds: ['notorious', 'numerous'], aZh: '繁重艱巨、令人吃力', bZh: '光榮高尚、值得尊敬', tip: 'Onerous = 沉重負擔 (burden)；Honourable = 值得敬重！',
      aFrames: [
        'Complex reporting rules place ___ burdens on clinics in {area}.',
        'Cross-checking hundreds of footnotes in {doc} proved ___.',
        'Students found the ___ workload demanding over {longDur}.',
        'The lease imposed ___ maintenance clauses on tenants.',
        'Excessive bureaucracy renders public grants needlessly ___.',
      ],
      bFrames: [
        'Acknowledging an error promptly is the ___ course.',
        '{person} received an ___ mention at {event}.',
        'Dedicated teaching remains an ___ vocation.',
        'Accepting defeat graciously after {event} is ___.',
        'Serious scholars uphold ___ norms of attribution.',
      ],
    },
    { a: 'preclude', b: 'include', ds: ['exclude', 'conclude'], aZh: '排除、阻止發生', bZh: '包括、涵蓋', tip: 'Preclude = 預先擋住令唔可能發生；Include = 包含在內！',
      aFrames: [
        'Prior commitments ___ {person} from attending {event}.',
        'Strict eligibility rules ___ late entries for {event}.',
        'Severe data gaps ___ drawing firm conclusions from {doc}.',
        'High living costs do not necessarily ___ upward mobility in {area}.',
        'Safety protocols ___ working alone inside {venue} overnight.',
      ],
      bFrames: [
        'A balanced paper must ___ credible counterarguments.',
        'The updated syllabus will ___ fieldwork at {outdoor}.',
        'Be sure to ___ complete references inside {doc}.',
        'Modern programmes increasingly ___ data literacy.',
        'Please ___ all team members in the final briefing.',
      ],
    },
  ],
};

function fillFrame(frame, idx, rng) {
  const sIdx = idx % SLOTS.subj.length;
  const isFemale = sIdx % 2 === 0;
  const raw = frame
    .replaceAll('{subj}', SLOTS.subj[sIdx])
    .replaceAll('{person}', SLOTS.person[Math.floor(rng() * SLOTS.person.length)])
    .replaceAll('{area}', SLOTS.area[Math.floor(rng() * SLOTS.area.length)])
    .replaceAll('{venue}', SLOTS.venue[Math.floor(rng() * SLOTS.venue.length)])
    .replaceAll('{outdoor}', SLOTS.outdoor[Math.floor(rng() * SLOTS.outdoor.length)])
    .replaceAll('{obj}', SLOTS.obj[Math.floor(rng() * SLOTS.obj.length)])
    .replaceAll('{doc}', SLOTS.doc[Math.floor(rng() * SLOTS.doc.length)])
    .replaceAll('{event}', SLOTS.event[Math.floor(rng() * SLOTS.event.length)])
    .replaceAll('{hobby}', SLOTS.hobby[Math.floor(rng() * SLOTS.hobby.length)])
    .replaceAll('{shortDur}', SLOTS.shortDur[Math.floor(rng() * SLOTS.shortDur.length)])
    .replaceAll('{midDur}', SLOTS.midDur[Math.floor(rng() * SLOTS.midDur.length)])
    .replaceAll('{longDur}', SLOTS.longDur[Math.floor(rng() * SLOTS.longDur.length)])
    .replaceAll('{poss}', isFemale ? 'hers' : 'his');
  return cap(raw);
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

    while (made < needed && attempt < 30000) {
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
      out.push({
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
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`confusing level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
