/**
 * LESSON 21 · वाक्यानि — 3 · "Verbs of the Pañcatantra"
 *
 * Eight complete three-word sentences from the user-supplied illustration.
 * The first two words describe the colour and the animal; the third word is
 * the verb.  The pictures are separate, complete crops of the eight frames;
 * lessons 19 and 20 and their images are deliberately untouched.
 *
 * The Russian meanings below are retained verbatim.  No English translations
 * were supplied, so none are invented here.  The full sentence remains in
 * deva/iast for the PPP cards; verbDeva/verbIast identify the practice target.
 */

/* Devanagari aksharas keep their matras and virama together. */
var P21_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function p21Aksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (P21_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function p21Chunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = p21Aksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

/* The source is the picture supplied with the request.  Each WebP is one
   complete rectangular frame crop, including that frame's own border. */
function P21_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

/* These are the exact third words, not noun endings. */
var P21_VERB_FORMS = [
  { deva: 'रौति', iast: 'rauti' },
  { deva: 'धावति', iast: 'dhāvati' },
  { deva: 'गर्जति', iast: 'garjati' },
  { deva: 'पिबति', iast: 'pibati' },
  { deva: 'खादति', iast: 'khādati' },
  { deva: 'स्वपिति', iast: 'svapiti' },
  { deva: 'पिपासति', iast: 'pipāsati' },
  { deva: 'मुष्णाति', iast: 'muṣṇāti' }
];

function p21VerbChoices(verbDeva) {
  var start = 0;
  for (var i = 0; i < P21_VERB_FORMS.length; i++) {
    if (P21_VERB_FORMS[i].deva === verbDeva) { start = i; break; }
  }
  var out = [];
  for (var step = 0; step < P21_VERB_FORMS.length && out.length < 4; step++) {
    var form = P21_VERB_FORMS[(start + step) % P21_VERB_FORMS.length];
    if (!out.some(function (x) { return x.deva === form.deva; })) out.push(form);
  }
  return out;
}

/* Derive every masking/gap field from the supplied pair.  In particular,
   gapAnswer and missingAnswer are the whole verb, and the choices are whole
   verbs too: a noun ending can never be accepted as the answer. */
function p21Word(o) {
  var d = o.deva.split(' '), i = o.iast.split(' ');
  if (d.length !== 3 || i.length !== 3 || d[2] !== o.verbDeva || i[2] !== o.verbIast) {
    throw new Error('Lesson 21 sentence/verb mismatch: ' + o.deva);
  }
  o.ttsText = o.deva;
  o.short = o.verbDeva;             /* compact grids practise the verb */
  o.syll = p21Chunks(o.deva);       /* full sentence, for lossless data */
  o.verbSyll = p21Chunks(o.verbDeva);
  o.verbPrefixDeva = d.slice(0, 2).join(' ') + ' ';
  o.verbPrefixIast = i.slice(0, 2).join(' ') + ' ';
  o.maskedPrefix = o.verbPrefixDeva;
  o.maskedHidden = o.verbDeva;
  o.gapDeva = o.verbPrefixDeva + '_';
  o.gapIast = o.verbPrefixIast + '_';
  o.gapAnswer = o.verbDeva;
  o.gapChoices = p21VerbChoices(o.verbDeva).map(function (c) {
    return { deva: c.deva, iast: c.iast };
  });
  o.missingDisplay = o.verbPrefixDeva + '_';
  o.missingIast = o.verbPrefixIast + '_';
  o.missingAnswer = o.verbDeva;
  o.missingChoices = p21VerbChoices(o.verbDeva).map(function (c) { return c.deva; });
  /* Every target ends in ति / ti.  Change only त → द (ti → di), using
     explicit code points so no visually similar non-Devanagari character can
     enter the data. */
  o.typoVerbDeva = o.verbDeva.slice(0, -2) + '\u0926' + o.verbDeva.slice(-1);
  o.typoVerbIast = o.verbIast.slice(0, -2) + 'di';
  o.typoDeva = o.verbPrefixDeva + o.typoVerbDeva;
  /* The eight supplied sentences keep their IAST verbatim above.  This derived
     typo sentence instead takes its IAST from the Devanagari itself, with the
     engine's converter — the same convention as the typo fields of lessons
     19 and 20 (ṃ for ं), which the global typo/IAST regression check enforces. */
  o.typoIast = SAL.devaToIast(o.typoDeva);
  return o;
}

var P21_WORDS = [
  p21Word({
    id: 'rauti', deva: 'नीलः जम्बुकः रौति', iast: 'nīlaḥ jambukaḥ rauti',
    verbDeva: 'रौति', verbIast: 'rauti', meaningRu: 'Синий шакал воет.',
    svg: P21_IMG('25-rauti', 'नीलः जम्बुकः रौति')
  }),
  p21Word({
    id: 'dhavati', deva: 'श्वेतः हयः धावति', iast: 'śvetaḥ hayaḥ dhāvati',
    verbDeva: 'धावति', verbIast: 'dhāvati', meaningRu: 'Белый конь бежит.',
    svg: P21_IMG('26-dhavati', 'श्वेतः हयः धावति')
  }),
  p21Word({
    id: 'garjati', deva: 'पीतः सिंहः गर्जति', iast: 'pītaḥ siṁhaḥ garjati',
    verbDeva: 'गर्जति', verbIast: 'garjati', meaningRu: 'Желтый лев рычит.',
    svg: P21_IMG('27-garjati', 'पीतः सिंहः गर्जति')
  }),
  p21Word({
    id: 'pibati', deva: 'गौरः मृगः पिबति', iast: 'gauraḥ mṛgaḥ pibati',
    verbDeva: 'पिबति', verbIast: 'pibati', meaningRu: 'Золотистый олень пьет.',
    svg: P21_IMG('28-pibati', 'गौरः मृगः पिबति')
  }),
  p21Word({
    id: 'khadati', deva: 'श्वेतः शशकः खादति', iast: 'śvetaḥ śaśakaḥ khādati',
    verbDeva: 'खादति', verbIast: 'khādati', meaningRu: 'Белый заяц ест.',
    svg: P21_IMG('29-khadati', 'श्वेतः शशकः खादति')
  }),
  p21Word({
    id: 'svapiti', deva: 'धूसरः मार्जारः स्वपिति', iast: 'dhūsaraḥ mārjāraḥ svapiti',
    verbDeva: 'स्वपिति', verbIast: 'svapiti', meaningRu: 'Серый кот спит.',
    svg: P21_IMG('30-svapiti', 'धूसरः मार्जारः स्वपिति')
  }),
  p21Word({
    id: 'pipasati', deva: 'नारङ्गः उष्ट्रः पिपासति', iast: 'nāraṅgaḥ uṣṭraḥ pipāsati',
    verbDeva: 'पिपासति', verbIast: 'pipāsati', meaningRu: 'Оранжевый верблюд жаждет.',
    svg: P21_IMG('31-pipasati', 'नारङ्गः उष्ट्रः पिपासति')
  }),
  p21Word({
    id: 'mushnati', deva: 'धूसरः मूषकः मुष्णाति', iast: 'dhūsaraḥ mūṣakaḥ muṣṇāti',
    verbDeva: 'मुष्णाति', verbIast: 'muṣṇāti', meaningRu: 'Серая мышка ворует.',
    svg: P21_IMG('32-mushnati', 'धूसरः मूषकः मुष्णाति')
  })
];

/* The same eight-frame poster arrangement as lesson 20. */
function p21PosterCells() {
  var cells = [], i;
  for (i = 0; i < P21_WORDS.length; i++) {
    var row = Math.floor(i / 4), col = i % 4;
    cells.push({ x: 12 + col * 74, y: 10 + row * 100 });
  }
  return cells;
}
function p21PosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = p21PosterCells();
  P21_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="68" height="90" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="64" height="86">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:64px;height:86px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:64px;max-height:86px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function p21PosterPins() {
  var cells = p21PosterCells();
  return P21_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 34, y: y + 45, tx: x + 34, ty: y + 12 };
  });
}

