// Generator for 1,000 progressive Prepositions items (200 per level, Lv.1 小學 -> Lv.5 大學)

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
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return unique;
}

const PREPS_BY_LEVEL = {
  1: [
    { head: 'good', prep: 'at', zh: '擅長做某事', ds: ['in', 'with', 'for'], objs: ['drawing cartoons', 'solving Maths puzzles', 'playing badminton', 'speaking English', 'writing stories', 'swimming fast', 'cooking noodles', 'singing softly', 'reading maps', 'baking cookies'] },
    { head: 'interested', prep: 'in', zh: '對……感興趣', ds: ['on', 'at', 'of'], objs: ['space science', 'robotics', 'local history', 'marine animals', 'music theory', 'comic drawing', 'chess tactics', 'gardening', 'photography', 'astronomy'] },
    { head: 'afraid', prep: 'of', zh: '害怕……', ds: ['with', 'for', 'from'], objs: ['loud thunder', 'deep water', 'large spiders', 'dark alleys', 'failing the quiz', 'speaking on stage', 'barking dogs', 'high bridges', 'sudden lightning', 'losing the way'] },
    { head: 'proud', prep: 'of', zh: '為……感到驕傲', ds: ['for', 'with', 'to'], objs: ['her steady progress', 'the winning team', 'his neat handwriting', 'finishing the race', 'helping her classmates', 'his honest answer', 'the school choir', 'solving the riddle', 'her science project', 'their kind action'] },
    { head: 'famous', prep: 'for', zh: '以……聞名', ds: ['of', 'with', 'at'], objs: ['crispy egg tarts', 'its night harbour', 'clean hiking trails', 'fresh dim sum', 'historic temples', 'busy street markets', 'sunny beaches', 'friendly cafés', 'annual lantern shows', 'colourful tram lines'] },
    { head: 'different', prep: 'from', zh: '與……不同', ds: ['with', 'than', 'as'], objs: ['last week’s test', 'my brother’s bag', 'city life', 'her old bicycle', 'the printed copy', 'what I expected', 'the school uniform', 'our previous plan', 'ordinary snacks', 'his usual style'] },
    { head: 'wait', prep: 'for', zh: '等待……', ds: ['to', 'at', 'with'], objs: ['the school bus', 'my cousin', 'the green light', 'the librarian', 'our teacher', 'the next ferry', 'lunch delivery', 'the coach', 'the rain to stop', 'the final score'] },
    { head: 'listen', prep: 'to', zh: '專心聽……', ds: ['at', 'with', 'for'], objs: ['soft piano music', 'the instructions', 'your classmate', 'the weather report', 'the podcast', 'a bedtime story', 'the guide', 'the teacher carefully', 'classical songs', 'the safety briefing'] },
    { head: 'depend', prep: 'on', zh: '取決於／依賴', ds: ['in', 'of', 'at'], objs: ['the weather tomorrow', 'teamwork', 'daily practice', 'your parents', 'good sleep', 'traffic conditions', 'the final vote', 'fresh ingredients', 'clear planning', 'everyone’s effort'] },
    { head: 'angry', prep: 'with', zh: '嬲（某個人）', ds: ['to', 'of', 'for'], objs: ['his careless brother', 'the rude player', 'her noisy neighbour', 'me after the accident', 'the late teammate', 'his stubborn cousin', 'the impatient driver', 'us for forgetting', 'her forgetful friend', 'him yesterday'] },
  ],
  2: [
    { head: 'capable', prep: 'of', zh: '有能力做……', ds: ['for', 'to', 'in'], objs: ['managing the project', 'solving complex problems', 'working independently', 'leading the debate team', 'memorising long poems', 'handling pressure calmly', 'learning coding quickly', 'organising charity fairs', 'speaking fluently', 'adapting rapidly'] },
    { head: 'responsible', prep: 'for', zh: '負責……', ds: ['of', 'to', 'with'], objs: ['updating the noticeboard', 'collecting the forms', 'locking the computer room', 'recording attendance', 'guiding new students', 'preparing the slides', 'maintaining the garden', 'checking the microphones', 'booking the court', 'sending the summary'] },
    { head: 'familiar', prep: 'with', zh: '熟悉……', ds: ['to', 'of', 'about'], objs: ['this grammar rule', 'the MTR network', 'basic Excel charts', 'school library software', 'the exam rubric', 'local recycling bins', 'the campus layout', 'European geography', 'video editing tools', 'the club guidelines'] },
    { head: 'satisfied', prep: 'with', zh: '對……滿意', ds: ['by', 'of', 'at'], objs: ['the mock exam result', 'her essay structure', 'the team’s rehearsal', 'the revised draft', 'our group poster', 'the helpful feedback', 'the hotel service', 'his steady improvement', 'the clean classroom', 'today’s progress'] },
    { head: 'similar', prep: 'to', zh: '與……相似', ds: ['with', 'as', 'from'], objs: ['the sample essay', 'my cousin’s design', 'last year’s paper', 'his older laptop', 'what we read yesterday', 'traditional folklore', 'the original sketch', 'our school timetable', 'her writing tone', 'their previous strategy'] },
    { head: 'crowded', prep: 'with', zh: '擠滿……', ds: ['of', 'by', 'in'], objs: ['excited shoppers', 'commuters during rush hour', 'curious tourists', 'parents on open day', 'colourful stalls', 'hungry students', 'book lovers', 'cheering fans', 'morning joggers', 'art enthusiasts'] },
    { head: 'aware', prep: 'of', zh: '意識到／知道……', ds: ['about', 'to', 'with'], objs: ['the tight deadline', 'possible risks', 'the noise complaint', 'energy conservation', 'online privacy rules', 'the sudden change', 'cultural differences', 'recycling guidelines', 'her own strengths', 'the updated schedule'] },
    { head: 'insist', prep: 'on', zh: '堅持……', ds: ['in', 'to', 'for'], objs: ['checking every source', 'wearing safety goggles', 'splitting the bill', 'paying on time', 'reading the terms', 'starting promptly', 'fair turn-taking', 'neat formatting', 'rehearsing twice', 'bringing warm clothes'] },
    { head: 'rely', prep: 'on', zh: '依賴／信賴……', ds: ['in', 'at', 'with'], objs: ['verified data', 'public transport', 'solar energy', 'mutual trust', 'careful revision', 'updated maps', 'backup drives', 'experienced guides', 'steady habits', 'clear schedules'] },
    { head: 'apologise', prep: 'for', zh: '為（某件事）道歉', ds: ['to', 'about', 'with'], objs: ['arriving late', 'the misunderstanding', 'spilling the juice', 'missing the deadline', 'interrupting the talk', 'the typo in the chart', 'forgetting the file', 'sending the wrong link', 'the loud music', 'causing the delay'] },
  ],
  3: [
    { head: 'accustomed', prep: 'to', zh: '習慣於……（後接名詞/V-ing）', ds: ['with', 'for', 'in'], objs: ['studying independently', 'humid summer evenings', 'strict lab protocols', 'reading dense articles', 'early morning commutes', 'constructive criticism', 'digital note-taking', 'timed essay writing', 'fast-paced seminars', 'quiet study halls'] },
    { head: 'committed', prep: 'to', zh: '致力於……（後接名詞/V-ing）', ds: ['for', 'with', 'in'], objs: ['reducing plastic waste', 'lifelong learning', 'fair assessment', 'improving public transit', 'supporting peers', 'academic honesty', 'mental well-being', 'renewable energy', 'equal opportunity', 'clear communication'] },
    { head: 'eligible', prep: 'for', zh: '有資格獲得……', ds: ['to', 'with', 'of'], objs: ['the merit scholarship', 'free admission', 'the exchange programme', 'an early-bird refund', 'priority seating', 'the leadership award', 'extended library loans', 'the summer internship', 'subsidised housing', 'the national finals'] },
    { head: 'indifferent', prep: 'to', zh: '對……漠不關心', ds: ['about', 'of', 'with'], objs: ['celebrity gossip', 'minor setbacks', 'online criticism', 'external pressure', 'passing trends', 'petty arguments', 'material wealth', 'short-term hype', 'public applause', 'unfounded rumours'] },
    { head: 'opposed', prep: 'to', zh: '反對……（後接名詞/V-ing）', ds: ['with', 'against', 'from'], objs: ['extending exam hours', 'cutting library funds', 'single-use cutlery', 'hasty policy changes', 'unverified claims', 'excessive homework', 'late-night deliveries', 'higher tuition fees', 'unfair penalties', 'mandatory overtime'] },
    { head: 'relevant', prep: 'to', zh: '與……有關', ds: ['with', 'for', 'about'], objs: ['the research question', 'today’s debate', 'Hong Kong consumers', 'the essay prompt', 'modern classrooms', 'our case study', 'first-year students', 'the policy brief', 'environmental law', 'daily decision-making'] },
    { head: 'superior', prep: 'to', zh: '優於……（唔用 than！）', ds: ['than', 'from', 'over'], objs: ['earlier prototypes', 'generic alternatives', 'manual tracking', 'last year’s edition', 'outdated estimates', 'passive listening', 'unstructured notes', 'rival designs', 'conventional lamps', 'standard templates'] },
    { head: 'exempt', prep: 'from', zh: '獲豁免於……', ds: ['of', 'to', 'with'], objs: ['the entrance fee', 'morning attendance', 'additional surcharges', 'the introductory test', 'weekend duties', 'standard shipping costs', 'local sales tax', 'late penalties', 'routine inspection', 'further revision'] },
    { head: 'ashamed', prep: 'of', zh: '對……感到羞恥', ds: ['for', 'with', 'to'], objs: ['copying the homework', 'his rude remark', 'ignoring the rule', 'blaming his partner', 'breaking the promise', 'losing her temper', 'taking unfair credit', 'skipping the rehearsal', 'her careless mistake', 'spreading that rumour'] },
    { head: 'devoted', prep: 'to', zh: '全心投入……', ds: ['for', 'in', 'with'], objs: ['community literacy', 'protecting wetlands', 'mentoring juniors', 'classical violin', 'empirical research', 'public health', 'animal rescue', 'rural education', 'archival work', 'civic journalism'] },
  ],
  4: [
    { head: 'compatible', prep: 'with', zh: '與……兼容／相容', ds: ['to', 'for', 'in'], objs: ['existing operating systems', 'sustainable development', 'academic freedom', 'diverse learning styles', 'international norms', 'legacy hardware', 'hybrid instruction', 'current regulations', 'open-source formats', 'local values'] },
    { head: 'conducive', prep: 'to', zh: '有助於／促成……（後接名詞/V-ing）', ds: ['for', 'with', 'in'], objs: ['deep concentration', 'open dialogue', 'creative problem-solving', 'long-term retention', 'calm negotiation', 'healthy sleep cycles', 'collaborative inquiry', 'economic stability', 'mutual respect', 'effective revision'] },
    { head: 'contingent', prep: 'on', zh: '取決於／視乎……', ds: ['to', 'with', 'of'], objs: ['regulatory approval', 'sufficient funding', 'reliable weather data', 'timely submission', 'full participation', 'independent verification', 'committee consensus', 'adequate staffing', 'market demand', 'verified eligibility'] },
    { head: 'detrimental', prep: 'to', zh: '對……有害', ds: ['for', 'against', 'with'], objs: ['academic integrity', 'adolescent sleep', 'marine biodiversity', 'public credibility', 'mental resilience', 'social cohesion', 'economic recovery', 'long-term memory', 'air quality', 'workplace morale'] },
    { head: 'immune', prep: 'to', zh: '對……免疫／不受影響', ds: ['from', 'of', 'with'], objs: ['fluctuating demand', 'emotional rhetoric', 'routine criticism', 'seasonal viruses', 'market volatility', 'misleading headlines', 'peer pressure', 'external interference', 'surface charm', 'political spin'] },
    { head: 'inherent', prep: 'in', zh: '固有於……之中', ds: ['to', 'of', 'with'], objs: ['scientific uncertainty', 'human judgement', 'complex systems', 'democratic governance', 'creative endeavours', 'quantitative modelling', 'digital privacy', 'urban planning', 'legal interpretation', 'oral storytelling'] },
    { head: 'oblivious', prep: 'to', zh: '完全察覺唔到／無視……', ds: ['of', 'about', 'with'], objs: ['mounting criticism', 'the ringing alarm', 'subtle warning signs', 'local sensitivities', 'rapid climate shifts', 'emerging alternatives', 'environmental costs', 'audience fatigue', 'structural flaws', 'the passing hour'] },
    { head: 'susceptible', prep: 'to', zh: '易受……影響／易患……', ds: ['for', 'with', 'by'], objs: ['confirmation bias', 'coastal flooding', 'misinformation', 'rapid corrosion', 'sudden inflation', 'fatigue errors', 'data tampering', 'extreme heatwaves', 'market shocks', 'sleep disruption'] },
    { head: 'tantamount', prep: 'to', zh: '等同於……（多指負面行為）', ds: ['with', 'as', 'for'], objs: ['silent endorsement', 'academic dishonesty', 'breaching the pact', 'admitting failure', 'ignoring the evidence', 'abandoning the project', 'waiving key rights', 'reckless neglect', 'unfair censorship', 'rewriting history'] },
    { head: 'fraught', prep: 'with', zh: '充滿（風險／困難）', ds: ['of', 'by', 'in'], objs: ['ethical dilemmas', 'unforeseen delays', 'statistical pitfalls', 'diplomatic tension', 'budget uncertainty', 'logistical hurdles', 'serious hazards', 'contradictory signals', 'implementation risks', 'emotional strain'] },
  ],
  5: [
    { head: 'amenable', prep: 'to', zh: '樂於接受／易於受……影響', ds: ['with', 'for', 'in'], objs: ['constructive revision', 'rational persuasion', 'statistical modelling', 'compromise solutions', 'external auditing', 'rigorous testing', 'policy adaptation', 'empirical scrutiny', 'diplomatic mediation', 'cross-checking'] },
    { head: 'analogous', prep: 'to', zh: '與……類似（學術類比）', ds: ['with', 'as', 'from'], objs: ['cellular respiration', 'early trade guilds', 'feedback loops', 'monetary policy shifts', 'linguistic drift', 'ecological succession', 'structural resonance', 'legal precedent', 'neural pruning', 'historical cycles'] },
    { head: 'commensurate', prep: 'with', zh: '與……相稱／相符', ds: ['to', 'for', 'of'], objs: ['actual workload', 'the scale of risk', 'measurable impact', 'scholarly contribution', 'years of expertise', 'public expectation', 'resource allocation', 'the severity of loss', 'project complexity', 'long-term value'] },
    { head: 'predicated', prep: 'on', zh: '建基於……（學術論證）', ds: ['to', 'in', 'with'], objs: ['untested assumptions', 'transparent sampling', 'reciprocal trust', 'causal independence', 'strict methodology', 'stable exchange rates', 'shared definitions', 'archival completeness', 'empirical validity', 'normative consensus'] },
    { head: 'redolent', prep: 'of', zh: '讓人聯想起／充滿……氣息', ds: ['with', 'from', 'to'], objs: ['late-nineteenth-century prose', 'coastal pine forests', 'earlier diplomatic crises', 'roasted oolong tea', 'Victorian architecture', 'post-war optimism', 'archival parchment', 'old-world hospitality', 'classical tragedy', 'early modernism'] },
    { head: 'consonant', prep: 'with', zh: '與……一致／吻合', ds: ['to', 'of', 'for'], objs: ['earlier findings', 'constitutional norms', 'ethical guidelines', 'empirical evidence', 'accepted axioms', 'institutional missions', 'long-run forecasts', 'observed behaviour', 'peer-reviewed consensus', 'theoretical predictions'] },
    { head: 'tangential', prep: 'to', zh: '與……僅屬枝節無關痛癢', ds: ['with', 'from', 'of'], objs: ['the central thesis', 'core policy goals', 'the primary dataset', 'clinical outcomes', 'structural reform', 'the research scope', 'legal jurisdiction', 'empirical causality', 'substantive critique', 'key deliverables'] },
    { head: 'symptomatic', prep: 'of', zh: '顯示出／係……嘅徵兆', ds: ['for', 'to', 'with'], objs: ['deeper governance gaps', 'systemic underfunding', 'declining civic trust', 'broader structural strain', 'inadequate oversight', 'chronic fatigue', 'institutional inertia', 'unaddressed bias', 'fragile supply chains', 'fragmented planning'] },
    { head: 'acquiesce', prep: 'in', zh: '默許／勉強同意', ds: ['to', 'with', 'for'], objs: ['an unjust stipulation', 'arbitrary delays', 'unilateral revisions', 'diluted standards', 'procedural shortcuts', 'flawed recommendations', 'provisional terms', 'restricted access', 'ambiguous wording', 'premature closure'] },
    { head: 'adhere', prep: 'to', zh: '嚴格遵守（原則／規則）', ds: ['with', 'on', 'in'], objs: ['ethical research codes', 'uniform formatting', 'safety protocols', 'citation conventions', 'transparent timelines', 'statutory limits', 'peer-review standards', 'fair grading rubrics', 'privacy obligations', 'strict confidentiality'] },
  ],
};

