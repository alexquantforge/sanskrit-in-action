/**
 * LESSON 18 · पशवः · "Beasts of the Bhāgavata" (9 животных)
 * Cambridge CELTA / Direct Method PPP: Presentation → Practice → Production.
 *
 * Урок стоит сразу после «Десятков 60–100» (урок 17) и не вводит ни новых
 * чисел, ни новых цветов: всё это уже знакомо, поэтому работает как
 * спиральное повторение — животное называется словом, а цвет прилагательным
 * из уроков 3–4.
 *
 *   वृषभः   «бык»            खरः   «осёл»             बकः    «цапля»
 *   अजगरः   «удав»           कृकलासः «хамелеон»       कच्छपः  «черепаха»
 *   कुलीरः  «краб»           रक्तः कुलीरः «красный краб»
 *                             पीतः कच्छपः «жёлтая черепаха»
 *
 * Картинки — готовые рисунки из img/ (по одному WebP на существо),
 * а не нарисованные кодом SVG.
 *
 * Все девять существ — из Шримад-Бхагаватам (5-я песнь, «Бхагавата-вана»:
 * वृṣabha, khara, baka, ajagara, kṛkalāsa, kacchapa, kulīra и другие).
 * Счёта животных в уроке нет — только слово и цвет.
 *
 * IAST скрыт по умолчанию и включается кнопкой 🔤.
 * Data file for the generic engine in lesson-engine.js.
 */

/* ============================================================================
   1. КАРТИНКИ
   Каждое существо нарисовано в той же манере, что и части тела: толстый
   контур, заливка цветом, светлый блик. Форма узнаётся по силуэту —
   рога у быка, горб у верблюда нет, но есть панцирь у черепахи и клешни
   у краба, — поэтому «Picture Quiz» и «Read & Match» работают без подписи.
   ========================================================================= */
var AN_INK = '#14213D';

function anCard(inner, tint) {
  return '<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="100" height="100" rx="14" fill="' + (tint || '#FFFBEB') + '"/>' +
    '<rect x="6" y="6" width="88" height="88" rx="10" fill="none" stroke="#E5DEC9" stroke-width="1.5"/>' +
    inner +
    '</svg>';
}

/* бык: корпус-«бочонок» на крепких ногах, голова по оси шеи, рога
   толстыми дугами в стороны и вверх, ухо, широкая морда и хвост
   с кисточкой. Порядок рисования: шея → голова по её оси → морда сверху →
   рога. Так стык не виден, а голова не съезжает в сторону. */
function anBull(fill) {
  var d = AN_INK;
  return '' +
    '<path d="M22 60c-7 4-8 12-6 18" fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>' +
    /* кисточка на конце хвоста */ '<path d="M16 78c-2 3-2 6 0 8 2 2 5 1 5-2 0-2-2-2-3-1" fill="' + fill + '" stroke="' + d + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    '<path d="M29 71v14M41 73v12M55 73v12M63 71v14" stroke="' + d + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M26 87h8M38 87h8M52 87h8M60 87h8" stroke="' + d + '" stroke-width="3.2" stroke-linecap="round"/>' +
    /* корпус */ '<path d="M22 68c-2-9 4-15 13-15h16c7 0 11 3 12 8 1 4-1 8-6 8l-24 1c-6 0-10 1-11-2Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    /* шея: короткая и толстая, уходит вправо-вверх */ '<path d="M58 60c4-10 10-15 16-15" fill="none" stroke="' + fill + '" stroke-width="14" stroke-linecap="round"/>' +
    /* голова ровно на оси шеи; рисуется ПОВЕРХ шеи, чтобы стык был чистым */ '<circle cx="78" cy="44" r="11" fill="' + fill + '" stroke="' + d + '" stroke-width="3"/>' +
    /* тёмная перемычка шеи — только по нижнему краю, без светлого шва */ '<path d="M60 62c3-9 9-14 15-14" fill="none" stroke="' + d + '" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>' +
    /* морда сверху головы, широкая, с ноздрёй и ртом */ '<path d="M85 39c7 1 10 6 8 11-2 5-7 7-11 5-3-1-3-5-2-8" fill="' + fill + '" stroke="' + d + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<circle cx="90" cy="46" r="1.5" fill="' + d + '"/>' +
    '<path d="M87 52c2 1 4 1 6-1" stroke="' + d + '" stroke-width="1.9" stroke-linecap="round" fill="none"/>' +
    /* ухо */ '<path d="M69 35c-4-1-6-3-5-5 1-2 4-1 5 2" fill="' + fill + '" stroke="' + d + '" stroke-width="2.4" stroke-linejoin="round"/>' +
    /* рога: дуги в стороны и вверх, концы внутрь */ '<path d="M71 36C64 33 61 26 64 20" fill="none" stroke="' + d + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M84 34C91 32 95 26 95 20" fill="none" stroke="' + d + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M64 20c1-3 3-4 5-4M95 20c0-3-1-4-3-5" fill="none" stroke="' + d + '" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="79" cy="42" r="1.9" fill="' + d + '"/>' +
    '<path d="M32 61c4-4 9-7 14-7" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.35" fill="none"/>';
}

