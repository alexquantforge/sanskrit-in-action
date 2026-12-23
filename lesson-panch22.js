/**
 * LESSON 22 · फलानि — 4 · "Fruits of the Pañcatantra"
 *
 * Eight two-word colour + fruit phrases from the supplied four-by-two
 * illustration. The Devanagari and IAST forms below are the supplied forms,
 * in their original order, with one ordinary space between the two words.
 * There is no sandhi and no verb in any phrase. No phrase-meaning fields are
 * stored or rendered; the pictures carry the meaning instead.
 *
 * The eight WebP files are complete frame crops, including each frame border.
 */

/* Keep matras and viramas attached to their consonants. The trailing space is
   part of the last chunk of the first word, so syll.join('') is the exact
   supplied phrase, including its single space. */
var P22_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function p22Aksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (P22_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function p22Chunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = p22Aksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

function P22_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var P22_ENDINGS = [
  { deva: 'म्', iast: 'm' },
  { deva: 'ः', iast: 'ḥ' },
  { deva: 'ं', iast: 'ṃ' },
  { deva: 'ा', iast: 'ā' }
];
var P22_VOWEL_SIGNS = ['ा', 'ि', 'ी', 'ु', 'ृ', 'ौ'];

function p22MissingChoices(answer) {
  var out = [answer];
  P22_VOWEL_SIGNS.forEach(function (c) {
    if (out.length < 4 && c !== answer && out.indexOf(c) < 0) out.push(c);
  });
  return out;
}

/* All practice fields are derived from the same two supplied words. The
   covered part and the gap are the final neuter ending; the spelling game
   hides one vowel sign. No additional phrase or verb form is introduced. */
function p22Word(o) {
  var chars = Array.from(o.deva);
  if (o.deva.split(' ').length !== 2 || o.iast.split(' ').length !== 2) {
    throw new Error('Lesson 22 phrase must contain exactly two words: ' + o.deva);
  }
  if (chars.slice(-2).join('') !== 'म्') {
    throw new Error('Lesson 22 phrase must end in -म्: ' + o.deva);
  }
  o.ttsText = o.deva;
  o.short = o.deva;
  o.syll = p22Chunks(o.deva);
  o.maskedPrefix = chars.slice(0, -2).join('');
  o.maskedHidden = chars.slice(-2).join('');
  o.gapDeva = chars.slice(0, -2).join('') + '_';
  o.gapIast = o.iast.slice(0, -1) + '_';
  o.gapAnswer = 'म्';
  o.gapChoices = P22_ENDINGS.map(function (c) { return { deva: c.deva, iast: c.iast }; });
  o.missingDisplay = o.deva.replace(o.missingFrom, '_');
  o.missingAnswer = o.missingFrom;
  o.missingChoices = p22MissingChoices(o.missingFrom);
  if (o.missingDisplay.replace('_', o.missingAnswer) !== o.deva) {
    throw new Error('Lesson 22 spelling field does not reconstruct the phrase: ' + o.deva);
  }
  return o;
}

var P22_WORDS = [
  p22Word({
    id: 'amram', deva: 'गौरम् आम्रम्', iast: 'gauram āmram',
    missingFrom: 'ौ',
    typoDeva: 'घौरम् आम्रम्', typoIast: 'ghauram āmram',
    svg: P22_IMG('33-amram', 'गौरम् आम्रम्')
  }),
  p22Word({
    id: 'kadaliphalam', deva: 'पीतम् कदलीफलम्', iast: 'pītam kadalīphalam',
    missingFrom: 'ी',
    typoDeva: 'फीतम् कदलीफलम्', typoIast: 'phītam kadalīphalam',
    svg: P22_IMG('34-kadaliphalam', 'पीतम् कदलीफलम्')
  }),
  p22Word({
    id: 'narikelam', deva: 'कपिशम् नारिकेलम्', iast: 'kapiśam nārikelam',
    missingFrom: 'ि',
    typoDeva: 'खपिशम् नारिकेलम्', typoIast: 'khapiśam nārikelam',
    svg: P22_IMG('35-narikelam', 'कपिशम् नारिकेलम्')
  }),
  p22Word({
    id: 'dadimam', deva: 'रक्तम् दाडिमम्', iast: 'raktam dāḍimam',
    missingFrom: 'ा',
    typoDeva: 'लक्तम् दाडिमम्', typoIast: 'laktam dāḍimam',
    svg: P22_IMG('36-dadimam', 'रक्तम् दाडिमम्')
  }),
  p22Word({
    id: 'draksaphalam', deva: 'हरितम् द्राक्षाफलम्', iast: 'haritam drākṣāphalam',
    missingFrom: 'ि',
    typoDeva: 'गरितम् द्राक्षाफलम्', typoIast: 'garitam drākṣāphalam',
    svg: P22_IMG('37-draksaphalam', 'हरितम् द्राक्षाफलम्')
  }),
  p22Word({
    id: 'kharjuram', deva: 'कृष्णम् खर्जूरम्', iast: 'kṛṣṇam kharjūram',
    missingFrom: 'ृ',
    typoDeva: 'कृष्णम् गर्जूरम्', typoIast: 'kṛṣṇam garjūram',
    svg: P22_IMG('38-kharjuram', 'कृष्णम् खर्जूरम्')
  }),
  p22Word({
    id: 'narangaphalam', deva: 'नारङ्गम् नारङ्गफलम्', iast: 'nāraṅgam nāraṅgaphalam',
    missingFrom: 'ा',
    typoDeva: 'मारङ्गम् नारङ्गफलम्', typoIast: 'māraṅgam nāraṅgaphalam',
    svg: P22_IMG('39-narangaphalam', 'नारङ्गम् नारङ्गफलम्')
  }),
  p22Word({
    id: 'jambiram', deva: 'पीतम् जम्बीरम्', iast: 'pītam jambīram',
    missingFrom: 'ी',
    typoDeva: 'पीतम् झम्बीरम्', typoIast: 'pītam jhambīram',
    svg: P22_IMG('40-jambiram', 'पीतम् जम्बीरम्')
  })
];

/* The poster uses the same four-by-two arrangement as the source picture. */
function p22PosterCells() {
  var cells = [], i;
  for (i = 0; i < P22_WORDS.length; i++) {
    var row = Math.floor(i / 4), col = i % 4;
    cells.push({ x: 12 + col * 74, y: 10 + row * 100 });
  }
  return cells;
}
function p22PosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = p22PosterCells();
  P22_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="68" height="90" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="64" height="86">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:64px;height:86px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:64px;max-height:86px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function p22PosterPins() {
  var cells = p22PosterCells();
  return P22_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 34, y: y + 45, tx: x + 34, ty: y + 12 };
  });
}