const OPENERS = [
  'The student is',
  'Our team remains',
  'Many scholars appear',
  'Katie proved',
  'The panel stays',
  'Most applicants were',
  'The author seems',
  'Researchers are generally',
  'Our department is',
  'Every candidate must be',
];

const VERB_OPENERS = [
  'Scholars consistently',
  'Students should always',
  'We must carefully',
  'Our team refuses to',
  'Candidates rarely',
  'Experienced reviewers',
  'Analysts routinely',
  'The committee chose to',
  'Researchers tend to',
  'Katie learned to',
];

export function generatePrepositionsBank(seedItems = []) {
  const rng = mulberry32(20261229);
  const out = seedItems.map((q) => ({ ...q, level: 1 }));
  const seenPrompts = new Set(out.map((q) => q.prompt.toLowerCase()));

  for (let level = 1; level <= 5; level++) {
    const items = PREPS_BY_LEVEL[level];
    const targetForLevel = out.filter((q) => q.level === level).length;
    const needed = 200 - targetForLevel;
    let made = 0;
    let attempt = 0;

    while (made < needed && attempt < 25000) {
      attempt++;
      const entry = items[attempt % items.length];
      const obj = entry.objs[(attempt + Math.floor(attempt / items.length)) % entry.objs.length];
      const isVerb = ['wait', 'listen', 'depend', 'insist', 'rely', 'apologise', 'acquiesce', 'adhere'].includes(entry.head);
      const opener = (isVerb ? VERB_OPENERS : OPENERS)[
        Math.floor(attempt / (items.length * 2)) % 10
      ];
      const basePrompt = `${opener} ${entry.head} ___ ${obj}.`;
      const isFill = made % 5 === 4;
      const prompt = isFill ? `${basePrompt} (${entry.prep} / ${entry.ds[0]})` : basePrompt;
      const key = prompt.toLowerCase();
      if (seenPrompts.has(key)) continue;
      seenPrompts.add(key);

      const exSentence = basePrompt.replace('___', entry.prep);
      out.push({
        id: `pr-l${level}-${String(made + 1).padStart(3, '0')}`,
        category: 'prepositions',
        level,
        type: isFill ? 'fill' : 'mc',
        prompt,
        ...(isFill
          ? { accept: [entry.prep.toLowerCase()] }
          : { options: makeOptions(entry.prep, entry.ds, rng) }),
        answer: entry.prep,
        hint: `留意「${entry.head}」（${entry.zh}）嘅固定介詞搭配。`,
        zh: `「${entry.head} ${entry.prep}」係固定搭配，解作「${entry.zh}」，唔可以用 ${entry.ds[0]}。`,
        example: exSentence,
        contrast: {
          bad: `✗ ${entry.head} ${entry.ds[0]} ${obj}`,
          good: `✓ ${entry.head} ${entry.prep} ${obj}`,
        },
        tip: `記熟搭配：${entry.head} + ${entry.prep.toUpperCase()}！`,
      });
      made++;
    }
    if (made < needed) {
      throw new Error(`prepositions level ${level}: only generated ${made}/${needed}`);
    }
  }
  return out;
}