var P21_ALL_IDS = P21_WORDS.map(function (w) { return w.id; });

SAL.registerLesson({
  key: 'PAN3',
  num: 21,
  verbFocus: true,
  titleDeva: 'वाक्यानि — 3',
  titleRu: 'Глаголы Панчатантра — 3',
  titleEn: 'Verbs of the Pañcatantra — 3',
  topicRu: 'восемь полных трёхсловных предложений «цвет + животное + глагол»',
  topicEn: 'eight complete three-word colour + animal + verb sentences',
  introRu: 'Двадцать первый урок — восемь полных трёхсловных предложений по иллюстрации <strong>Панчатантра</strong>. В каждой карточке сохранены цвет, животное и действие; третье слово — глагол. Произносите всю фразу, затем вспоминайте только глагол: <code>रौति</code>, <code>धावति</code>, <code>गर्जति</code>, <code>पिबति</code>, <code>खादति</code>, <code>स्वपिति</code>, <code>पिपासति</code> и <code>मुष्णाति</code>. Картинки вырезаны по границам восьми рамок исходной иллюстрации.',
  introEn: 'The twenty-first lesson has eight complete three-word sentences from a <strong>Pañcatantra</strong> illustration. Every card keeps the colour, the animal and the action; the third word is the verb. Say the whole phrase, then recall the verb: <code>rauti</code>, <code>dhāvati</code>, <code>garjati</code>, <code>pibati</code>, <code>khādati</code>, <code>svapiti</code>, <code>pipāsati</code> and <code>muṣṇāti</code>. The pictures are separate crops of the eight frames in the supplied illustration.',
  aim: {
    ru: {
      main: 'Ввести и отработать восемь полных предложений с глаголами на материале Панчатантра, запоминая форму глагола в контексте.',
      subs: [
        'Вспоминать глагол в третьем слове: रौति, धावति, गर्जति, पिबति.',
        'Вспоминать глагол в третьем слове: खादति, स्वपिति, पिपासति, मुष्णाति.',
        'Проверять написание именно глагола, а не окончания существительного.'
      ]
    },
    en: {
      main: 'To introduce and practise eight complete sentences with verbs from the Pañcatantra in the context of describing animal actions.',
      subs: [
        'To recall the third-word verb forms: rauti, dhāvati, garjati, pibati.',
        'To recall the third-word verb forms: khādati, svapiti, pipāsati, muṣṇāti.',
        'To check the verb itself rather than a noun ending.'
      ]
    }
  },
  gestureRu: 'покажите действие животного рукой',
  gestureEn: 'show the animal’s action with your hand',
  prodTitleRu: 'Живая речь: назовите вслух все {n} предложения',
  prodTitleEn: 'Freer Production: Name All {n} Sentences Aloud',
  words: P21_WORDS,
  decoys: [
    'गच्छति', 'आगच्छति', 'बोलति', 'हसति', 'रोति', 'नृत्यति',
    'गायति', 'पठति', 'लिखति', 'स्नाति', 'जागर्ति', 'खेलति',
    'उडति', 'चलति', 'बैठति', 'पढ़ति', 'सुनति', 'देखति'
  ],
  extraGames: [
    'hotcards', 'retry', 'echo', 'snowball', 'drip', 'anagram', 'typein', 'sorting',
    'flashcount', 'blindboard',
    'battleship', 'bingo', 'duel', 'describe', 'orderrelay', 'coopmemory', 'tictactoe',
    'wordgrid', 'wordsearch'
  ],
  gameLabels: {
    flashcount: { ru: 'Мгновенный глагол', en: 'Flash Verb' },
    orderrelay: { ru: 'Порядок глаголов', en: 'Verb Order' }
  },
  sortFeatures: [
    { ru: 'В глаголе есть долгую гласную', en: 'The verb has a long vowel',
      test: function (w) { return /[āīū]/.test(w.verbIast) || /au/.test(w.verbIast); } },
    { ru: 'В глаголе есть स или ष', en: 'The verb contains स or ष',
      test: function (w) { return /[सष]/.test(w.verbDeva); } },
    { ru: 'В глаголе есть प', en: 'The verb contains प',
      test: function (w) { return w.verbDeva.indexOf('प') >= 0; } },
    { ru: 'В глаголе есть र', en: 'The verb contains र',
      test: function (w) { return w.verbDeva.indexOf('र') >= 0; } }
  ],
  steps: [
    { wordIds: ['rauti', 'dhavati'] },
    { wordIds: ['garjati', 'pibati'] },
    { wordIds: ['khadati', 'svapiti'] },
    { wordIds: ['pipasati', 'mushnati'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'panchatantra-verbs',
        captionRu: 'Восемь сцен: цвет, животное и глагол',
        captionEn: 'Eight scenes: colour, animal and verb',
        viewBox: '0 0 320 220',
        art: p21PosterArt(),
        pins: p21PosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Звуки', titleEn: 'Sounds', wordIds: ['rauti', 'garjati'] },
    { titleRu: 'Питьё и еда', titleEn: 'Drinking and eating', wordIds: ['pibati', 'khadati'] },
    { titleRu: 'Сон и жажда', titleEn: 'Sleep and thirst', wordIds: ['svapiti', 'pipasati'] },
    { titleRu: 'Движение и кража', titleEn: 'Movement and stealing', wordIds: ['dhavati', 'mushnati'] },
    { titleRu: 'Все восемь глаголов', titleEn: 'All eight verbs', wordIds: P21_ALL_IDS }
  ],
  categories: [
    { titleRu: 'Звуки', titleEn: 'Sounds', wordIds: ['rauti', 'garjati'] },
    { titleRu: 'Питьё и еда', titleEn: 'Drinking and eating', wordIds: ['pibati', 'khadati'] },
    { titleRu: 'Сон и жажда', titleEn: 'Sleep and thirst', wordIds: ['svapiti', 'pipasati'] },
    { titleRu: 'Движение и кража', titleEn: 'Movement and stealing', wordIds: ['dhavati', 'mushnati'] },
    { titleRu: 'В глаголе есть долгую гласную', titleEn: 'The verb has a long vowel',
      wordIds: ['rauti', 'dhavati', 'khadati', 'pipasati', 'mushnati'] },
    { titleRu: 'В глаголе есть स или ष', titleEn: 'The verb contains स or ष',
      wordIds: ['svapiti', 'pipasati', 'mushnati'] },
    { titleRu: 'Все восемь глаголов', titleEn: 'All eight verbs', wordIds: P21_ALL_IDS }
  ]
});
