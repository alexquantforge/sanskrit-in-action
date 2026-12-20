/**
 * LESSON 20 · पञ्चतन्त्रे पशवः · "More Animals of the Pañcatantra" (8 phrases)
 * The same PPP lesson as lesson 19, with eight framed pictures from the new
 * user-supplied illustration.
 *
 * Each card is one colour + animal phrase. The pictures are separate crops of
 * the supplied picture, cut at the outer edge of each frame; no animal is taken
 * from another frame and no frame is cropped mid-border.
 *
 * There is no counting in this lesson. Both words are masculine and take -ः.
 * IAST is hidden by default and can be enabled with the 🔤 button.
 * Data file for the generic engine in lesson-engine.js.
 */

/* ============================================================================
   1. АКШАРЫ И КАРТИНКИ
   The chunking rule is the same as in lessons 18–19: a consonant keeps its
   matras and virama. chunks.join('') === deva is checked by the regression suite.
   ========================================================================= */
var P20_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function p20Aksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (P20_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function p20Chunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = p20Aksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

/* The source is the picture supplied with the request. Each file is a complete
   rectangular crop of one frame, including that frame's own border. */
function P20_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var P20_GAP_CHOICES = [
  { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
  { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
];

/* Keep the data compact without hiding the important fields: the engine needs
   maskedPrefix/maskedHidden, gapDeva/gapIast, syll and the bare stems. All are
   derived from the exact Devanagari/IAST pair, so they cannot drift apart. */
function p20Word(o) {
  var chars = Array.from(o.deva);
  o.ttsText = o.deva;
  o.short = o.deva;
  o.syll = p20Chunks(o.deva);
  o.maskedPrefix = chars.slice(0, -2).join('');
  o.maskedHidden = chars.slice(-2).join('');
  o.gapDeva = chars.slice(0, -1).join('') + '_';
  o.gapIast = o.iast.slice(0, -1) + '_';
  o.gapAnswer = 'ः';
  o.gapChoices = P20_GAP_CHOICES.map(function (c) { return { deva: c.deva, iast: c.iast }; });
  return o;
}

var P20_WORDS = [
  p20Word({
    id: 'vayasa', deva: 'कृष्णः वायसः', iast: 'kṛṣṇaḥ vāyasaḥ',
    meaningRu: 'черный ворон (ворона)', meaningEn: 'black crow (crow)',
    gender: 'm', fill: '#111827',
    bareDeva: 'कृष्ण वायस', bareIast: 'kṛṣṇa vāyasa',
    /* व → ब: one consonant from the same labial series */
    typoDeva: 'कृष्णः बायसः', typoIast: 'kṛṣṇaḥ bāyasaḥ',
    missingDisplay: 'कृष्णः वाय_ः', missingAnswer: 'स',
    missingChoices: ['स', 'श', 'ष', 'ह'],
    svg: P20_IMG('17-vayasa', 'कृष्णः वायसः')
  }),
  p20Word({
    id: 'shashaka', deva: 'श्वेतः शशकः', iast: 'śvetaḥ śaśakaḥ',
    meaningRu: 'белый заяц (кролик)', meaningEn: 'white hare (rabbit)',
    gender: 'm', fill: '#E2E8F0',
    bareDeva: 'श्वेत शशक', bareIast: 'śveta śaśaka',
    /* क → ख: one consonant from the same varga */
    typoDeva: 'श्वेतः शशखः', typoIast: 'śvetaḥ śaśakhaḥ',
    missingDisplay: 'श्वेतः शश_ः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'घ'],
    svg: P20_IMG('18-shashaka', 'श्वेतः शशकः')
  }),
  p20Word({
    id: 'jambuka', deva: 'नीलः जम्बुकः', iast: 'nīlaḥ jambukaḥ',
    meaningRu: 'синий шакал (знаменитый персонаж из «Панчатантры»)',
    meaningEn: 'blue jackal (the famous character from the Pañcatantra)',
    gender: 'm', fill: '#2563EB',
    bareDeva: 'नील जम्बुक', bareIast: 'nīla jambuka',
    /* ज → झ: one consonant from the same varga */
    typoDeva: 'नीलः झम्बुकः', typoIast: 'nīlaḥ jhambukaḥ',
    missingDisplay: 'नीलः जम्बु_ः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'घ'],
    svg: P20_IMG('19-jambuka', 'नीलः जम्बुकः')
  }),
  p20Word({
    id: 'hamsa', deva: 'श्वेतः हंसः', iast: 'śvetaḥ haṁsaḥ',
    meaningRu: 'белый лебедь', meaningEn: 'white swan',
    gender: 'm', fill: '#F8FAFC',
    bareDeva: 'श्वेत हंस', bareIast: 'śveta haṁsa',
    /* स → श: one sibilant; the anusvara remains unchanged */
    typoDeva: 'श्वेतः हंशः', typoIast: 'śvetaḥ haṃśaḥ',
    missingDisplay: 'श्वेतः हं_ः', missingAnswer: 'स',
    missingChoices: ['स', 'श', 'ष', 'ह'],
    svg: P20_IMG('20-hamsa', 'श्वेतः हंसः')
  }),
  p20Word({
    id: 'uluka', deva: 'धूसरः उलूकः', iast: 'dhūsaraḥ ulūkaḥ',
    meaningRu: 'серый филин (серая сова; в санскрите слово ulūka мужского рода)',
    meaningEn: 'grey eagle-owl (grey owl; in Sanskrit ulūka is masculine)',
    gender: 'm', fill: '#64748B',
    bareDeva: 'धूसर उलूक', bareIast: 'dhūsara ulūka',
    /* उ → ओ: one independent vowel */
    typoDeva: 'धूसरः ओलूकः', typoIast: 'dhūsaraḥ olūkaḥ',
    missingDisplay: 'धूसरः उलू_ः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'घ'],
    svg: P20_IMG('21-uluka', 'धूसरः उलूकः')
  }),
  p20Word({
    id: 'haya', deva: 'श्वेतः हयः', iast: 'śvetaḥ hayaḥ',
    meaningRu: 'белый конь', meaningEn: 'white horse',
    gender: 'm', fill: '#F1F5F9',
    bareDeva: 'श्वेत हय', bareIast: 'śveta haya',
    /* ह → ग: one consonant */
    typoDeva: 'श्वेतः गयः', typoIast: 'śvetaḥ gayaḥ',
    missingDisplay: 'श्वेतः ह_ः', missingAnswer: 'य',
    missingChoices: ['य', 'र', 'ल', 'व'],
    svg: P20_IMG('22-haya', 'श्वेतः हयः')
  }),
  p20Word({
    id: 'mushaka', deva: 'धूसरः मूषकः', iast: 'dhūsaraḥ mūṣakaḥ',
    meaningRu: 'серый мышонок (серая мышь / крыса; в санскрите слово mūṣaka мужского рода)',
    meaningEn: 'grey mouse (mouse / rat; in Sanskrit mūṣaka is masculine)',
    gender: 'm', fill: '#94A3B8',
    bareDeva: 'धूसर मूषक', bareIast: 'dhūsara mūṣaka',
    /* ष → श: one sibilant */
    typoDeva: 'धूसरः मूशकः', typoIast: 'dhūsaraḥ mūśakaḥ',
    missingDisplay: 'धूसरः मूष_ः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'घ'],
    svg: P20_IMG('23-mushaka', 'धूसरः मूषकः')
  }),
  p20Word({
    id: 'gaja', deva: 'धूसरः गजः', iast: 'dhūsaraḥ gajaḥ',
    meaningRu: 'серый слон', meaningEn: 'grey elephant',
    gender: 'm', fill: '#6B7280',
    bareDeva: 'धूसर गज', bareIast: 'dhūsara gaja',
    /* ग → घ: one consonant from the same varga */
    typoDeva: 'धूसरः घजः', typoIast: 'dhūsaraḥ ghajaḥ',
    missingDisplay: 'धूसरः ग_ः', missingAnswer: 'ज',
    missingChoices: ['ज', 'झ', 'ड', 'य'],
    svg: P20_IMG('24-gaja', 'धूसरः गजः')
  })
];

/* ============================================================================
   2. POSTER AND PINS
   Eight portrait frames fit the source illustration as a 4 × 2 poster. Every
   thumbnail is the corresponding cropped WebP, just as on the vocabulary card.
   ========================================================================= */
function p20PosterCells() {
  var cells = [], i;
  for (i = 0; i < P20_WORDS.length; i++) {
    var row = Math.floor(i / 4), col = i % 4;
    cells.push({ x: 12 + col * 74, y: 10 + row * 100 });
  }
  return cells;
}
function p20PosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = p20PosterCells();
  P20_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="68" height="90" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="64" height="86">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:64px;height:86px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:64px;max-height:86px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function p20PosterPins() {
  var cells = p20PosterCells();
  return P20_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 34, y: y + 45, tx: x + 34, ty: y + 12 };
  });
}