/* осёл: длинные прямостоячие уши, большая голова, тонкие ноги и кисточка
   на хвосте — не заяц, потому что уши длиннее головы и морда вытянута. */
function anDonkey(fill) {
  var d = AN_INK;
  return '' +
    '<path d="M21 58c-6 3-8 10-7 16" fill="none" stroke="' + d + '" stroke-width="2.8" stroke-linecap="round"/>' +
    '<path d="M14 75c-2 4-1 7 2 8" fill="none" stroke="' + d + '" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M31 68v19M43 70v17M57 70v17M67 66v21" stroke="' + d + '" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M28 87h7M40 87h7M54 87h7M64 87h7" stroke="' + d + '" stroke-width="3.2" stroke-linecap="round"/>' +
    '<path d="M21 64c0-8 6-14 15-14h17c7 0 11 4 12 10 1 6-2 10-8 11H31c-6 0-10-3-10-7Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    /* шея — клин от корпуса к голове (заливка, без обводки: стыки не видны) */ '<path d="M55 60c1-10 6-18 13-21" fill="none" stroke="' + fill + '" stroke-width="15" stroke-linecap="round"/>' +
    /* уши (основания спрячутся под головой) */ '<path d="M69 33c-3-7-3-13 0-16 3-2 6 3 6 11" fill="' + fill + '" stroke="' + d + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    '<path d="M79 30c1-8 4-13 7-12 3 1 3 6 1 12" fill="' + fill + '" stroke="' + d + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    /* голова-яйцо: узкая часть — морда, широкая — лоб */ '<path d="M64 38c0-7 4-12 10-12 5 0 8 3 10 7l6 5c3 2 3 6 0 8-3 2-6 1-8-1l-4-2c-3 2-7 2-10 0-3-1-4-3-4-5Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    /* глаз, ноздря, рот */ '<circle cx="74" cy="36" r="2" fill="' + d + '"/>' +
    '<circle cx="89" cy="41" r="1.4" fill="' + d + '"/>' +
    '<path d="M85 46c2 1 4 0 5-1" stroke="' + d + '" stroke-width="1.8" stroke-linecap="round" fill="none"/>' +
    /* чёлка */ '<path d="M69 28c2-2 5-2 7 0" stroke="' + d + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>' +
    '<path d="M30 59c4-5 9-7 15-7" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.35" fill="none"/>';
}

/* цапля: тонкие ноги, длинная шея, клюв */
function anHeron(fill) {
  return '<ellipse cx="42" cy="60" rx="16" ry="12" fill="' + fill + '" stroke="' + AN_INK + '" stroke-width="3"/>' +
    '<path d="M52 54c6-6 9-12 9-18" fill="none" stroke="' + fill + '" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M52 54c6-6 9-12 9-18" fill="none" stroke="' + AN_INK + '" stroke-width="2.6"/>' +
    '<circle cx="61" cy="32" r="6.5" fill="' + fill + '" stroke="' + AN_INK + '" stroke-width="3"/>' +
    '<path d="M67 30l18-3-18 8Z" fill="#E8A33D" stroke="' + AN_INK + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    '<circle cx="62" cy="31" r="1.8" fill="' + AN_INK + '"/>' +
    '<path d="M37 72v14M47 72v14" stroke="' + AN_INK + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M28 56c-5 4-7 8-6 11" stroke="' + AN_INK + '" stroke-width="3" stroke-linecap="round"/>';
}

