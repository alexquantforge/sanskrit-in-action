/**
 * LESSON 19 · पञ्चतन्त्रे पशवः · "Animals of the Pañcatantra" (7 phrases)
 * The same PPP lesson as lesson 18, with a new set of seven framed pictures.
 *
 * Each card is one colour + animal phrase. The pictures are separate crops of
 * the user-supplied Pañcatantra picture, cut at the outer edge of each frame;
 * no animal is taken from another frame and no frame is cropped mid-border.
 *
 *   हरितः कुम्भीरः   «зеленый крокодил»
 *   कृष्णः काष्ठकूटः  «черный дятел»
 *   श्यामः पारावतः   «сизый ... голубь»
 *   पीतः सिंहः       «желтый лев»
 *   गौरः मृगः       «золотистый ... олень»
 *   धूसरः मार्जारः   «серый ... кот»
 *   नारङ्गः उष्ट्रः    «оранжевый верблюд»
 *
 * There is no counting in this lesson. Both words are masculine and take -ः.
 * IAST is hidden by default and can be enabled with the 🔤 button.
 * Data file for the generic engine in lesson-engine.js.
 */

/* ============================================================================
   1. АКШАРЫ И КАРТИНКИ
   The chunking rule is the same as in lesson 18: a consonant keeps its matras
   and virama. chunks.join('') === deva is checked by the regression suite.
   ========================================================================= */
