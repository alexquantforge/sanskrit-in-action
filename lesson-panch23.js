/**
 * LESSON 23 · शाकानि — 5 · "Vegetables"
 *
 * Eight two-word colour + vegetable phrases from the supplied four-by-two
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
var P23_CONSONANT = /[\u0915-\u0939\u0958-\u095F\u0979-\u097F]/;
function p23Aksharas(word) {
  var out = [], cur = '', chars = String(word).split('');
  for (var i = 0; i < chars.length; i++) {
    var ch = chars[i];
    if (P23_CONSONANT.test(ch)) {
      if (cur && cur.slice(-1) !== '\u094D') { out.push(cur); cur = ''; }
      cur += ch;
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function p23Chunks(text) {
  var words = String(text).split(' '), out = [];
  words.forEach(function (word, wi) {
    var ak = p23Aksharas(word), i;
    for (i = 0; i < ak.length; i += 2) out.push(ak[i] + (ak[i + 1] || ''));
    if (wi < words.length - 1) out[out.length - 1] += ' ';
  });
  return out;
}

function P23_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var P23_ENDINGS = [
  { deva: 'म्', iast: 'm' },
  { deva: 'ः', iast: 'ḥ' },
  { deva: 'ं', iast: 'ṃ' },
  { deva: 'ा', iast: 'ā' }
];
var P23_VOWEL_SIGNS = ['ा', 'ि', 'ी', 'ु', 'ू', 'ृ', 'ौ', 'आ'];

function p23MissingChoices(answer) {
  var out = [answer];
  P23_VOWEL_SIGNS.forEach(function (c) {
    if (out.length < 4 && c !== answer && out.indexOf(c) < 0) out.push(c);
  });
  return out;
}

/* All practice fields are derived from the same two supplied words. The
   covered part and the gap are the final neuter ending; the spelling game
   hides one vowel sign. No additional phrase or verb form is introduced. */
function p23Word(o) {
  var chars = Array.from(o.deva);
  if (o.deva.split(' ').length !== 2 || o.iast.split(' ').length !== 2) {
    throw new Error('Lesson 23 phrase must contain exactly two words: ' + o.deva);
  }
  if (chars.slice(-2).join('') !== 'म्') {
    throw new Error('Lesson 23 phrase must end in -म्: ' + o.deva);
  }
  o.ttsText = o.deva;
  o.short = o.deva;
  o.syll = p23Chunks(o.deva);
  o.maskedPrefix = chars.slice(0, -2).join('');
  o.maskedHidden = chars.slice(-2).join('');
  o.gapDeva = chars.slice(0, -2).join('') + '_';
  o.gapIast = o.iast.slice(0, -1) + '_';
  o.gapAnswer = 'म्';
  o.gapChoices = P23_ENDINGS.map(function (c) { return { deva: c.deva, iast: c.iast }; });
  o.missingDisplay = o.deva.replace(o.missingFrom, '_');
  o.missingAnswer = o.missingFrom;
  o.missingChoices = p23MissingChoices(o.missingFrom);
  if (o.missingDisplay.replace('_', o.missingAnswer) !== o.deva) {
    throw new Error('Lesson 23 spelling field does not reconstruct the phrase: ' + o.deva);
  }
  return o;
}