/* ============================================================================
   3. LESSON REGISTRATION
   ========================================================================= */
SAL.registerLesson({
  key: 'PAN2',
  num: 20,
  titleDeva: 'पञ्चतन्त्रे पशवः — 2',
  titleRu: 'Животные Панчатантра — 2',
  titleEn: 'Animals of the Pañcatantra — 2',
  topicRu: 'восемь фраз «цвет + животное»: ворон, заяц, шакал, лебедь, филин, конь, мышь и слон',
  topicEn: 'eight colour + animal phrases: crow, hare, jackal, swan, eagle-owl, horse, mouse and elephant',
  introRu: 'Двадцатый урок — восемь фраз «цвет + животное» по новой иллюстрации <strong>Панчатантра</strong>. Отдельных животных без цвета нет: <code>कृष्णः वायसः</code> «черный ворон (ворона)», <code>श्वेतः शशकः</code> «белый заяц (кролик)», <code>नीलः जम्बुकः</code> «синий шакал (знаменитый персонаж из «Панчатантры»)», <code>श्वेतः हंसः</code> «белый лебедь», <code>धूसरः उलूकः</code> «серый филин (серая сова; в санскрите слово ulūka мужского рода)», <code>श्वेतः हयः</code> «белый конь», <code>धूसरः मूषकः</code> «серый мышонок (серая мышь / крыса; в санскрите слово mūṣaka мужского рода)» и <code>धूसरः गजः</code> «серый слон». Картинки вырезаны по границам восьми рамок исходной иллюстрации. Цвет стоит впереди и согласуется с существительным: оба слова мужского рода и кончаются на <code>-ः</code>.',
  introEn: 'The twentieth lesson is eight colour + animal phrases from a new <strong>Pañcatantra</strong> illustration. There are no animals on their own: <code>kṛṣṇaḥ vāyasaḥ</code> “black crow (crow)”, <code>śvetaḥ śaśakaḥ</code> “white hare (rabbit)”, <code>nīlaḥ jambukaḥ</code> “blue jackal (the famous character from the Pañcatantra)”, <code>śvetaḥ haṁsaḥ</code> “white swan”, <code>dhūsaraḥ ulūkaḥ</code> “grey eagle-owl (grey owl; in Sanskrit ulūka is masculine)”, <code>śvetaḥ hayaḥ</code> “white horse”, <code>dhūsaraḥ mūṣakaḥ</code> “grey mouse (mouse / rat; in Sanskrit mūṣaka is masculine)” and <code>dhūsaraḥ gajaḥ</code> “grey elephant”. The pictures are separate crops of the eight frames in the supplied illustration. The colour comes first and agrees with the noun: both words are masculine and end in <code>-aḥ</code>.',
  aim: {
    ru: {
      main: 'Ввести и отработать восемь словосочетаний «цвет + животное» мужского рода на материале Панчатантра в контексте описания животных.',
      subs: [
        'Отработать согласование мужского рода -ः у цвета и существительного: कृष्णः वायसः.',
        'Уточнить звуки ṣ / ś, долгие гласные и сочетания согласных в новых словах.',
        'Повторить цвета уроков 3–4 в роли определения, а не отдельного слова.'
      ]
    },
    en: {
      main: 'To introduce and practise eight masculine colour + animal phrases from the Pañcatantra in the context of describing animals.',
      subs: [
        'To drill the masculine ending -aḥ on the colour and the noun: kṛṣṇaḥ vāyasaḥ.',
        'To clarify ṣ / ś, long vowels and consonant clusters in the new words.',
        'To recycle colours from lessons 3–4 in their adjectival role rather than as words on their own.'
      ]
    }
  },
  gestureRu: 'покажите силуэт животного рукой и добавьте жест на его цвет',
  gestureEn: 'draw the animal’s outline in the air and add a gesture for its colour',
  prodTitleRu: 'Живая речь: назовите вслух все {n} фраз',
  prodTitleEn: 'Freer Production: Name All {n} Phrases Aloud',
  words: P20_WORDS,
  decoys: [
    'सिंहः', 'व्याघ्रः', 'अश्वः', 'गर्दभः', 'हस्ती', 'वानरः',
    'सर्पः', 'मण्डूकः', 'मत्स्यः', 'पक्षी', 'शुकः', 'काकः',
    'गरुडः', 'मयूरः', 'कपोतः', 'कुक्कुरः', 'खगः', 'हरित',
    'पीत', 'गौर', 'नारङ्ग', 'जलचरः', 'भूचरः', 'नभचरः',
    'वनचरः', 'पशवः', 'वृक्षः', 'जलम्', 'फलम्', 'गृहम्'
  ],
  extraGames: [
    'hotcards', 'retry', 'echo', 'snowball', 'drip', 'anagram', 'typein', 'sorting',
    'flashcount', 'blindboard',
    'battleship', 'bingo', 'duel', 'describe', 'orderrelay', 'coopmemory', 'tictactoe',
    'wordgrid', 'wordsearch'
  ],
  sortFeatures: [
    { ru: 'Есть звук «क» (ka)', en: 'Contains "क" (ka)',
      test: function (w) { return w.deva.indexOf('क') >= 0; } },
    { ru: 'Есть долгую гласную ऊ', en: 'Contains the long vowel ū',
      test: function (w) { return w.deva.indexOf('ू') >= 0; } },
    { ru: 'Цвет श्वेत (белый)', en: 'The colour श्वेत (white)',
      test: function (w) { return w.deva.indexOf('श्वेत') === 0; } },
    { ru: 'Цвет धूसर (серый)', en: 'The colour धूसर (grey)',
      test: function (w) { return w.deva.indexOf('धूसर') === 0; } },
    { ru: 'Есть звук «ह» (ha)', en: 'Contains "ह" (ha)',
      test: function (w) { return w.deva.indexOf('ह') >= 0; } }
  ],
  steps: [
    { wordIds: ['vayasa', 'shashaka'] },
    { wordIds: ['jambuka', 'hamsa'] },
    { wordIds: ['uluka', 'haya'] },
    { wordIds: ['mushaka', 'gaja'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'panchatantra-more',
        captionRu: 'Восемь животных Панчатантра: цвет и животное вместе',
        captionEn: 'Eight Pañcatantra animals: a colour and an animal together',
        viewBox: '0 0 320 220',
        art: p20PosterArt(),
        pins: p20PosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Птицы', titleEn: 'Birds',
      wordIds: ['vayasa', 'hamsa', 'uluka'] },
    { titleRu: 'Звери суши', titleEn: 'Land animals',
      wordIds: ['shashaka', 'jambuka', 'haya', 'mushaka', 'gaja'] },
    { titleRu: 'Белый цвет', titleEn: 'The colour white',
      wordIds: ['shashaka', 'hamsa', 'haya'] },
    { titleRu: 'Серый цвет', titleEn: 'The colour grey',
      wordIds: ['uluka', 'mushaka', 'gaja'] },
    { titleRu: 'Все восемь фраз', titleEn: 'All eight phrases',
      wordIds: ['vayasa', 'shashaka', 'jambuka', 'hamsa', 'uluka', 'haya', 'mushaka', 'gaja'] }
  ],
  categories: [
    { titleRu: 'Птицы', titleEn: 'Birds',
      wordIds: ['vayasa', 'hamsa', 'uluka'] },
    { titleRu: 'Животные суши', titleEn: 'Land animals',
      wordIds: ['shashaka', 'jambuka', 'haya', 'mushaka', 'gaja'] },
    { titleRu: 'Цвет श्वेत (белый)', titleEn: 'The colour श्वेत (white)',
      wordIds: ['shashaka', 'hamsa', 'haya'] },
    { titleRu: 'Цвет धूसर (серый)', titleEn: 'The colour धूसर (grey)',
      wordIds: ['uluka', 'mushaka', 'gaja'] },
    { titleRu: 'Есть звук «क» (ka)', titleEn: 'Contains "क" (ka)',
      wordIds: ['vayasa', 'shashaka', 'jambuka', 'uluka', 'mushaka'] },
    { titleRu: 'Есть долгую гласную ऊ', titleEn: 'Contains the long vowel ū',
      wordIds: ['uluka', 'mushaka'] },
    { titleRu: 'Есть звук «ह» (ha)', titleEn: 'Contains "ह" (ha)',
      wordIds: ['hamsa', 'haya'] },
    { titleRu: 'Все восемь — мужской род', titleEn: 'All eight are masculine',
      wordIds: ['vayasa', 'shashaka', 'jambuka', 'hamsa', 'uluka', 'haya', 'mushaka', 'gaja'] }
  ]
});