/* удав: тело кольцами и голова */
function anPython(fill) {
  return '<path d="M26 78c0-7 7-10 14-7 8 3 12 0 14-6 2-6-2-12-9-14-8-2-11-6-9-11 2-5 9-6 14-2" ' +
      'fill="none" stroke="' + AN_INK + '" stroke-width="13" stroke-linecap="round"/>' +
    '<path d="M26 78c0-7 7-10 14-7 8 3 12 0 14-6 2-6-2-12-9-14-8-2-11-6-9-11 2-5 9-6 14-2" ' +
      'fill="none" stroke="' + fill + '" stroke-width="8" stroke-linecap="round"/>' +
    '<ellipse cx="63" cy="36" rx="9" ry="6.5" transform="rotate(-14 63 36)" fill="' + fill + '" stroke="' + AN_INK + '" stroke-width="3"/>' +
    '<circle cx="65" cy="34" r="1.7" fill="' + AN_INK + '"/>' +
    '<path d="M71 40l6 3" stroke="#DC2626" stroke-width="2.4" stroke-linecap="round"/>';
}

/* хамелеон: голова с высоким гребнем-шлемом, крупный навыкате глаз,
   спиральный хвост — и всё это на прямой линии, без «динозавровой» дуги.
   Лапки короткие и прямые, как у ящерицы на ветке. */
function anLizard(fill) {
  var d = AN_INK;
  return '' +
    /* спиральный хвост */ '<path d="M32 60c-9 1-13 7-11 11 2 3 7 2 7-1 0-2-2-2-3-1" fill="none" stroke="' + d + '" stroke-width="5" stroke-linecap="round"/>' +
    /* лапки */ '<path d="M42 66v12M56 66v12" stroke="' + d + '" stroke-width="3.4" stroke-linecap="round"/>' +
    '<path d="M38 78h8M52 78h8" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>' +
    /* туловище — приплюснутый овал */ '<path d="M31 62c1-8 8-12 15-12h12c7 0 12 4 13 9 1 5-3 8-8 8H38c-4 0-7-2-7-5Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    /* гребень: частые треугольные зубцы по спине */ '<path d="M40 51l3-4 3 4 3-4 3 4 3-4 3 4 3-4 3 4" fill="' + fill + '" stroke="' + d + '" stroke-width="2.1" stroke-linejoin="round"/>' +
    /* голова справа, шлем вверх */ '<path d="M70 62c0-7 4-11 10-11 5 0 8 3 8 7 0 5-3 8-8 8h-5c-3 0-5-1-5-4Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M72 54c2-7 6-11 11-11 4 0 6 3 6 6" fill="' + fill + '" stroke="' + d + '" stroke-width="2.8" stroke-linejoin="round"/>' +
    /* рот */ '<path d="M87 60c3 1 4 3 2 5-2 1-4 0-4-2" fill="' + fill + '" stroke="' + d + '" stroke-width="2.2" stroke-linejoin="round"/>' +
    /* глаз */ '<circle cx="80" cy="55" r="4.6" fill="#FFFFFF" stroke="' + d + '" stroke-width="2.3"/>' +
    '<circle cx="81" cy="55" r="1.9" fill="' + d + '"/>' +
    '<circle cx="80" cy="53.8" r="0.7" fill="#FFFFFF"/>';
}

/* черепаха: панцирь с ячейками, голова и лапы */
function anTortoise(fill) {
  return '<path d="M22 62C22 48 34 37 50 37c16 0 28 11 28 25Z" fill="' + fill + '" stroke="' + AN_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M50 38v24M35 43l6 19M65 43l-6 19M26 52h48" stroke="' + AN_INK + '" stroke-width="2" opacity="0.7"/>' +
    '<path d="M78 62c0-4 2-6 5-6s4 2 4 6" fill="' + fill + '" stroke="' + AN_INK + '" stroke-width="3"/>' +
    '<circle cx="84" cy="59" r="1.6" fill="' + AN_INK + '"/>' +
    '<path d="M28 73h12M60 73h12" stroke="' + AN_INK + '" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M20 66h60" stroke="' + AN_INK + '" stroke-width="3" stroke-linecap="round"/>';
}

/* краб: овальный панцирь с двумя глазами на стебельках, две большие
   клешни с вырезами и по три ноги с каждой стороны. Раньше «клешни»
   были просто рожками — теперь у них настоящий клюв и зубцы. */