var PT_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function ptAksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (PT_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function ptChunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = ptAksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

/* The source is the picture supplied with the request. Each file is a complete
   rectangular crop of one frame, including that frame's own border. */
function PT_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var PT_GAP_CHOICES = [
  { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
  { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
];

/* Keep the data compact without hiding the important fields: the engine needs
   maskedPrefix/maskedHidden, gapDeva/gapIast, syll and the bare stems. All are
   derived from the exact Devanagari/IAST pair, so they cannot drift apart. */
function ptWord(o) {
  var chars = Array.from(o.deva);
  o.ttsText = o.deva;
  o.short = o.deva;
  o.syll = ptChunks(o.deva);
  o.maskedPrefix = chars.slice(0, -2).join('');
  o.maskedHidden = chars.slice(-2).join('');
  o.gapDeva = chars.slice(0, -1).join('') + '_';
  o.gapIast = o.iast.slice(0, -1) + '_';
  o.gapAnswer = 'ः';
  o.gapChoices = PT_GAP_CHOICES.map(function (c) { return { deva: c.deva, iast: c.iast }; });
  return o;
}

var PT_WORDS = [
  ptWord({
    id: 'kumbhira', deva: 'हरितः कुम्भीरः', iast: 'haritaḥ kumbhīraḥ',
    meaningRu: 'зеленый крокодил', meaningEn: 'green crocodile',
    gender: 'm', fill: '#16A34A',
    bareDeva: 'हरित कुम्भीर', bareIast: 'harita kumbhīra',
    /* भ → ब: one consonant from the same varga */
    typoDeva: 'हरितः कुम्बीरः', typoIast: 'haritaḥ kumbīraḥ',
    missingDisplay: 'हरितः कुम्_ीरः', missingAnswer: 'भ',
    missingChoices: ['भ', 'ब', 'म', 'फ'],
    svg: PT_IMG('10-kumbhira', 'हरितः कुम्भीरः')
  }),
  ptWord({
    id: 'kashthakuta', deva: 'कृष्णः काष्ठकूटः', iast: 'kṛṣṇaḥ kāṣṭhakūṭaḥ',
    meaningRu: 'черный дятел', meaningEn: 'black woodpecker',
    gender: 'm', fill: '#14213D',
    bareDeva: 'कृष्ण काष्ठकूट', bareIast: 'kṛṣṇa kāṣṭhakūṭa',
    /* ट → ड: retroflex consonant, one code point */
    typoDeva: 'कृष्णः काष्ठकूडः', typoIast: 'kṛṣṇaḥ kāṣṭhakūḍaḥ',
    missingDisplay: 'कृष्णः काष्ठकू_ः', missingAnswer: 'ट',
    missingChoices: ['ट', 'ड', 'ठ', 'त'],
    svg: PT_IMG('11-kashthakuta', 'कृष्णः काष्ठकूटः')
  }),
  ptWord({
    id: 'paravata', deva: 'श्यामः पारावतः', iast: 'śyāmaḥ pārāvataḥ',
    meaningRu: 'сизый (темный / темно-синий / иссиня-черный) голубь',
    meaningEn: 'dark blue-black pigeon',
    gender: 'm', fill: '#1F3A5F',
    bareDeva: 'श्याम पारावत', bareIast: 'śyāma pārāvata',
    /* त → द: one consonant from the same varga */
    typoDeva: 'श्यामः पारावदः', typoIast: 'śyāmaḥ pārāvadaḥ',
    missingDisplay: 'श्यामः पारा_तः', missingAnswer: 'व',
    missingChoices: ['व', 'ब', 'फ', 'भ'],
    svg: PT_IMG('12-paravata', 'श्यामः पारावतः')
  }),
  ptWord({
    id: 'simha', deva: 'पीतः सिंहः', iast: 'pītaḥ siṁhaḥ',
    meaningRu: 'желтый лев', meaningEn: 'yellow lion',
    gender: 'm', fill: '#EAB308',
    bareDeva: 'पीत सिंह', bareIast: 'pīta siṁha',
    /* remove the anusvara: a one-code-point spelling error, not another word */
    typoDeva: 'पीतः सिहः', typoIast: 'pītaḥ sihaḥ',
    missingDisplay: 'पी_ः सिंहः', missingAnswer: 'त',
    missingChoices: ['त', 'द', 'थ', 'ध'],
    svg: PT_IMG('13-simha', 'पीतः सिंहः')
  }),
  ptWord({
    id: 'mriga', deva: 'गौरः मृगः', iast: 'gauraḥ mṛgaḥ',
    meaningRu: 'золотистый (светлый / палевый / желтовато-белый) олень',
    meaningEn: 'golden (light / tawny / yellowish-white) deer',
    gender: 'm', fill: '#D6A43A',
    bareDeva: 'गौर मृग', bareIast: 'gaura mṛga',
    /* ग → घ: one consonant from the same varga */
    typoDeva: 'गौरः मृघः', typoIast: 'gauraḥ mṛghaḥ',
    missingDisplay: 'गौरः मृ_ः', missingAnswer: 'ग',
    missingChoices: ['ग', 'घ', 'ङ', 'क'],
    svg: PT_IMG('14-mriga', 'गौरः मृगः')
  }),
  ptWord({
    id: 'marjara', deva: 'धूसरः मार्जारः', iast: 'dhūsaraḥ mārjāraḥ',
    meaningRu: 'серый (пыльно-серый) кот', meaningEn: 'grey (dusty-grey) cat',
    gender: 'm', fill: '#94A3B8',
    bareDeva: 'धूसर मार्जार', bareIast: 'dhūsara mārjāra',
    /* final र → ल: a point change near the end of the noun */
    typoDeva: 'धूसरः मार्जालः', typoIast: 'dhūsaraḥ mārjālaḥ',
    missingDisplay: 'धूसरः मार्जा_ः', missingAnswer: 'र',
    missingChoices: ['र', 'ल', 'न', 'व'],
    svg: PT_IMG('15-marjara', 'धूसरः मार्जारः')
  }),
  ptWord({
    id: 'ushtra', deva: 'नारङ्गः उष्ट्रः', iast: 'nāraṅgaḥ uṣṭraḥ',
    meaningRu: 'оранжевый верблюд', meaningEn: 'orange camel',
    gender: 'm', fill: '#F97316',
    bareDeva: 'नारङ्ग उष्ट्र', bareIast: 'nāraṅga uṣṭra',
    /* र → ल in the adjective: one code point, same word */
    typoDeva: 'नालङ्गः उष्ट्रः', typoIast: 'nālaṅgaḥ uṣṭraḥ',
    missingDisplay: 'नारङ्गः उष्ट्_ः', missingAnswer: 'र',
    missingChoices: ['र', 'ल', 'न', 'व'],
    svg: PT_IMG('16-ushtra', 'नारङ्गः उष्ट्रः')
  })
];

/* ============================================================================
   2. POSTER AND PINS
   The layout is deliberately the same as lesson 18: 3 + 3 + 1, with the last
   picture centred. Every thumbnail is the corresponding cropped WebP.
   ========================================================================= */
function ptPosterCells() {
  var cells = [], i;
  for (i = 0; i < PT_WORDS.length; i++) {
    var row = Math.floor(i / 3), col = i % 3;
    var inRow = Math.min(3, PT_WORDS.length - row * 3);
    var shift = (3 - inRow) / 2;
    cells.push({ x: 12 + (col + shift) * 100, y: 10 + row * 68 });
  }
  return cells;
}
function ptPosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = ptPosterCells();
  PT_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="96" height="60" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="92" height="56">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:92px;height:56px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:92px;max-height:56px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function ptPosterPins() {
  var cells = ptPosterCells();
  return PT_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 48, y: y + 30, tx: x + 48, ty: y + 14 };
  });
}