var P22_ALL_IDS = P22_WORDS.map(function (w) { return w.id; });

/* Use one predicate for both the sorting questions and the category boxes.
   In particular, long ā occurs both as independent आ and as the matra ा;
   looking only at the matra would incorrectly omit गौरम् आम्रम्. */
function p22IdsFor(test) {
  return P22_WORDS.filter(test).map(function (w) { return w.id; });
}
function p22HasKa(w) { return w.deva.indexOf('क') >= 0; }
function p22HasLongA(w) { return w.iast.indexOf('ā') >= 0; }
function p22HasLa(w) { return w.deva.indexOf('ल') >= 0; }
function p22HasRa(w) { return w.deva.indexOf('र') >= 0; }
function p22HasSsa(w) { return w.deva.indexOf('ष') >= 0; }

SAL.registerLesson({
  key: 'PAN4',
  num: 22,
  titleDeva: 'फलानि — 4',
  titleRu: 'Фрукты Панчатантра — 4',
  titleEn: 'Fruits of the Pañcatantra — 4',
  topicRu: 'восемь двусловных фраз «цвет + фрукт» без сандхи и глаголов',
  topicEn: 'eight two-word colour + fruit phrases, without sandhi or verbs',
  introRu: 'Двадцать второй урок — восемь двусловных фраз по иллюстрации <strong>Панчатантра</strong>. В каждой фразе ровно два слова: цвет и фрукт. Сандхи нет, глаголов нет. Произносите каждую фразу целиком, сохраняя пробел между словами. Картинки вырезаны по границам восьми рамок исходной иллюстрации.',
  introEn: 'The twenty-second lesson has eight two-word phrases from a <strong>Pañcatantra</strong> illustration. Each phrase has exactly two words: a colour and a fruit. There is no sandhi and no verb. Say each phrase in full, keeping the space between the words. The pictures are separate crops of the eight frames in the supplied illustration.',
  aim: {
    ru: {
      main: 'Ввести и отработать восемь двусловных фраз «цвет + фрукт» на иллюстрации Панчатантра, сохраняя исходные формы без сандхи.',
      subs: [
        'Вспоминать обе части фразы, не склеивая слова.',
        'Проверять написание долгих гласных и согласных.',
        'Не добавлять глагол и не менять порядок слов.'
      ]
    },
    en: {
      main: 'To introduce and practise eight two-word colour + fruit phrases in the context of the Pañcatantra illustration while preserving the supplied forms without sandhi.',
      subs: [
        'To recall both parts of a phrase without joining the words.',
        'To check the spelling of long vowels and consonants.',
        'To avoid adding a verb or changing the word order.'
      ]
    }
  },
  gestureRu: 'покажите фрукт рукой',
  gestureEn: 'show the fruit with your hand',
  prodTitleRu: 'Живая речь: назовите вслух все {n} фраз',
  prodTitleEn: 'Freer Production: Name All {n} Phrases Aloud',
  words: P22_WORDS,
  /* Real Sanskrit fruit words for the word-grid near-misses; these are not
     additional vocabulary cards and have no translation fields. */
  decoys: [
    'अमरूद', 'सेब', 'अंगूर', 'अनार', 'पीच', 'नाशपाती',
    'केला', 'नींबू', 'तरबूज', 'खर्बूजा', 'चेरी', 'आड़ू'
  ],
  extraGames: [
    'hotcards', 'retry', 'echo', 'snowball', 'drip', 'anagram', 'typein', 'sorting',
    'flashcount', 'blindboard',
    'battleship', 'bingo', 'duel', 'describe', 'orderrelay', 'coopmemory', 'tictactoe',
    'wordgrid', 'wordsearch'
  ],
  sortFeatures: [
    { ru: 'Есть звук «क» (ka)', en: 'Contains "क" (ka)', test: p22HasKa },
    { ru: 'Есть долгую гласную आ', en: 'Contains the long vowel ā', test: p22HasLongA },
    { ru: 'Есть звук «ल» (la)', en: 'Contains "ल" (la)', test: p22HasLa },
    { ru: 'Есть звук «र» (ra)', en: 'Contains "र" (ra)', test: p22HasRa },
    { ru: 'Есть звук «ष» (ṣa)', en: 'Contains "ष" (ṣa)', test: p22HasSsa }
  ],
  steps: [
    { wordIds: ['amram', 'kadaliphalam'] },
    { wordIds: ['narikelam', 'dadimam'] },
    { wordIds: ['draksaphalam', 'kharjuram'] },
    { wordIds: ['narangaphalam', 'jambiram'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'panchatantra-fruits',
        captionRu: 'Восемь кадров иллюстрации',
        captionEn: 'Eight frames of the illustration',
        viewBox: '0 0 320 220',
        art: p22PosterArt(),
        pins: p22PosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Первые четыре фразы', titleEn: 'The first four phrases',
      wordIds: ['amram', 'kadaliphalam', 'narikelam', 'dadimam'] },
    { titleRu: 'Последние четыре фразы', titleEn: 'The last four phrases',
      wordIds: ['draksaphalam', 'kharjuram', 'narangaphalam', 'jambiram'] },
    { titleRu: 'Фразы с долгим आ', titleEn: 'Phrases with the long vowel ā',
      wordIds: p22IdsFor(p22HasLongA) },
    { titleRu: 'Все восемь фраз', titleEn: 'All eight phrases', wordIds: P22_ALL_IDS }
  ],
  categories: [
    { titleRu: 'Есть звук «क» (ka)', titleEn: 'Contains "क" (ka)',
      wordIds: p22IdsFor(p22HasKa) },
    { titleRu: 'Есть долгую гласную आ', titleEn: 'Contains the long vowel ā',
      wordIds: p22IdsFor(p22HasLongA) },
    { titleRu: 'Есть звук «ल» (la)', titleEn: 'Contains "ल" (la)',
      wordIds: p22IdsFor(p22HasLa) },
    { titleRu: 'Есть звук «र» (ra)', titleEn: 'Contains "र" (ra)',
      wordIds: p22IdsFor(p22HasRa) },
    { titleRu: 'Есть звук «ष» (ṣa)', titleEn: 'Contains "ष" (ṣa)',
      wordIds: p22IdsFor(p22HasSsa) },
    { titleRu: 'Все восемь фраз', titleEn: 'All eight phrases', wordIds: P22_ALL_IDS }
  ]
});