function anCrab(fill) {
  var d = AN_INK;
  return '' /* ноги — по три с каждой стороны, изогнутые */ +
    '<path d="M30 66c-6 1-10 4-12 8M33 71c-5 2-8 5-9 9M38 75c-4 2-6 5-6 8" fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M70 66c6 1 10 4 12 8M67 71c5 2 8 5 9 9M62 75c4 2 6 5 6 8" fill="none" stroke="' + d + '" stroke-width="3" stroke-linecap="round"/>' +
    /* клешни: плечо + клешня с вырезом */ 
    '<path d="M34 58c-6-3-11-2-13 2" fill="none" stroke="' + d + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M66 58c6-3 11-2 13 2" fill="none" stroke="' + d + '" stroke-width="4" stroke-linecap="round"/>' +
    '<path d="M21 60c-5-2-9 0-10 4 4 0 6 2 5 4 2 2 5 1 6-1M15 68c-1 3 1 5 4 5l3-3" fill="' + fill + '" stroke="' + d + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    '<path d="M79 60c5-2 9 0 10 4-4 0-6 2-5 4-2 2-5 1-6-1M85 68c1 3-1 5-4 5l-3-3" fill="' + fill + '" stroke="' + d + '" stroke-width="2.6" stroke-linejoin="round"/>' +
    /* стебельки глаз */ '<path d="M44 50v-9M56 50v-9" stroke="' + d + '" stroke-width="2.8" stroke-linecap="round"/>' +
    '<circle cx="44" cy="39" r="4.4" fill="#FFFFFF" stroke="' + d + '" stroke-width="2.4"/>' +
    '<circle cx="56" cy="39" r="4.4" fill="#FFFFFF" stroke="' + d + '" stroke-width="2.4"/>' +
    '<circle cx="45" cy="39" r="1.8" fill="' + d + '"/>' +
    '<circle cx="55" cy="39" r="1.8" fill="' + d + '"/>' +
    /* панцирь поверх ног */ '<path d="M30 62c0-9 9-16 20-16s20 7 20 16c0 5-4 8-9 8H39c-5 0-9-3-9-8Z" fill="' + fill + '" stroke="' + d + '" stroke-width="3" stroke-linejoin="round"/>' +
    /* пара пятен на панцире */ '<path d="M38 56c2-3 5-5 9-5M50 51c4 0 7 2 9 5" stroke="' + d + '" stroke-width="2" stroke-linecap="round" opacity="0.5" fill="none"/>' +
    /* рот */ '<path d="M45 66c3 2 7 2 10 0" stroke="' + d + '" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
}

/* ============================================================================
   2. РАЗБИЕНИЕ НА АКШАРЫ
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
   3. СЛОВА
   Семь существ простыми словами и три словосочетания «цвет + животное».
   Цвета взяты из уроков 3–4: कपिश (бурый), कृष्ण (чёрный), रक्त (красный),
   रक्त (красный), पीत (жёлтый). Согласование — мужской род, : на конце:
   रक्तः कुलीरः, पीतः कच्छपः.
   ========================================================================= */
/* Готовая картинка из папки img/ (webp 512×512, кремовый фон #FFFBEB).
   Движок вставляет значение как HTML, поэтому это обычный <img>;
   размер задаёт .vocab-svg-box, картинка масштабируется вместе с ним. */
function AN_IMG(name, alt) {
  return '<img src="img/' + name + '.webp" alt="' + (alt || '') + '" loading="lazy" decoding="async">';
}