/* ============================================================================
   3. LESSON REGISTRATION
   ========================================================================= */
SAL.registerLesson({
  key: 'PAN',
  num: 19,
  titleDeva: 'पञ्चतन्त्रे पशवः',
  titleRu: 'Животные Панчатантра',
  titleEn: 'Animals of the Pañcatantra',
  topicRu: 'семь фраз «цвет + животное» из Панчатантра: крокодил, дятел, голубь, лев, олень, кот и верблюд',
  topicEn: 'seven colour + animal phrases from the Pañcatantra: crocodile, woodpecker, pigeon, lion, deer, cat and camel',
  introRu: 'Девятнадцатый урок — снова семь фраз «цвет + животное», но теперь из <strong>Панчатантра</strong>. Отдельных животных без цвета нет: <code>हरितः कुम्भीरः</code> «зеленый крокодил», <code>कृष्णः काष्ठकूटः</code> «черный дятел», <code>श्यामः पारावतः</code> «сизый (темный / темно-синий / иссиня-черный) голубь», <code>पीतः सिंहः</code> «желтый лев», <code>गौरः मृगः</code> «золотистый (светлый / палевый / желтовато-белый) олень», <code>धूसरः मार्जारः</code> «серый (пыльно-серый) кот» и <code>नारङ्गः उष्ट्रः</code> «оранжевый верблюд». Картинки вырезаны по границам семи рамок исходной иллюстрации. Цвет стоит впереди и согласуется с существительным: оба слова мужского рода и кончаются на <code>-ः</code>.',
  introEn: 'The nineteenth lesson is seven colour + animal phrases from the <strong>Pañcatantra</strong>. There are no animals on their own: <code>haritaḥ kumbhīraḥ</code> “green crocodile”, <code>kṛṣṇaḥ kāṣṭhakūṭaḥ</code> “black woodpecker”, <code>śyāmaḥ pārāvataḥ</code> “dark blue-black pigeon”, <code>pītaḥ siṁhaḥ</code> “yellow lion”, <code>gauraḥ mṛgaḥ</code> “golden deer”, <code>dhūsaraḥ mārjāraḥ</code> “grey cat” and <code>nāraṅgaḥ uṣṭraḥ</code> “orange camel”. The pictures are separate crops of the seven frames in the supplied illustration. The colour comes first and agrees with the noun: both words are masculine and end in <code>-aḥ</code>.',
  aim: {
    ru: {
      main: 'Ввести и отработать семь словосочетаний «цвет + животное» мужского рода на материале Панчатантра в контексте описания животных.',
      subs: [
        'Отработать согласование мужского рода -ः у цвета и существительного: हरितः कुम्भीरः.',
        'Уточнить звуки ṣ / ś, долгие гласные и сочетания согласных в новых словах.',
        'Повторить цвета уроков 3–4 в роли определения, а не отдельного слова.'
      ]
    },
    en: {
      main: 'To introduce and practise seven masculine colour + animal phrases from the Pañcatantra in the context of describing animals.',
      subs: [
        'To drill the masculine ending -aḥ on the colour and the noun: haritaḥ kumbhīraḥ.',
        'To clarify ṣ / ś, long vowels and consonant clusters in the new words.',
        'To recycle colours from lessons 3–4 in their adjectival role rather than as words on their own.'
      ]
    }
  },
  gestureRu: 'покажите силуэт животного рукой и добавьте жест на его цвет',
  gestureEn: 'draw the animal’s outline in the air and add a gesture for its colour',
  prodTitleRu: 'Живая речь: назовите вслух все {n} фраз',
  prodTitleEn: 'Freer Production: Name All {n} Phrases Aloud',
  words: PT_WORDS,
  decoys: [
    'सिंहः', 'व्याघ्रः', 'अश्वः', 'गर्दभः', 'हस्ती', 'वानरः',
    'मूषकः', 'सर्पः', 'मण्डूकः', 'मत्स्यः', 'पक्षी', 'शुकः',
    'काकः', 'गरुडः', 'मयूरः', 'कपोतः', 'कुक्कुरः', 'खगः',
    'हरित', 'कृष्ण', 'श्याम', 'पीत', 'गौर', 'धूसर', 'नारङ्ग',
    'जलचरः', 'भूचरः', 'नभचरः', 'वनचरः', 'पशवः'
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
    { ru: 'Есть звук «म» (ma)', en: 'Contains "म" (ma)',
      test: function (w) { return w.deva.indexOf('म') >= 0; } },
    { ru: 'Цвет हरित (зелёный)', en: 'The colour हरित (green)',
      test: function (w) { return w.deva.indexOf('हरित') === 0; } },
    { ru: 'Есть долгую гласную ऊ', en: 'Contains the long vowel ū',
      test: function (w) { return w.deva.indexOf('ू') >= 0; } },
    { ru: 'Есть звук «र» (ra)', en: 'Contains "र" (ra)',
      test: function (w) { return w.deva.indexOf('र') >= 0; } }
  ],
  steps: [
    { wordIds: ['kumbhira', 'kashthakuta'] },
    { wordIds: ['paravata'] },
    { wordIds: ['simha', 'mriga'] },
    { wordIds: ['marjara'] },
    { wordIds: ['ushtra'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'panchatantra',
        captionRu: 'Семь животных Панчатантра: цвет и животное вместе',
        captionEn: 'Seven Pañcatantra animals: a colour and an animal together',
        viewBox: '0 0 320 220',
        art: ptPosterArt(),
        pins: ptPosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Звери суши', titleEn: 'Land animals',
      wordIds: ['simha', 'mriga', 'marjara', 'ushtra'] },
    { titleRu: 'Птицы', titleEn: 'Birds', wordIds: ['kashthakuta', 'paravata'] },
    { titleRu: 'Зелёный и чёрный', titleEn: 'Green and black',
      wordIds: ['kumbhira', 'kashthakuta'] },
    { titleRu: 'Тёмный и серый', titleEn: 'Dark and grey',
      wordIds: ['paravata', 'marjara'] },
    { titleRu: 'Все семь фраз', titleEn: 'All seven phrases',
      wordIds: ['kumbhira', 'kashthakuta', 'paravata', 'simha', 'mriga', 'marjara', 'ushtra'] }
  ],
  categories: [
    { titleRu: 'Животные суши', titleEn: 'Land animals',
      wordIds: ['simha', 'mriga', 'marjara', 'ushtra'] },
    { titleRu: 'Птицы', titleEn: 'Birds', wordIds: ['kashthakuta', 'paravata'] },
    { titleRu: 'Зелёный и чёрный', titleEn: 'Green and black',
      wordIds: ['kumbhira', 'kashthakuta'] },
    { titleRu: 'Тёмный и серый', titleEn: 'Dark and grey',
      wordIds: ['paravata', 'marjara'] },
    { titleRu: 'Оранжевый и серый', titleEn: 'Orange and grey',
      wordIds: ['ushtra', 'marjara'] },
    { titleRu: 'Есть звук «र» (ra)', titleEn: 'Contains "र" (ra)',
      wordIds: ['kumbhira', 'paravata', 'mriga', 'marjara', 'ushtra'] },
    { titleRu: 'Есть звук «म» (ma)', titleEn: 'Contains "म" (ma)',
      wordIds: ['kumbhira', 'paravata', 'mriga', 'marjara'] },
    { titleRu: 'Все семь — мужской род', titleEn: 'All seven are masculine',
      wordIds: ['kumbhira', 'kashthakuta', 'paravata', 'simha', 'mriga', 'marjara', 'ushtra'] }
  ]
});
