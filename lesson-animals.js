/**
 * LESSON 18 · रङ्गिनः पशवः · "Coloured Beasts of the Bhāgavata" (7 фраз)
 * Cambridge CELTA / Direct Method PPP: Presentation → Practice → Production.
 *
 * Урок стоит сразу после «Десятков 60–100» (урок 17) и не вводит ни новых
 * чисел, ни новых цветов: всё это уже знакомо, поэтому работает как
 * спиральное повторение — каждое слово урока это фраза «цвет + животное»,
 * где цвет прилагательное из уроков 3–4, а животное из «Бхагавата-ваны».
 *
 *   कपिशः वृषभः   «бурый бык»          धूसरः खरः      «серый осёл»
 *   श्वेतः बकः     «белая цапля»        हरितः अजगरः    «зелёный удав»
 *   हरितः कृकलासः  «зелёный хамелеон»   पीतः कच्छपः    «жёлтая черепаха»
 *   रक्तः कुलीरः   «красный краб»
 *
 * Отдельных животных без цвета в уроке нет — только эти семь фраз.
 * Прилагательное стоит впереди и принимает мужское окончание -ः, как и
 * существительное: कपिशः वृषभः.
 *
 * Картинки — готовые рисунки из img/ (webp 512×512), а не SVG из кода.
 *
 * IAST скрыт по умолчанию и включается кнопкой 🔤.
 * Data file for the generic engine in lesson-engine.js.
 */

/* ============================================================================
   1. РАЗБИЕНИЕ НА АКШАРЫ
   То же правило, что в уроках 11–12: akṣara = согласная + её матры,
   вирама приклеивается к предыдущей. chunks.join('') === deva проверяет регресс.
   ========================================================================= */