var AN_WORDS = [
  {
    id: 'vrishabha', deva: 'वृषभः', iast: 'vṛṣabhaḥ', ttsText: 'वृषभः',
    short: 'वृषभः', meaningRu: 'бык', meaningEn: 'bull',
    gender: 'm', count: 1, fill: '#8B5E3C',
    syll: anChunks('वृषभः'),
    /* ष → श: та же группа шипящих, слово не меняет длину */
    typoDeva: 'वृशभः', typoIast: 'vṛśabhaḥ',
    maskedPrefix: 'वृष', maskedHidden: 'भः',
    gapDeva: '_षभः', gapIast: '_ṣabhaḥ', gapAnswer: 'वृ',
    gapChoices: [
      { deva: 'वृ', iast: 'vṛ' }, { deva: 'व', iast: 'va' },
      { deva: 'वॄ', iast: 'vṝ' }, { deva: 'बृ', iast: 'bṛ' }
    ],
    missingDisplay: 'वृ _भः', missingAnswer: 'ष',
    missingChoices: ['ष', 'श', 'स', 'ठ'],
    svg: AN_IMG('01-vrishabha', 'वृषभः')
  },
  {
    id: 'khara', deva: 'खरः', iast: 'kharaḥ', ttsText: 'खरः',
    short: 'खरः', meaningRu: 'осёл', meaningEn: 'donkey',
    gender: 'm', count: 1, fill: '#94A3B8',
    syll: anChunks('खरः'),
    /* ख → घ: одна варга क / ख / ग / घ */
    typoDeva: 'घरः', typoIast: 'gharaḥ',
    maskedPrefix: 'ख', maskedHidden: 'रः',
    gapDeva: '_रः', gapIast: '_raḥ', gapAnswer: 'ख',
    gapChoices: [
      { deva: 'ख', iast: 'kha' }, { deva: 'क', iast: 'ka' },
      { deva: 'ग', iast: 'ga' }, { deva: 'घ', iast: 'gha' }
    ],
    missingDisplay: 'ख _ः', missingAnswer: 'र',
    missingChoices: ['र', 'ल', 'न', 'य'],
    svg: AN_IMG('02-khara', 'खरः')
  },
  {
    id: 'baka', deva: 'बकः', iast: 'bakaḥ', ttsText: 'बकः',
    short: 'बकः', meaningRu: 'цапля', meaningEn: 'heron',
    gender: 'm', count: 1, fill: '#E2E8F0',
    syll: anChunks('बकः'),
    /* ब → भ: одна варга प / फ / ब / भ / म */
    typoDeva: 'भकः', typoIast: 'bhakaḥ',
    maskedPrefix: 'ब', maskedHidden: 'कः',
    gapDeva: '_कः', gapIast: '_kaḥ', gapAnswer: 'ब',
    gapChoices: [
      { deva: 'ब', iast: 'ba' }, { deva: 'भ', iast: 'bha' },
      { deva: 'प', iast: 'pa' }, { deva: 'व', iast: 'va' }
    ],
    missingDisplay: 'ब _ः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'त'],
    svg: AN_IMG('03-baka', 'बकः')
  },
  {
    id: 'ajagara', deva: 'अजगरः', iast: 'ajagaraḥ', ttsText: 'अजगरः',
    short: 'अजगरः', meaningRu: 'удав', meaningEn: 'python',
    gender: 'm', count: 1, fill: '#4D7C0F',
    syll: anChunks('अजगरः'),
    /* ग → घ: одна варга */
    typoDeva: 'अजघरः', typoIast: 'ajagharaḥ',
    maskedPrefix: 'अजग', maskedHidden: 'रः',
    gapDeva: 'अजग_ः', gapIast: 'ajaga_ḥ', gapAnswer: 'र',
    gapChoices: [
      { deva: 'र', iast: 'ra' }, { deva: 'ल', iast: 'la' },
      { deva: 'न', iast: 'na' }, { deva: 'य', iast: 'ya' }
    ],
    missingDisplay: 'अजग_ः', missingAnswer: 'र',
    missingChoices: ['र', 'ल', 'व', 'न'],
    svg: AN_IMG('04-ajagara', 'अजगरः')
  },
  {
    id: 'krkalasa', deva: 'कृकलासः', iast: 'kṛkalāsaḥ', ttsText: 'कृकलासः',
    short: 'कृकलासः', meaningRu: 'хамелеон', meaningEn: 'chameleon',
    gender: 'm', count: 1, fill: '#65A30D',
    syll: anChunks('कृकलासः'),
    /* स → ष: шипящие */
    typoDeva: 'कृकलाषः', typoIast: 'kṛkalāṣaḥ',
    maskedPrefix: 'कृकला', maskedHidden: 'सः',
    gapDeva: 'कृकला_ः', gapIast: 'kṛkalā_ḥ', gapAnswer: 'स',
    gapChoices: [
      { deva: 'स', iast: 'sa' }, { deva: 'श', iast: 'śa' },
      { deva: 'ष', iast: 'ṣa' }, { deva: 'त', iast: 'ta' }
    ],
    missingDisplay: 'कृक_ासः', missingAnswer: 'ल',
    missingChoices: ['ल', 'र', 'न', 'व'],
    svg: AN_IMG('05-krkalasa', 'कृकलासः')
  },
  {
    id: 'kacchapa', deva: 'कच्छपः', iast: 'kacchapaḥ', ttsText: 'कच्छपः',
    short: 'कच्छपः', meaningRu: 'черепаха', meaningEn: 'tortoise',
    gender: 'm', count: 1, fill: '#0E7490',
    syll: anChunks('कच्छपः'),
    /* छ → च: одна варга च / छ / ज / झ / ञ */
    typoDeva: 'कच्छफः', typoIast: 'kacchaphaḥ',
    maskedPrefix: 'कच्छ', maskedHidden: 'पः',
    gapDeva: 'कच्छ_ः', gapIast: 'kaccha_ḥ', gapAnswer: 'प',
    gapChoices: [
      { deva: 'प', iast: 'pa' }, { deva: 'फ', iast: 'pha' },
      { deva: 'ब', iast: 'ba' }, { deva: 'भ', iast: 'bha' }
    ],
    missingDisplay: 'कच्_पः', missingAnswer: 'छ',
    missingChoices: ['छ', 'च', 'श', 'ष'],
    svg: AN_IMG('06-kacchapa', 'कच्छपः')
  },
  {
    id: 'kulira', deva: 'कुलीरः', iast: 'kulīraḥ', ttsText: 'कुलीरः',
    short: 'कुलीरः', meaningRu: 'краб', meaningEn: 'crab',
    gender: 'm', count: 1, fill: '#EA580C',
    syll: anChunks('कुलीरः'),
    /* ी → ि: долгота — самая частая ошибка, но слово не меняет длину */
    typoDeva: 'कुलिरः', typoIast: 'kuliraḥ',
    maskedPrefix: 'कुली', maskedHidden: 'रः',
    gapDeva: 'कुली_ः', gapIast: 'kulī_ḥ', gapAnswer: 'र',
    gapChoices: [
      { deva: 'र', iast: 'ra' }, { deva: 'ल', iast: 'la' },
      { deva: 'न', iast: 'na' }, { deva: 'ड', iast: 'ḍa' }
    ],
    missingDisplay: 'कु_ीरः', missingAnswer: 'ल',
    missingChoices: ['ल', 'र', 'न', 'व'],
    svg: AN_IMG('07-kulira', 'कुलीरः')
  },
  /* ---------- цвет + животное: повторение уроков 3–4 ---------- */
  {
    id: 'raktakulira', deva: 'रक्तः कुलीरः', iast: 'raktaḥ kulīraḥ', ttsText: 'रक्तः कुलीरः',
    short: 'रक्तः कुलीरः', meaningRu: 'красный краб', meaningEn: 'red crab',
    gender: 'm', count: 1, fill: '#DC2626',
    syll: anChunks('रक्तः कुलीरः'),
    /* र → ल: плавные — ошибка почти незаметна на слух и на глаз */
    typoDeva: 'लक्तः कुलीरः', typoIast: 'laktaḥ kulīraḥ',
    maskedPrefix: 'रक्तः कुली', maskedHidden: 'रः',
    gapDeva: 'रक्तः कुली_ः', gapIast: 'raktaḥ kulī_ḥ', gapAnswer: 'र',
    gapChoices: [
      { deva: 'र', iast: 'ra' }, { deva: 'ल', iast: 'la' },
      { deva: 'न', iast: 'na' }, { deva: 'ड', iast: 'ḍa' }
    ],
    missingDisplay: 'रक्तः कु_ीरः', missingAnswer: 'ल',
    missingChoices: ['ल', 'र', 'न', 'व'],
    svg: AN_IMG('08-rakta-kulira', 'रक्तः कुलीरः')
  },
  {
    id: 'pittakacchapa', deva: 'पीतः कच्छपः', iast: 'pītaḥ kacchapaḥ', ttsText: 'पीतः कच्छपः',
    short: 'पीतः कच्छपः', meaningRu: 'жёлтая черепаха', meaningEn: 'yellow tortoise',
    gender: 'm', count: 1, fill: '#EAB308',
    syll: anChunks('पीतः कच्छपः'),
    /* त → थ: одна варга */
    typoDeva: 'पीथः कच्छपः', typoIast: 'pīthaḥ kacchapaḥ',
    maskedPrefix: 'पीतः कच्छ', maskedHidden: 'पः',
    gapDeva: 'पीतः कच्छ_ः', gapIast: 'pītaḥ kaccha_ḥ', gapAnswer: 'प',
    gapChoices: [
      { deva: 'प', iast: 'pa' }, { deva: 'फ', iast: 'pha' },
      { deva: 'ब', iast: 'ba' }, { deva: 'भ', iast: 'bha' }
    ],
    missingDisplay: 'पीतः _च्छपः', missingAnswer: 'क',
    missingChoices: ['क', 'ख', 'ग', 'च'],
    svg: AN_IMG('09-pita-kacchapa', 'पीतः कच्छपः')
  }
];