var P23_WORDS = [
  p23Word({
    id: 'trapusam', deva: 'हरितम् त्रपुसम्', iast: 'haritam trapusam',
    missingFrom: 'ि',
    typoDeva: 'गरितम् त्रपुसम्', typoIast: 'garitam trapusam',
    svg: P23_IMG('41-trapusam', 'हरितम् त्रपुसम्')
  }),
  p23Word({
    id: 'vartakam', deva: 'नीललोहितम् वार्ताकम्', iast: 'nīlalohitam vārtākam',
    missingFrom: 'ा',
    typoDeva: 'खीललोहितम् वार्ताकम्', typoIast: 'khīlalohitam vārtākam',
    svg: P23_IMG('42-vartakam', 'नीललोहितम् वार्ताकम्')
  }),
  p23Word({
    id: 'mulakam', deva: 'रक्तम् मूलकम्', iast: 'raktam mūlakam',
    missingFrom: 'ू',
    typoDeva: 'रख्तम् मूलकम्', typoIast: 'rakhtam mūlakam',
    svg: P23_IMG('43-mulakam', 'रक्तम् मूलकम्')
  }),
  p23Word({
    id: 'kusmandam', deva: 'नारङ्गम् कूष्माण्डम्', iast: 'nāraṅgam kūṣmāṇḍam',
    missingFrom: 'ू',
    typoDeva: 'नारङ्गम् खूष्माण्डम्', typoIast: 'nāraṅgam khūṣmāṇḍam',
    svg: P23_IMG('44-kusmandam', 'नारङ्गम् कूष्माण्डम्')
  }),
  p23Word({
    id: 'palankasakam', deva: 'हरितम् पालङ्कशाकम्', iast: 'haritam pālaṅkaśākam',
    missingFrom: 'ा',
    typoDeva: 'हरितम् फालङ्कशाकम्', typoIast: 'haritam phālaṅkaśākam',
    svg: P23_IMG('45-palankasakam', 'हरितम् पालङ्कशाकम्')
  }),
  p23Word({
    id: 'garjaram', deva: 'नारङ्गम् गर्जरम्', iast: 'nāraṅgam garjaram',
    missingFrom: 'ा',
    typoDeva: 'नारङ्गम् जर्जरम्', typoIast: 'nāraṅgam jarjaram',
    svg: P23_IMG('46-garjaram', 'नारङ्गम् गर्जरम्')
  }),
  p23Word({
    id: 'ardrakam', deva: 'कपिशम् आर्द्रकम्', iast: 'kapiśam ārdrakam',
    missingFrom: 'आ',
    typoDeva: 'खपिशम् आर्द्रकम्', typoIast: 'khapiśam ārdrakam',
    svg: P23_IMG('47-ardrakam', 'कपिशम् आर्द्रकम्')
  }),
  p23Word({
    id: 'dhanyakam', deva: 'हरितम् धान्याकम्', iast: 'haritam dhānyākam',
    missingFrom: 'ा',
    typoDeva: 'हरितम् घान्याकम्', typoIast: 'haritam ghānyākam',
    svg: P23_IMG('48-dhanyakam', 'हरितम् धान्याकम्')
  })
];