var AN_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function anAksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (AN_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function anChunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = anAksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

/* ============================================================================
   2. СЛОВА
   Семь фраз «цвет + животное». Цвета взяты из уроков 3–4 и не повторяются
   внутри урока: कपिश (бурый), धूसर (серый), श्वेत (белый), हरित (зелёный,
   дважды — на удаве и на хамелеоне), पीत (жёлтый), रक्त (красный).
   Согласование — мужской род, -ः на конце у обоих слов фразы.
   ========================================================================= */
/* Готовая картинка из папки img/ (webp 512×512, кремовый фон #FFFBEB).
   Движок вставляет значение как HTML, поэтому это обычный <img>;
   размер задаёт .vocab-svg-box, картинка масштабируется вместе с ним. */
function AN_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var AN_WORDS = [
  {
    id: 'kapishavrishabha', deva: 'कपिशः वृषभः', iast: 'kapiśaḥ vṛṣabhaḥ', ttsText: 'कपिशः वृषभः',
    short: 'कपिशः वृषभः', meaningRu: 'бурый бык', meaningEn: 'brown bull',
    gender: 'm', fill: '#8B5E3C',
    bareDeva: 'कपिश वृषभ', bareIast: 'kapiśa vṛṣabha',
    syll: anChunks('कपिशः वृषभः'),
    /* ष → श: та же группа шипящих, длина слова не меняется */
    typoDeva: 'कपिशः वृशभः', typoIast: 'kapiśaḥ vṛśabhaḥ',
    maskedPrefix: 'कपिशः वृष', maskedHidden: 'भः',
    gapDeva: 'कपिशः वृषभ_', gapIast: 'kapiśaḥ vṛṣabha_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'कपिशः वृ_भः', missingAnswer: 'ष',
    missingChoices: ['ष', 'श', 'स', 'ठ'],
    svg: AN_IMG('01-vrishabha', 'कपिशः वृषभः')
  },
  {
    id: 'dhusarakara', deva: 'धूसरः खरः', iast: 'dhūsaraḥ kharaḥ', ttsText: 'धूसरः खरः',
    short: 'धूसरः खरः', meaningRu: 'серый осёл', meaningEn: 'grey donkey',
    gender: 'm', fill: '#94A3B8',
    bareDeva: 'धूसर खर', bareIast: 'dhūsara khara',
    syll: anChunks('धूसरः खरः'),
    /* ख → घ: одна варга क / ख / ग / घ */
    typoDeva: 'धूसरः घरः', typoIast: 'dhūsaraḥ gharaḥ',
    maskedPrefix: 'धूसरः ख', maskedHidden: 'रः',
    gapDeva: 'धूसरः खर_', gapIast: 'dhūsaraḥ khara_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'धूसरः _रः', missingAnswer: 'ख',
    missingChoices: ['ख', 'क', 'ग', 'घ'],
    svg: AN_IMG('02-khara', 'धूसरः खरः')
  },
  {
    id: 'shvetabaka', deva: 'श्वेतः बकः', iast: 'śvetaḥ bakaḥ', ttsText: 'श्वेतः बकः',
    short: 'श्वेतः बकः', meaningRu: 'белая цапля', meaningEn: 'white heron',
    gender: 'm', fill: '#E2E8F0',
    bareDeva: 'श्वेत बक', bareIast: 'śveta baka',
    syll: anChunks('श्वेतः बकः'),
    /* ब → भ: одна варга प / फ / ब / भ / म */
    typoDeva: 'श्वेतः भकः', typoIast: 'śvetaḥ bhakaḥ',
    maskedPrefix: 'श्वेतः ब', maskedHidden: 'कः',
    gapDeva: 'श्वेतः बक_', gapIast: 'śvetaḥ baka_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'श्वेतः _कः', missingAnswer: 'ब',
    missingChoices: ['ब', 'भ', 'प', 'व'],
    svg: AN_IMG('03-baka', 'श्वेतः बकः')
  },
  {
    id: 'haritajagara', deva: 'हरितः अजगरः', iast: 'haritaḥ ajagaraḥ', ttsText: 'हरितः अजगरः',
    short: 'हरितः अजगरः', meaningRu: 'зелёный удав', meaningEn: 'green python',
    gender: 'm', fill: '#4D7C0F',
    bareDeva: 'हरित अजगर', bareIast: 'harita ajagara',
    syll: anChunks('हरितः अजगरः'),
    /* ज → झ: одна варга च / छ / ज / झ / ञ */
    typoDeva: 'हरितः अजझरः', typoIast: 'haritaḥ ajajharaḥ',
    maskedPrefix: 'हरितः अजग', maskedHidden: 'रः',
    gapDeva: 'हरितः अजगर_', gapIast: 'haritaḥ ajagara_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'हरितः अजग_ः', missingAnswer: 'र',
    missingChoices: ['र', 'ल', 'व', 'न'],
    svg: AN_IMG('04-ajagara', 'हरितः अजगरः')
  },
  {
    id: 'haritakrkalasa', deva: 'हरितः कृकलासः', iast: 'haritaḥ kṛkalāsaḥ', ttsText: 'हरितः कृकलासः',
    short: 'हरितः कृकलासः', meaningRu: 'зелёный хамелеон', meaningEn: 'green chameleon',
    gender: 'm', fill: '#65A30D',
    bareDeva: 'हरित कृकलास', bareIast: 'harita kṛkalāsa',
    syll: anChunks('हरितः कृकलासः'),
    /* स → ष: шипящие */
    typoDeva: 'हरितः कृकलाषः', typoIast: 'haritaḥ kṛkalāṣaḥ',
    maskedPrefix: 'हरितः कृकला', maskedHidden: 'सः',
    gapDeva: 'हरितः कृकलास_', gapIast: 'haritaḥ kṛkalāsa_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'हरितः कृक_ासः', missingAnswer: 'ल',
    missingChoices: ['ल', 'र', 'न', 'व'],
    svg: AN_IMG('05-krkalasa', 'हरितः कृकलासः')
  },
  {
    id: 'pitakacchapa', deva: 'पीतः कच्छपः', iast: 'pītaḥ kacchapaḥ', ttsText: 'पीतः कच्छपः',
    short: 'पीतः कच्छपः', meaningRu: 'жёлтая черепаха', meaningEn: 'yellow tortoise',
    gender: 'm', fill: '#EAB308',
    bareDeva: 'पीत कच्छप', bareIast: 'pīta kacchapa',
    syll: anChunks('पीतः कच्छपः'),
    /* छ → च: одна варга च / छ / ज / झ / ञ */
    typoDeva: 'पीतः कच्चपः', typoIast: 'pītaḥ kaccapaḥ',
    maskedPrefix: 'पीतः कच्छ', maskedHidden: 'पः',
    gapDeva: 'पीतः कच्छप_', gapIast: 'pītaḥ kacchapa_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'पीतः कच्_पः', missingAnswer: 'छ',
    missingChoices: ['छ', 'च', 'श', 'ष'],
    svg: AN_IMG('09-pita-kacchapa', 'पीतः कच्छपः')
  },
  {
    id: 'raktakulira', deva: 'रक्तः कुलीरः', iast: 'raktaḥ kulīraḥ', ttsText: 'रक्तः कुलीरः',
    short: 'रक्तः कुलीरः', meaningRu: 'красный краб', meaningEn: 'red crab',
    gender: 'm', fill: '#DC2626',
    bareDeva: 'रक्त कुलीर', bareIast: 'rakta kulīra',
    syll: anChunks('रक्तः कुलीरः'),
    /* ी → ि: долгота — самая частая ошибка, но слово не меняет длину */
    typoDeva: 'रक्तः कुलिरः', typoIast: 'raktaḥ kuliraḥ',
    maskedPrefix: 'रक्तः कुली', maskedHidden: 'रः',
    gapDeva: 'रक्तः कुलीर_', gapIast: 'raktaḥ kulīra_', gapAnswer: 'ः',
    gapChoices: [
      { deva: 'ः', iast: 'ḥ' }, { deva: 'म्', iast: 'm' },
      { deva: 'ा', iast: 'ā' }, { deva: 'ौ', iast: 'au' }
    ],
    missingDisplay: 'रक्तः कु_ीरः', missingAnswer: 'ल',
    missingChoices: ['ल', 'र', 'न', 'व'],
    svg: AN_IMG('08-rakta-kulira', 'रक्तः कुलीरः')
  }
];

/* ============================================================================
   3. ПОСТЕР И ЕГО МЕТКИ
   Семь ячеек: 3 + 3 + 1, чтобы крупная картинка читалась. Внутри — те же
   файлы из img/, что и в карточках, поэтому подпись и рисунок всегда совпадают.
   ========================================================================= */
/* Раскладка ячеек: 3 + 3 + 1. Последняя, седьмая, стоит по центру нижнего
   ряда, а не прижата влево — иначе плакат выглядит обрезанным. */
function anPosterCells() {
  var cells = [], i;
  for (i = 0; i < AN_WORDS.length; i++) {
    var row = Math.floor(i / 3), col = i % 3;
    var inRow = Math.min(3, AN_WORDS.length - row * 3);
    var shift = (3 - inRow) / 2;        /* одинокая ячейка сдвигается на полклетки */
    cells.push({ x: 12 + (col + shift) * 100, y: 10 + row * 68 });
  }
  return cells;
}
function anPosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = anPosterCells();
  AN_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="96" height="60" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="92" height="56">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:92px;height:56px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:92px;max-height:56px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function anPosterPins() {
  var cells = anPosterCells();
  return AN_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 48, y: y + 30, tx: x + 48, ty: y + 14 };
  });
}