/* ============================================================================
   4. ПОСТЕР И ЕГО МЕТКИ
   ========================================================================= */
function anPosterArt() {
  /* Постер-схема: 9 ячеек 3×3. Внутри — те же картинки из img/, что и в
     карточках, поэтому подпись и рисунок всегда совпадают. */
  var art = '<rect x="4" y="4" width="312" height="212" rx="16" fill="#F8EFE6" stroke="#E5DEC9" stroke-width="1.5"/>';
  AN_WORDS.forEach(function (w, i) {
    var x = 12 + (i % 3) * 100, y = 10 + Math.floor(i / 3) * 68;
    art += '<rect x="' + x + '" y="' + y + '" width="96" height="60" rx="10" fill="#FFFFFF" stroke="#E5DEC9" stroke-width="1.2"/>' +
      '<svg x="' + (x + 2) + '" y="' + (y + 2) + '" width="92" height="56" viewBox="0 0 1 1" preserveAspectRatio="xMidYMid meet"></svg>' +
      '<foreignObject x="' + (x + 2) + '" y="' + (y + 2) + '" width="92" height="56">' +
        '<div xmlns="http://www.w3.org/1999/xhtml" style="width:92px;height:56px;display:flex;align-items:center;justify-content:center;">' +
          w.svg.replace('<img ', '<img style="max-width:92px;max-height:56px;" ') +
        '</div></foreignObject>';
  });
  return art;
}
function anPosterPins() {
  return AN_WORDS.map(function (w, i) {
    var x = 12 + (i % 3) * 100, y = 10 + Math.floor(i / 3) * 68;
    return { id: w.id, num: i + 1, x: x + 48, y: y + 30, tx: x + 48, ty: y + 14 };
  });
}