/* The poster uses the same four-by-two arrangement as the source picture. */
function p23PosterCells() {
  var cells = [], i;
  for (i = 0; i < P23_WORDS.length; i++) {
    var row = Math.floor(i / 4), col = i % 4;
    cells.push({ x: 12 + col * 74, y: 10 + row * 100 });
  }
  return cells;
}
function p23PosterArt() {
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  var cells = p23PosterCells();
  P23_WORDS.forEach(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    art += '<rect x="' + x + '" y="' + y + '" width="68" height="90" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="64" height="86">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:64px;height:86px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:64px;max-height:86px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function p23PosterPins() {
  var cells = p23PosterCells();
  return P23_WORDS.map(function (w, i) {
    var x = cells[i].x, y = cells[i].y;
    return { id: w.id, num: i + 1, x: x + 34, y: y + 45, tx: x + 34, ty: y + 12 };
  });
}

var P23_ALL_IDS = P23_WORDS.map(function (w) { return w.id; });

/* Use one predicate for both the sorting questions and the category boxes.
   Every question divides the supplied phrases into a real yes and no group. */
function p23IdsFor(test) {
  return P23_WORDS.filter(test).map(function (w) { return w.id; });
}
function p23HasKa(w) { return w.deva.indexOf('क') >= 0; }
function p23HasLongA(w) { return w.iast.indexOf('ā') >= 0; }
function p23HasLa(w) { return w.deva.indexOf('ल') >= 0; }
function p23HasNa(w) { return w.deva.indexOf('न') >= 0; }
function p23HasSha(w) { return w.deva.indexOf('श') >= 0; }

SAL.registerLesson({
  key: 'PAN5',
  num: 23,
  titleDeva: 'शाकानि — 5',
  titleRu: 'Овощи — 5',
  titleEn: 'Vegetables — 5',
  topicRu: 'восемь двусловных фраз «цвет + овощ» без сандхи и глаголов',
  topicEn: 'eight two-word colour + vegetable phrases, without sandhi or verbs',
  introRu: 'Двадцать третий урок — восемь двусловных фраз по иллюстрации. В каждой фразе ровно два слова: цвет и овощ. Сандхи нет, глаголов нет. Произносите каждую фразу целиком, сохраняя пробел между словами. Картинки вырезаны по границам восьми рамок исходной иллюстрации.',
  introEn: 'The twenty-third lesson has eight two-word phrases from an illustration. Each phrase has exactly two words: a colour and a vegetable. There is no sandhi and no verb. Say each phrase in full, keeping the space between the words. The pictures are separate crops of the eight frames in the supplied illustration.',
  aim: {
    ru: {
      main: 'Ввести и отработать восемь двусловных фраз «цвет + овощ» на иллюстрации, сохраняя исходные формы без сандхи.',
      subs: [
        'Вспоминать обе части фразы, не склеивая слова.',
        'Проверять написание долгих гласных и согласных.',
        'Не добавлять глагол и не менять порядок слов.'
      ]
    },
    en: {
      main: 'To introduce and practise eight two-word colour + vegetable phrases in the context of the illustration while preserving the supplied forms without sandhi.',
      subs: [
        'To recall both parts of a phrase without joining the words.',
        'To check the spelling of long vowels and consonants.',
        'To avoid adding a verb or changing the word order.'
      ]
    }
  },
  gestureRu: 'покажите овощ рукой',
  gestureEn: 'show the vegetable with your hand',
  prodTitleRu: 'Живая речь: назовите вслух все {n} фраз',
  prodTitleEn: 'Freer Production: Name All {n} Phrases Aloud',
  words: P23_WORDS,
  /* Real Sanskrit vegetable words for the word-grid near-misses; these are not
     additional vocabulary cards and have no translation fields. */
  decoys: [
    'ककड़ी', 'बैंगन', 'शलजम', 'लौकी', 'मेथी', 'गाजर',
    'अदरक', 'धनिया', 'खीरा', 'कद्दू', 'पत्तागोभी', 'मूली'
  ],
  extraGames: [
    'hotcards', 'retry', 'echo', 'snowball', 'drip', 'anagram', 'typein', 'sorting',
    'flashcount', 'blindboard',
    'battleship', 'bingo', 'duel', 'describe', 'orderrelay', 'coopmemory', 'tictactoe',
    'wordgrid', 'wordsearch'
  ],
  sortFeatures: [
    { ru: 'Есть звук «क» (ka)', en: 'Contains "क" (ka)', test: p23HasKa },
    { ru: 'Есть долгую гласную आ', en: 'Contains the long vowel ā', test: p23HasLongA },
    { ru: 'Есть звук «ल» (la)', en: 'Contains "ल" (la)', test: p23HasLa },
    { ru: 'Есть звук «न» (na)', en: 'Contains "न" (na)', test: p23HasNa },
    { ru: 'Есть звук «श» (śa)', en: 'Contains "श" (śa)', test: p23HasSha }
  ],
  steps: [
    { wordIds: ['trapusam', 'vartakam'] },
    { wordIds: ['mulakam', 'kusmandam'] },
    { wordIds: ['palankasakam', 'garjaram'] },
    { wordIds: ['ardrakam', 'dhanyakam'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'vegetables-figure',
        captionRu: 'Восемь кадров иллюстрации',
        captionEn: 'Eight frames of the illustration',
        viewBox: '0 0 320 220',
        art: p23PosterArt(),
        pins: p23PosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Первые четыре фразы', titleEn: 'The first four phrases',
      wordIds: ['trapusam', 'vartakam', 'mulakam', 'kusmandam'] },
    { titleRu: 'Последние четыре фразы', titleEn: 'The last four phrases',
      wordIds: ['palankasakam', 'garjaram', 'ardrakam', 'dhanyakam'] },
    { titleRu: 'Фразы с долгим आ', titleEn: 'Phrases with the long vowel ā',
      wordIds: p23IdsFor(p23HasLongA) },
    { titleRu: 'Все восемь фраз', titleEn: 'All eight phrases', wordIds: P23_ALL_IDS }
  ],
  categories: [
    { titleRu: 'Есть звук «क» (ka)', titleEn: 'Contains "क" (ka)',
      wordIds: p23IdsFor(p23HasKa) },
    { titleRu: 'Есть долгую гласную आ', titleEn: 'Contains the long vowel ā',
      wordIds: p23IdsFor(p23HasLongA) },
    { titleRu: 'Есть звук «ल» (la)', titleEn: 'Contains "ल" (la)',
      wordIds: p23IdsFor(p23HasLa) },
    { titleRu: 'Есть звук «न» (na)', titleEn: 'Contains "न" (na)',
      wordIds: p23IdsFor(p23HasNa) },
    { titleRu: 'Есть звук «श» (śa)', titleEn: 'Contains "श" (śa)',
      wordIds: p23IdsFor(p23HasSha) },
    { titleRu: 'Все восемь фраз', titleEn: 'All eight phrases', wordIds: P23_ALL_IDS }
  ]
});