/* ============================================================================
   4. ПРОВЕРКИ, КОТОРЫЕ ДЕЛАЮТ ДАННЫЕ БЕЗОПАСНЫМИ
   Фразы собираются по одной схеме: цвет + животное. Оба слова мужского рода,
   значит оба кончаются на -ः, и «Пропуски» спрашивают именно -ः. Внутри
   урока ни одна фраза не повторяется, цвета не дублируются (кроме हरित —
   он единственный, кто подходит и удаву, и хамелеону по картинке).
   ========================================================================= */
var AN_COLOURS = ['कपिश', 'धूसर', 'श्वेत', 'हरित', 'पीत', 'रक्त'];
var AN_ANIMALS = ['वृषभ', 'खर', 'बक', 'अजगर', 'कृकलास', 'कच्छप', 'कुलीर'];

/* ============================================================================
   5. УРОК
   ========================================================================= */
SAL.registerLesson({
  key: 'LAN',
  num: 18,
  titleDeva: 'रङ्गिनः पशवः',
  titleRu: 'Цветные животные Бхагаватам',
  titleEn: 'Coloured Beasts of the Bhāgavata',
  topicRu: 'семь фраз «цвет + животное»: бурый бык, серый осёл, белая цапля, зелёный удав, зелёный хамелеон, жёлтая черепаха, красный краб',
  topicEn: 'seven colour + animal phrases: brown bull, grey donkey, white heron, green python, green chameleon, yellow tortoise, red crab',
  introRu: 'Восемнадцатый урок — семь фраз из «Шримад-Бхагаватам» (5-я песнь, Бхагавата-вана). Отдельных животных здесь нет: каждое слово урока — это цвет и животное вместе, <code>कपिशः वृषभः</code> «бурый бык», <code>धूसरः खरः</code> «серый осёл», <code>श्वेतः बकः</code> «белая цапля», <code>हरितः अजगरः</code> «зелёный удав», <code>हरितः कृकलासः</code> «зелёный хамелеон», <code>पीतः कच्छपः</code> «жёлтая черепаха» и <code>रक्तः कुलीरः</code> «красный краб». Цвета знакомы по урокам 3–4, но работают как определение: прилагательное стоит впереди и принимает мужское окончание <code>-ः</code>, как и существительное.',
  introEn: 'The eighteenth lesson is seven phrases from the Śrīmad Bhāgavatam (Fifth Canto, Bhāgavata-vana). There are no animals on their own here: every word of the lesson is a colour and an animal together — <code>kapiśaḥ vṛṣabhaḥ</code> “brown bull”, <code>dhūsaraḥ kharaḥ</code> “grey donkey”, <code>śvetaḥ bakaḥ</code> “white heron”, <code>haritaḥ ajagaraḥ</code> “green python”, <code>haritaḥ kṛkalāsaḥ</code> “green chameleon”, <code>pītaḥ kacchapaḥ</code> “yellow tortoise” and <code>raktaḥ kulīraḥ</code> “red crab”. The colours come from lessons 3–4, but here they work as attributes: the adjective comes first and takes the masculine ending <code>-aḥ</code>, just like the noun.',
  aim: {
    ru: {
      main: 'Ввести и отработать семь словосочетаний «цвет + животное» мужского рода в контексте описания животных.',
      subs: [
        'Отработать окончание мужского рода -ः у существительного и у согласуемого прилагательного: कपिशः वृषभः.',
        'Уточнить звуки ṣ / ś в वृषभः, कच्छपः и छ в कच्छपः, कृकलासः.',
        'Повторить шесть цветов уроков 3–4 в роли определения, а не отдельного слова.'
      ]
    },
    en: {
      main: 'To introduce and practise seven masculine colour + animal phrases in the context of describing animals.',
      subs: [
        'To drill the masculine ending -aḥ on the noun and on the agreeing adjective: kapiśaḥ vṛṣabhaḥ.',
        'To clarify ṣ / ś in vṛṣabhaḥ, kacchapaḥ and the cluster cch in kacchapaḥ, kṛkalāsaḥ.',
        'To recycle six colours of lessons 3–4 in their adjectival role rather than as words on their own.'
      ]
    }
  },
  gestureRu: 'покажите рукой силуэт животного: рога, уши, длинную шею или клешни — и добавьте жест на цвет',
  gestureEn: 'draw the animal’s outline in the air — horns, ears, a long neck or claws — and add a gesture for the colour',
  prodTitleRu: 'Живая речь: назовите вслух все {n} фраз',
  prodTitleEn: 'Freer Production: Name All {n} Phrases Aloud',
  words: AN_WORDS,
  /* настоящий санскрит, но в этом уроке его нет — для поля 10 × 10 */
  decoys: [
    'हस्ती', 'सिंहः', 'व्याघ्रः', 'मृगः', 'अश्वः', 'गर्दभः',
    'मूषकः', 'सर्पः', 'मण्डूकः', 'मत्स्यः', 'पक्षी', 'शुकः',
    'काकः', 'गरुडः', 'वानरः', 'भल्लूकः', 'उष्ट्रः', 'महिषः',
    'अजा', 'गौः', 'सूकरः', 'शशः', 'कपोतः', 'मयूरः',
    'वृक्षः', 'जलम्', 'फलम्', 'गृहम्', 'पुस्तकम्', 'नयनम्',
    'पादः', 'हस्तः', 'शीर्षम्', 'कर्णः', 'मुखम्', 'ललाटम्'
  ],
  /* extra practice games from games-extra.js (solo, then pair, then the grids) */
  extraGames: [
    'hotcards', 'retry', 'echo', 'snowball', 'drip', 'anagram', 'typein', 'sorting',
    'flashcount', 'blindboard',
    'battleship', 'bingo', 'duel', 'describe', 'orderrelay', 'coopmemory', 'tictactoe',
    'wordgrid', 'wordsearch'
  ],
  /* the sorting game asks about the shape of the word */
  sortFeatures: [
    { ru: 'Есть звук «क» (ka)', en: 'Contains "क" (ka)',
      test: function (w) { return w.deva.indexOf('क') >= 0; } },
    { ru: 'Есть шипящая (श / ष / स)', en: 'Has a sibilant (श / ष / स)',
      test: function (w) { return /[शषस]/.test(w.deva); } },
    { ru: 'Цвет हरित (зелёный)', en: 'The colour हरित (green)',
      test: function (w) { return w.deva.indexOf('हरित') === 0; } },
    { ru: 'Окончание -ः у обоих слов', en: 'Both words end in -aḥ',
      test: function (w) { return w.deva.split(' ').every(function (p) { return /ः$/.test(p); }); } },
    { ru: 'Самая длинная фраза', en: 'The longest phrase',
      test: function (w) { return w.deva.length >= 15; } }
  ],
  steps: [
    { wordIds: ['kapishavrishabha', 'dhusarakara'] },
    { wordIds: ['shvetabaka'] },
    { wordIds: ['haritajagara', 'haritakrkalasa'] },
    { wordIds: ['pitakacchapa'] },
    { wordIds: ['raktakulira'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'beasts',
        captionRu: 'Семь фраз: цвет и животное вместе',
        captionEn: 'Seven Phrases: a Colour and an Animal Together',
        viewBox: '0 0 320 220',
        art: anPosterArt(),
        pins: anPosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Звери', titleEn: 'Beasts',
      wordIds: ['kapishavrishabha', 'dhusarakara'] },
    { titleRu: 'Птицы и пресмыкающиеся', titleEn: 'Birds and Crawlers',
      wordIds: ['shvetabaka', 'haritajagara', 'haritakrkalasa', 'pitakacchapa'] },
    { titleRu: 'Живёт в воде и у воды', titleEn: 'Water and Shore',
      wordIds: ['raktakulira', 'pitakacchapa', 'shvetabaka'] },
    { titleRu: 'Цвет हरित (зелёный)', titleEn: 'The Colour हरित (Green)',
      wordIds: ['haritajagara', 'haritakrkalasa'] },
    { titleRu: 'Цвет впереди, окончание -ः', titleEn: 'Colour First, Ending -aḥ',
      wordIds: ['kapishavrishabha', 'dhusarakara', 'shvetabaka', 'haritajagara',
        'haritakrkalasa', 'pitakacchapa', 'raktakulira'] }
  ],
  categories: [
    { titleRu: 'Длинное тело', titleEn: 'A Long Body',
      wordIds: ['haritajagara', 'haritakrkalasa'] },
    { titleRu: 'В панцире', titleEn: 'In a Shell',
      hintRu: 'कच्छपः и कुलीरः носят твёрдый покров, बकः — нет.',
      hintEn: 'kacchapaḥ and kulīraḥ wear a hard covering; bakaḥ does not.',
      wordIds: ['pitakacchapa', 'raktakulira'] },
    { titleRu: 'Крылья', titleEn: 'Wings',
      wordIds: ['shvetabaka', 'haritakrkalasa'] },
    { titleRu: 'Цвет हरित', titleEn: 'The Colour हरित',
      wordIds: ['haritajagara', 'haritakrkalasa'] },
    { titleRu: 'Цвет тёплый: бурый, жёлтый, красный', titleEn: 'Warm Colours: Brown, Yellow, Red',
      wordIds: ['kapishavrishabha', 'pitakacchapa', 'raktakulira'] },
    { titleRu: 'Цвет холодный: серый, белый', titleEn: 'Cool Colours: Grey, White',
      wordIds: ['dhusarakara', 'shvetabaka'] },
    { titleRu: 'Самое короткое и самое длинное', titleEn: 'Shortest and Longest',
      hintRu: 'धूसरः खरः — 10 знаков, हरितः कृकलासः — 15.',
      hintEn: 'dhūsaraḥ kharaḥ is 10 characters, haritaḥ kṛkalāsaḥ is 15.',
      wordIds: ['dhusarakara', 'haritakrkalasa'] },
    { titleRu: 'Все семь — мужской род', titleEn: 'All Seven Are Masculine',
      wordIds: ['kapishavrishabha', 'dhusarakara', 'shvetabaka', 'haritajagara',
        'haritakrkalasa', 'pitakacchapa', 'raktakulira'] }
  ]
});