/* ============================================================================
   5. УРОК
   ========================================================================= */
SAL.registerLesson({
  key: 'LAN',
  num: 18,
  titleDeva: 'पशवः',
  titleRu: 'Животные Шримад-Бхагаватам',
  titleEn: 'Beasts of the Bhāgavata',
  topicRu: 'бык, осёл, цапля, удав, хамелеон, черепаха, краб и цветные словосочетания',
  topicEn: 'bull, donkey, heron, python, chameleon, tortoise, crab and colour phrases',
  introRu: 'Восемнадцатый урок: девять существ из «Шримад-Бхагаватам» (5-я песнь, Бхагавата-вана) — <code>वृषभः</code> бык, <code>खरः</code> осёл, <code>बकः</code> цапля, <code>अजगरः</code> удав, <code>कृकलासः</code> хамелеон, <code>कच्छपः</code> черепаха и <code>कुलीरः</code> краб. Счёта в этом уроке нет: каждое слово — одно существо. Зато цвета из уроков 3–4 работают как определение, и получается <code>रक्तः कुलीरः</code> «красный краб» и <code>पीतः कच्छपः</code> «жёлтая черепаха»; прилагательное стоит впереди и принимает мужское окончание <code>-ः</code>.',
  introEn: 'The eighteenth lesson: nine creatures from the Śrīmad Bhāgavatam (Fifth Canto, Bhāgavata-vana) — <code>vṛṣabhaḥ</code> bull, <code>kharaḥ</code> donkey, <code>bakaḥ</code> heron, <code>ajagaraḥ</code> python, <code>kṛkalāsaḥ</code> chameleon, <code>kacchapaḥ</code> tortoise and <code>kulīraḥ</code> crab. Counting is left out: one word, one creature. The colours from lessons 3–4 work as adjectives instead, giving <code>raktaḥ kulīraḥ</code> “red crab” and <code>pītaḥ kacchapaḥ</code> “yellow tortoise”; the adjective comes first and takes the masculine ending <code>-aḥ</code>.',
  aim: {
    ru: {
      main: 'Ввести и отработать девять существительных мужского рода в контексте описания животных и их цвета.',
      subs: [
        'Отработать окончание мужского рода -ः у существительного и у согласуемого прилагательного: रक्तः कुलीरः.',
        'Уточнить звуки ṣ / ś в वृषभः, कच्छपः и छ в कच्छपः, कृकलासः.',
        'Повторить цвета уроков 3–4 в роли определения, а не отдельного слова.'
      ]
    },
    en: {
      main: 'To introduce and practise nine masculine nouns in the context of describing animals and their colour.',
      subs: [
        'To drill the masculine ending -aḥ on the noun and on the agreeing adjective: raktaḥ kulīraḥ.',
        'To clarify ṣ / ś in vṛṣabhaḥ, kacchapaḥ and the cluster cch in kacchapaḥ, kṛkalāsaḥ.',
        'To recycle the colours of lessons 3–4 in their adjectival role rather than as words on their own.'
      ]
    }
  },
  gestureRu: 'покажите рукой силуэт животного: рога, уши, длинную шею или клешни',
  gestureEn: 'draw the animal’s outline in the air: horns, ears, a long neck or claws',
  prodTitleRu: 'Живая речь: назовите вслух всех {n}',
  prodTitleEn: 'Freer Production: Name All {n} Aloud',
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
    { ru: 'Есть висарга ः', en: 'Has a visarga (ः)',
      test: function (w) { return w.deva.indexOf('ः') >= 0; } },
    { ru: 'Окончание -ः (мужской род)', en: 'Ends in -aḥ (masculine)',
      test: function (w) { return w.gender === 'm'; } },
    { ru: 'Слово с цветом', en: 'A phrase with a colour',
      test: function (w) { return w.deva.indexOf(' ') >= 0; } }
  ],
  steps: [
    { wordIds: ['vrishabha', 'khara'] },
    { wordIds: ['baka', 'ajagara'] },
    { wordIds: ['krkalasa', 'kacchapa'] },
    { wordIds: ['kulira'] },
    { wordIds: ['raktakulira'] },
    { wordIds: ['pittakacchapa'] }
  ],
  hotspots: {
    figures: [
      {
        key: 'beasts',
        captionRu: 'Девять существ: семь слов и два с цветом',
        captionEn: 'Nine Creatures: Seven Words, Two with a Colour',
        viewBox: '0 0 320 220',
        art: anPosterArt(),
        pins: anPosterPins()
      }
    ]
  },
  groups: [
    { titleRu: 'Пресмыкающиеся', titleEn: 'Reptiles',
      wordIds: ['ajagara', 'krkalasa', 'kacchapa'] },
    { titleRu: 'Птицы и звери', titleEn: 'Birds and Beasts',
      wordIds: ['vrishabha', 'khara', 'baka'] },
    { titleRu: 'Живёт в воде и у воды', titleEn: 'Water and Shore',
      wordIds: ['kulira', 'kacchapa', 'baka'] },
    { titleRu: 'С цветом впереди', titleEn: 'With a Colour First',
      wordIds: ['raktakulira', 'pittakacchapa'] },
    { titleRu: 'Окончание -ः', titleEn: 'Ending -aḥ',
      wordIds: ['vrishabha', 'khara', 'baka', 'ajagara', 'krkalasa', 'kacchapa', 'kulira'] }
  ],
  categories: [
    { titleRu: 'Длинный и гибкий', titleEn: 'Long and Slithery',
      wordIds: ['ajagara', 'krkalasa'] },
    { titleRu: 'В панцире', titleEn: 'In a Shell',
      hintRu: 'कच्छपः и कुलीरः носят твёрдый покров, बकः — нет.',
      hintEn: 'kacchapaḥ and kulīraḥ wear a hard covering; bakaḥ does not.',
      wordIds: ['kacchapa', 'kulira', 'pittakacchapa', 'raktakulira'] },
    { titleRu: 'С цветом', titleEn: 'With a Colour in the Phrase',
      wordIds: ['raktakulira', 'pittakacchapa'] },
    { titleRu: 'Без цвета', titleEn: 'Without a Colour',
      wordIds: ['vrishabha', 'khara', 'baka', 'ajagara', 'krkalasa', 'kacchapa', 'kulira'] },
    { titleRu: 'Есть छ (cha) или ष (ṣa)', titleEn: 'Have छ (cha) or ष (ṣa)',
      wordIds: ['kacchapa', 'pittakacchapa', 'vrishabha'] },
    { titleRu: 'Самое короткое и самое длинное', titleEn: 'Shortest and Longest',
      hintRu: 'खरः из двух слогов, कृकलासः и कच्छपः — короткие, а रक्तः कुलीरः — длинное.',
      hintEn: 'kharaḥ has two syllables; kṛkalāsaḥ and kacchapaḥ are short, while raktaḥ kulīraḥ is long.',
      wordIds: ['khara', 'krkalasa'] },
    { titleRu: 'Все девять — мужской род', titleEn: 'All Nine Are Masculine',
      wordIds: ['vrishabha', 'khara', 'baka', 'ajagara', 'krkalasa', 'kacchapa', 'kulira',
        'raktakulira', 'pittakacchapa'] }
  ]
});
