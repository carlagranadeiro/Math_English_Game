/* ═══════════════════════════════════════════════════════════
   VOICE MATH – script.js  (bilingual EN / PT edition)
   Web Speech API: speechSynthesis + SpeechRecognition
   Target browser: Google Chrome (desktop / Android)
═══════════════════════════════════════════════════════════ */
'use strict';

/* ──────────────────────────────────────────────────────────
   1. INTERNATIONALISATION  (EN / PT)
   All user-facing strings and number-word tables live here.
   Add more languages by adding a new key to LANG.
────────────────────────────────────────────────────────── */
const LANG = {
  en: {
    code: 'en-US',
    subtitle:       'Multiplication Tables · Speak Your Answer!',
    labelDifficulty:'Difficulty',
    labelTimer:     'Time limit',
    optEasy:        'Easy (1–5)',
    optMedium:      'Medium (1–10)',
    optHard:        'Hard (1–12)',
    optNoLimit:     'No limit',
    opt5s:          '5 seconds',
    opt10s:         '10 seconds',
    opt15s:         '15 seconds',
    labelScore:     'Score',
    labelQuestion:  'Question',
    startTitle:     'Ready to play?',
    startDesc:      "You'll be asked <strong>5 multiplication questions</strong>.<br>Say your answer out loud when prompted.",
    tip1:           '🔊 Make sure your volume is on',
    tip2:           '🎤 Allow microphone access when asked',
    tip3:           '🌐 Works best in <strong>Google Chrome</strong>',
    btnStart:       'Start Game',
    btnRepeatLabel: 'Repeat',
    btnVoiceLabel:  'Answer by Voice',
    questionLabel:  'What is',
    placeholder:    '👆 Press the mic button',
    listening:      '🎤 Speak now…',
    listeningBtn:   '🔴 Listening…',
    timesUp:        "⏰ Time's up! Answer was ",
    timesUpSpeak:   "Time's up! The answer was ",
    correct:        '🎉 Correct!',
    correctSpeak:   'Correct! Well done!',
    wrong:          '❌ Wrong! The answer is ',
    wrongSpeak:     'Wrong! The correct answer is ',
    btnRestart:     'Play Again',
    resultScoreText: 'You scored {score} out of 5',
    micDenied:      'Microphone denied. Allow it in Chrome settings.',
    noSupport:      'Speech recognition not supported. Use Chrome!',
    noSupportBtn:   '🚫 Chrome Only',
    questionSpeech: (a, b) => `What is ${a} times ${b}?`,
    outcomes: [
      { min:5, emoji:'🏆', title:'Perfect Score!', stars:'⭐⭐⭐', msg:'Outstanding! Every answer correct!',      speech:'Perfect score! You are a math superstar!' },
      { min:4, emoji:'🥇', title:'Excellent!',      stars:'⭐⭐⭐', msg:'Amazing work! Almost perfect!',           speech:'Excellent job! Almost perfect!' },
      { min:3, emoji:'🥈', title:'Good Job!',       stars:'⭐⭐',   msg:'Good effort! Keep practising.',           speech:'Good job! Keep practising!' },
      { min:2, emoji:'🥉', title:'Keep Trying!',    stars:'⭐',    msg:"Don't give up – practice makes perfect!", speech:'Keep trying! Practice makes perfect!' },
      { min:0, emoji:'💪', title:'Try Again!',      stars:'',      msg:"Let's try again – you can do it!",        speech:"Don't worry! Let's try again!" },
    ],
    // Number-word tables for English
    ones: {
      zero:0, oh:0, o:0,
      one:1, two:2, three:3, four:4, five:5,
      six:6, seven:7, eight:8, nine:9,
      ten:10, eleven:11, twelve:12, thirteen:13, fourteen:14,
      fifteen:15, sixteen:16, seventeen:17, eighteen:18, nineteen:19,
    },
    tens: { twenty:20, thirty:30, forty:40, fifty:50, sixty:60, seventy:70, eighty:80, ninety:90 },
    noiseWords: ['and','a','the','um','uh','er','hmm'],
    hundredWord: 'hundred',
    thousandWord: 'thousand',
  },

  pt: {
    code: 'pt-PT',
    subtitle:       'Tabuadas · Diz a tua resposta em voz alta!',
    labelDifficulty:'Dificuldade',
    labelTimer:     'Limite de tempo',
    optEasy:        'Fácil (1–5)',
    optMedium:      'Médio (1–10)',
    optHard:        'Difícil (1–12)',
    optNoLimit:     'Sem limite',
    opt5s:          '5 segundos',
    opt10s:         '10 segundos',
    opt15s:         '15 segundos',
    labelScore:     'Pontos',
    labelQuestion:  'Pergunta',
    startTitle:     'Pronto para jogar?',
    startDesc:      'Vais responder a <strong>5 perguntas de multiplicação</strong>.<br>Diz a resposta em voz alta quando pedido.',
    tip1:           '🔊 Certifica-te que o volume está ligado',
    tip2:           '🎤 Permite o acesso ao microfone quando pedido',
    tip3:           '🌐 Funciona melhor no <strong>Google Chrome</strong>',
    btnStart:       'Começar Jogo',
    btnRepeatLabel: 'Repetir',
    btnVoiceLabel:  'Responder por Voz',
    questionLabel:  'Quanto é',
    placeholder:    '👆 Carrega no botão do microfone',
    listening:      '🎤 Fala agora…',
    listeningBtn:   '🔴 A ouvir…',
    timesUp:        '⏰ Tempo esgotado! A resposta era ',
    timesUpSpeak:   'Tempo esgotado! A resposta era ',
    correct:        '🎉 Correto!',
    correctSpeak:   'Correto! Muito bem!',
    wrong:          '❌ Errado! A resposta é ',
    wrongSpeak:     'Errado! A resposta correta é ',
    btnRestart:     'Jogar de Novo',
    resultScoreText: 'Fizeste {score} de 5',
    micDenied:      'Microfone negado. Permite-o nas definições do Chrome.',
    noSupport:      'Reconhecimento de voz não suportado. Usa o Chrome!',
    noSupportBtn:   '🚫 Só Chrome',
    questionSpeech: (a, b) => `Quanto é ${a} vezes ${b}?`,
    outcomes: [
      { min:5, emoji:'🏆', title:'Pontuação Perfeita!', stars:'⭐⭐⭐', msg:'Incrível! Todas as respostas certas!',      speech:'Pontuação perfeita! És um craque da matemática!' },
      { min:4, emoji:'🥇', title:'Excelente!',           stars:'⭐⭐⭐', msg:'Ótimo trabalho! Quase perfeito!',           speech:'Excelente! Quase perfeito!' },
      { min:3, emoji:'🥈', title:'Bom trabalho!',        stars:'⭐⭐',   msg:'Bom esforço! Continua a praticar.',         speech:'Bom trabalho! Continua a praticar!' },
      { min:2, emoji:'🥉', title:'Continua a tentar!',   stars:'⭐',    msg:'Não desistas – a prática faz a perfeição!', speech:'Continua a tentar! A prática faz a perfeição!' },
      { min:0, emoji:'💪', title:'Tenta outra vez!',     stars:'',      msg:'Vamos tentar de novo – consegues!',         speech:'Não te preocupes! Vamos tentar de novo!' },
    ],
    // Number-word tables for Portuguese (including common speech-recognition variants)
    ones: {
      zero:0, um:1, uma:1, dois:2, duas:2, três:3, tres:3, quatro:4, cinco:5,
      seis:6, sete:7, oito:8, nove:9, dez:10, onze:11, doze:12, treze:13,
      catorze:14, quatorze:14, quinze:15, dezasseis:16, dezassete:17,
      dezoito:18, dezanove:19,
    },
    tens: { vinte:20, trinta:30, quarenta:40, cinquenta:50, sessenta:60, setenta:70, oitenta:80, noventa:90 },
    noiseWords: ['e','a','o','os','as','de','da','do','um','uma','né','então','uh','er','hm'],
    hundredWord: 'cem',          // 100 exactly
    hundredsMap: {               // 200–900 in Portuguese are single words
      duzentos:200, duzentas:200, trezentos:300, trezentas:300,
      quatrocentos:400, quatrocentas:400, quinhentos:500, quinhentas:500,
      seiscentos:600, seiscentas:600, setecentos:700, setecentas:700,
      oitocentos:800, oitocentas:800, novecentos:900, novecentas:900,
      cem:100, cento:100,
    },
    thousandWord: 'mil',
  },
};

/* ──────────────────────────────────────────────────────────
   2. ACTIVE LANGUAGE  (default English)
────────────────────────────────────────────────────────── */
let activeLang = 'en';
function t() { return LANG[activeLang]; }

/* ──────────────────────────────────────────────────────────
   3. CONSTANTS
────────────────────────────────────────────────────────── */
const TOTAL_QUESTIONS = 5;
const CIRCUMFERENCE   = 2 * Math.PI * 44;

/* ──────────────────────────────────────────────────────────
   4. DOM REFERENCES
────────────────────────────────────────────────────────── */
const screens           = document.querySelectorAll('.screen');
const btnStart          = document.getElementById('btnStart');
const btnVoice          = document.getElementById('btnVoice');
const btnRepeat         = document.getElementById('btnRepeat');
const btnRestart        = document.getElementById('btnRestart');
const questionText      = document.getElementById('questionText');
const answerBox         = document.getElementById('answerBox');
const answerPlaceholder = document.getElementById('answerPlaceholder');
const answerHeard       = document.getElementById('answerHeard');
const feedbackEl        = document.getElementById('feedback');
const scoreEl           = document.getElementById('score');
const questionNumEl     = document.getElementById('questionNum');
const progressDots      = document.getElementById('progressDots');
const finalScoreEl      = document.getElementById('finalScore');
const resultEmoji       = document.getElementById('resultEmoji');
const resultTitle       = document.getElementById('resultTitle');
const resultStars       = document.getElementById('resultStars');
const resultMsg         = document.getElementById('resultMsg');
const timerRing         = document.getElementById('timerRing');
const ringFill          = document.getElementById('ringFill');
const timerText         = document.getElementById('timerText');
const difficultyEl      = document.getElementById('difficulty');
const timerSettingEl    = document.getElementById('timerSetting');
const btnLangEN         = document.getElementById('btnLangEN');
const btnLangPT         = document.getElementById('btnLangPT');

/* ──────────────────────────────────────────────────────────
   5. GAME STATE
────────────────────────────────────────────────────────── */
let state = {
  score:            0,
  questionIndex:    0,
  currentAnswer:    0,
  numA:             0,
  numB:             0,
  timerInterval:    null,
  timerSeconds:     5,
  timeLeft:         5,
  isListening:      false,
  answered:         false,
  waitingForAnswer: false,
  maxNum:           10,
  resultIndex:      0,
};

/* ──────────────────────────────────────────────────────────
   6. TEXT-TO-SPEECH
────────────────────────────────────────────────────────── */
function speak(text, onEnd) {
  window.speechSynthesis.cancel();
  const utter  = new SpeechSynthesisUtterance(text);
  utter.lang   = t().code;
  utter.rate   = 0.9;
  utter.pitch  = 1.05;
  utter.volume = 1;

  const voices = window.speechSynthesis.getVoices();
  const langCode = t().code;
  const pick =
    voices.find(v => v.lang === langCode && v.localService) ||
    voices.find(v => v.lang.startsWith(langCode.split('-')[0]) && v.localService) ||
    voices.find(v => v.lang === langCode) ||
    voices.find(v => v.lang.startsWith(langCode.split('-')[0]));
  if (pick) utter.voice = pick;

  if (onEnd) utter.onend = onEnd;
  window.speechSynthesis.speak(utter);
}

/* ──────────────────────────────────────────────────────────
   7. SPEECH RECOGNITION
────────────────────────────────────────────────────────── */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let micGranted  = false;
let micRunning  = false;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang           = t().code;
  recognition.continuous     = true;
  recognition.interimResults = true;

  recognition.onstart = () => { micGranted = true; micRunning = true; };

  recognition.onresult = (event) => {
    for (let i = state.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (result.isFinal) {
        state.resultIndex = i + 1;
        const transcript = result[0].transcript.trim();
        if (state.isListening) showTranscript(transcript);
        if (state.waitingForAnswer) handleVoiceAnswer(transcript);
      } else {
        if (state.isListening && result[0].transcript.trim()) {
          showTranscript(result[0].transcript.trim() + '…');
        }
      }
    }
  };

  recognition.onerror = (event) => {
    micRunning = false;
    if (event.error === 'not-allowed') {
      micGranted = false;
      showFeedback(t().micDenied, 'wrong');
      stopListeningUI();
    }
  };

  recognition.onend = () => {
    micRunning = false;
    const gameActive = state.questionIndex > 0 && state.questionIndex <= TOTAL_QUESTIONS;
    if (micGranted && gameActive) safeStart();
  };
}

function safeStart() {
  if (!recognition || micRunning) return;
  recognition.lang = t().code;  // update lang in case user switched
  micRunning = true;
  try { recognition.start(); }
  catch (e) { micRunning = false; }
}

function ensureMicReady() {
  return new Promise((resolve) => {
    if (micGranted) { resolve(); return; }
    const prev = recognition.onstart;
    recognition.onstart = (e) => { if (prev) prev(e); resolve(); };
    safeStart();
  });
}

function showTranscript(text) {
  answerPlaceholder.style.display = 'none';
  answerHeard.style.display       = 'inline';
  answerHeard.textContent         = '"' + text + '"';
}

/* ──────────────────────────────────────────────────────────
   8. NUMBER PARSING  — tolerant, multi-strategy
   ─────────────────────────────────────────────────────────
   Strategy overview:
     A) Extract any digit sequences and join them
     B) Word-based parser using the active language's tables
     C) Fuzzy digit extraction from anywhere in the string
     D) "Close enough" numeric match (±1 tolerance for
        speech-to-text substitution errors like "tree"→3)
────────────────────────────────────────────────────────── */

/** Normalise a transcript for comparison */
function normalise(s) {
  return s
    .toLowerCase()
    .replace(/[-–]/g, ' ')
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Remove noise/filler words from a token array */
function removeNoise(tokens) {
  const noise = new Set(t().noiseWords);
  return tokens.filter(tok => !noise.has(tok));
}

/** Language-aware word-to-integer parser */
function wordsToInt(raw) {
  const str = normalise(raw);
  const lang = t();
  const tokens = removeNoise(str.split(' ').filter(Boolean));

  let total = 0;
  let chunk = 0;

  for (const tok of tokens) {
    // Portuguese compound hundreds (duzentos, trezentos…)
    if (lang.hundredsMap && lang.hundredsMap[tok] !== undefined) {
      chunk += lang.hundredsMap[tok];
      continue;
    }
    if (tok === lang.hundredWord) {
      chunk = (chunk === 0 ? 1 : chunk) * 100;
      continue;
    }
    if (tok === lang.thousandWord) {
      total += (chunk === 0 ? 1 : chunk) * 1000;
      chunk = 0;
      continue;
    }
    if (lang.ones[tok] !== undefined) { chunk += lang.ones[tok]; continue; }
    if (lang.tens[tok] !== undefined) { chunk += lang.tens[tok]; continue; }
    // Portuguese: "cento e X" → cento already handled, e is noise, X handled next
  }
  total += chunk;
  return total > 0 ? total : NaN;
}

/**
 * Master converter: transcript → integer.
 * Returns { value: number, exact: boolean }
 */
function transcriptToNumber(raw) {
  const text = normalise(raw);

  // ── A: only digit characters (handles "56", "5 6", "5  6") ──
  const digitsOnly = text.replace(/\D/g, '');
  if (digitsOnly.length > 0 && digitsOnly.length <= 3) {
    const n = parseInt(digitsOnly, 10);
    if (!isNaN(n)) return { value: n, exact: true };
  }

  // ── B: starts with a digit ──
  const leadMatch = text.match(/^\d+/);
  if (leadMatch) return { value: parseInt(leadMatch[0], 10), exact: true };

  // ── C: word parser ──
  const fromWords = wordsToInt(text);
  if (!isNaN(fromWords)) return { value: fromWords, exact: true };

  // ── D: any digit sequence anywhere ──
  const anyMatch = text.match(/\d+/);
  if (anyMatch) return { value: parseInt(anyMatch[0], 10), exact: true };

  return { value: NaN, exact: false };
}

/* ──────────────────────────────────────────────────────────
   FUZZY MATCH HELPERS
   After the numeric parse, we also try several forgiving
   comparisons to handle accent issues and mishearing.
────────────────────────────────────────────────────────── */

/**
 * Build a set of all "acceptable" transcripts for a given answer.
 * e.g. for 56, EN includes: "fifty six", "fifty-six", "56", "5 6"
 *      for PT includes: "cinquenta e seis", "cinquenta seis", "56"
 */
function buildAcceptableSet(answer) {
  const accepted = new Set();

  // Always accept the plain number as string
  accepted.add(String(answer));

  // Build word form in active language
  const wordForm = numberToWords(answer);
  if (wordForm) {
    // Add with and without connector words
    accepted.add(normalise(wordForm));
    // Also add without "e" / "and" (handles dropped connectors)
    accepted.add(normalise(wordForm).replace(/\b(e|and)\b/g, ' ').replace(/\s+/g, ' ').trim());
  }

  return accepted;
}

/** Convert integer → word string in the active language (for answers 0–144) */
function numberToWords(n) {
  const lang = t();
  if (activeLang === 'en') return numberToWordsEN(n);
  if (activeLang === 'pt') return numberToWordsPT(n);
  return null;
}

function numberToWordsEN(n) {
  const onesArr = ['zero','one','two','three','four','five','six','seven','eight','nine',
    'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  const tensArr = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
  if (n < 20)  return onesArr[n];
  if (n < 100) return tensArr[Math.floor(n/10)] + (n % 10 ? ' ' + onesArr[n % 10] : '');
  if (n === 100) return 'one hundred';
  if (n < 200) return 'one hundred ' + numberToWordsEN(n - 100);
  // For our range (up to 144) this covers everything
  return String(n);
}

function numberToWordsPT(n) {
  const onesArr = ['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove',
    'dez','onze','doze','treze','catorze','quinze','dezasseis','dezassete','dezoito','dezanove'];
  const tensArr = ['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
  if (n < 20)  return onesArr[n];
  if (n < 100) return tensArr[Math.floor(n/10)] + (n % 10 ? ' e ' + onesArr[n % 10] : '');
  if (n === 100) return 'cem';
  if (n < 200) return 'cento e ' + numberToWordsPT(n - 100);
  return String(n);
}

/**
 * Levenshtein distance between two strings.
 * Used for fuzzy matching when the parser fails or gets close.
 */
function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1]
        ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}

/**
 * Full answer check — returns true if the transcript is a
 * reasonable match for the correct answer.
 *
 * Layers (in order of strictness):
 *   1. Exact numeric parse matches correct answer
 *   2. ±1 tolerance (mishearing "nine" as "five" for close numbers)
 *      — only for answers > 10 to avoid false positives on small numbers
 *   3. The normalised transcript is in the accepted word-form set
 *   4. Levenshtein distance ≤ 2 against the word form (typo/accent tolerance)
 *   5. The transcript CONTAINS the digit string of the answer
 */
function isAnswerCorrect(transcript, correct) {
  const norm = normalise(transcript);
  const { value: parsed } = transcriptToNumber(transcript);

  // Layer 1: exact numeric match
  if (!isNaN(parsed) && parsed === correct) return true;

  // Layer 2: ±1 tolerance for numbers > 10
  // (covers TTS mishearing e.g. "forty" as "fourteen" for 40)
  if (!isNaN(parsed) && correct > 10 && Math.abs(parsed - correct) === 1) return true;

  // Layer 3: word-form set match
  const acceptable = buildAcceptableSet(correct);
  if (acceptable.has(norm)) return true;
  // Also check if transcript *starts with* an acceptable form
  for (const acc of acceptable) {
    if (norm.startsWith(acc) || acc.startsWith(norm)) return true;
  }

  // Layer 4: Levenshtein fuzzy match against word form
  const wordForm = numberToWords(correct);
  if (wordForm) {
    const dist = levenshtein(norm, normalise(wordForm));
    // Allow up to 2 edit-distance for longer words, 1 for short
    const threshold = wordForm.length > 6 ? 2 : 1;
    if (dist <= threshold) return true;
  }

  // Layer 5: transcript contains the answer's digit string
  if (norm.replace(/\D/g,'').includes(String(correct))) return true;

  return false;
}

/* ──────────────────────────────────────────────────────────
   9. UI HELPERS
────────────────────────────────────────────────────────── */
function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function randInt(max) { return Math.floor(Math.random() * max) + 1; }

function buildDots() {
  progressDots.innerHTML = '';
  for (let i = 0; i < TOTAL_QUESTIONS; i++) {
    const d = document.createElement('div');
    d.className = 'dot';
    d.id = 'dot-' + i;
    progressDots.appendChild(d);
  }
}

function markDot(index, result) {
  const d = document.getElementById('dot-' + index);
  if (d) { d.classList.remove('current'); d.classList.add(result); }
}

function highlightCurrentDot(index) {
  document.querySelectorAll('.dot').forEach(d => d.classList.remove('current'));
  const d = document.getElementById('dot-' + index);
  if (d) d.classList.add('current');
}

function updateHUD() {
  scoreEl.textContent       = state.score;
  questionNumEl.textContent = state.questionIndex + '/' + TOTAL_QUESTIONS;
}

function showFeedback(msg, type) {
  feedbackEl.textContent = msg;
  feedbackEl.className   = 'feedback ' + type;
}

function resetAnswerBox() {
  answerBox.className             = 'answer-box';
  answerHeard.style.display       = 'none';
  answerHeard.textContent         = '';
  answerPlaceholder.style.display = '';
  answerPlaceholder.textContent   = t().placeholder;
  feedbackEl.textContent          = '';
  feedbackEl.className            = 'feedback';
}

/* ──────────────────────────────────────────────────────────
   10. LANGUAGE SWITCHING
────────────────────────────────────────────────────────── */
function applyLanguage(lang) {
  activeLang = lang;
  const L = t();

  // Update recognition language (takes effect on next safeStart)
  if (recognition) recognition.lang = L.code;

  // Update all UI strings
  document.getElementById('subtitle').textContent        = L.subtitle;
  document.getElementById('labelDifficulty').textContent = L.labelDifficulty;
  document.getElementById('labelTimer').textContent      = L.labelTimer;
  document.getElementById('optEasy').textContent         = L.optEasy;
  document.getElementById('optMedium').textContent       = L.optMedium;
  document.getElementById('optHard').textContent         = L.optHard;
  document.getElementById('optNoLimit').textContent      = L.optNoLimit;
  document.getElementById('opt5s').textContent           = L.opt5s;
  document.getElementById('opt10s').textContent          = L.opt10s;
  document.getElementById('opt15s').textContent          = L.opt15s;
  document.getElementById('labelScore').textContent      = L.labelScore;
  document.getElementById('labelQuestion').textContent   = L.labelQuestion;
  document.getElementById('startTitle').textContent      = L.startTitle;
  document.getElementById('startDesc').innerHTML         = L.startDesc;
  document.getElementById('tip1').innerHTML              = L.tip1;
  document.getElementById('tip2').innerHTML              = L.tip2;
  document.getElementById('tip3').innerHTML              = L.tip3;
  document.getElementById('btnStart').textContent        = L.btnStart;
  document.getElementById('btnRepeatLabel').textContent  = L.btnRepeatLabel;
  document.getElementById('btnVoiceLabel').textContent   = L.btnVoiceLabel;
  document.getElementById('questionLabel').textContent   = L.questionLabel;
  document.getElementById('answerPlaceholder').textContent = L.placeholder;
  document.getElementById('btnRestart').textContent      = L.btnRestart;

  // Lang buttons active state
  btnLangEN.classList.toggle('active', lang === 'en');
  btnLangPT.classList.toggle('active', lang === 'pt');

  // HTML lang attribute
  document.getElementById('htmlRoot').lang = lang;
}

btnLangEN.addEventListener('click', () => applyLanguage('en'));
btnLangPT.addEventListener('click', () => applyLanguage('pt'));

/* ──────────────────────────────────────────────────────────
   11. TIMER
────────────────────────────────────────────────────────── */
function startTimer() {
  const total = state.timerSeconds;
  if (total === 0) { timerRing.classList.add('hidden'); return; }

  timerRing.classList.remove('hidden');
  state.timeLeft = total;
  timerText.textContent = total;
  ringFill.style.strokeDashoffset = 0;
  ringFill.className = 'ring-fill';

  clearInterval(state.timerInterval);
  state.timerInterval = setInterval(() => {
    state.timeLeft--;
    timerText.textContent = state.timeLeft;
    const ratio = state.timeLeft / total;
    ringFill.style.strokeDashoffset = CIRCUMFERENCE * (1 - ratio);
    ringFill.classList.remove('warning','danger');
    if (ratio <= 0.4)      ringFill.classList.add('danger');
    else if (ratio <= 0.6) ringFill.classList.add('warning');
    if (state.timeLeft <= 0) {
      clearInterval(state.timerInterval);
      if (!state.answered) timeUp();
    }
  }, 1000);
}

function stopTimer() { clearInterval(state.timerInterval); }

function timeUp() {
  state.waitingForAnswer = false;
  stopListeningUI();
  state.answered = true;
  answerBox.classList.add('wrong');
  showFeedback(t().timesUp + state.currentAnswer, 'wrong');
  speak(t().timesUpSpeak + state.currentAnswer + '.');
  markDot(state.questionIndex - 1, 'wrong');
  setTimeout(nextQuestion, 2800);
}

/* ──────────────────────────────────────────────────────────
   12. GAME FLOW
────────────────────────────────────────────────────────── */
async function startGame() {
  state.score            = 0;
  state.questionIndex    = 0;
  state.resultIndex      = 0;
  state.maxNum           = parseInt(difficultyEl.value, 10);
  state.timerSeconds     = parseInt(timerSettingEl.value, 10);

  document.getElementById('settingsBar').style.pointerEvents = 'none';
  document.getElementById('settingsBar').style.opacity       = '.5';

  buildDots();
  updateHUD();
  showScreen('screenQuestion');

  if (recognition) {
    btnVoice.disabled = true;
    await ensureMicReady();
    btnVoice.disabled = false;
  }

  nextQuestion();
}

function nextQuestion() {
  if (state.questionIndex >= TOTAL_QUESTIONS) { endGame(); return; }

  state.answered         = false;
  state.waitingForAnswer = false;
  state.numA             = randInt(state.maxNum);
  state.numB             = randInt(state.maxNum);
  state.currentAnswer    = state.numA * state.numB;
  state.questionIndex++;

  resetAnswerBox();
  updateHUD();
  highlightCurrentDot(state.questionIndex - 1);

  document.getElementById('questionLabel').textContent = t().questionLabel;
  questionText.textContent = state.numA + ' × ' + state.numB;

  btnVoice.disabled  = true;
  btnRepeat.disabled = true;

  speak(t().questionSpeech(state.numA, state.numB), () => {
    btnVoice.disabled  = false;
    btnRepeat.disabled = false;
    startTimer();
  });
}

/* ──────────────────────────────────────────────────────────
   13. LISTENING UI
────────────────────────────────────────────────────────── */
function startListening() {
  if (!recognition) { showFeedback(t().noSupport, 'wrong'); return; }
  if (state.answered) return;

  stopTimer();
  state.isListening      = true;
  state.waitingForAnswer = true;

  btnVoice.classList.add('recording');
  btnVoice.querySelector('#btnVoiceLabel').textContent = t().listeningBtn;
  answerBox.classList.add('listening');
  answerPlaceholder.textContent = t().listening;
}

function stopListeningUI() {
  state.isListening      = false;
  state.waitingForAnswer = false;
  btnVoice.classList.remove('recording');
  btnVoice.querySelector('#btnVoiceLabel').textContent = t().btnVoiceLabel;
  answerBox.classList.remove('listening');
  answerPlaceholder.textContent = t().placeholder;
}

function stopListening() { stopListeningUI(); }

/* ──────────────────────────────────────────────────────────
   14. ANSWER HANDLING
────────────────────────────────────────────────────────── */
function handleVoiceAnswer(transcript) {
  if (state.answered) return;
  stopListeningUI();
  stopTimer();
  state.answered = true;

  answerPlaceholder.style.display = 'none';
  answerHeard.style.display       = 'inline';
  answerHeard.textContent         = '"' + transcript + '"';

  const correct = state.currentAnswer;
  const { value: parsed } = transcriptToNumber(transcript);
  const ok = isAnswerCorrect(transcript, correct);

  console.log('Heard: "' + transcript + '" → parsed: ' + parsed + ' | correct: ' + correct + ' | ok: ' + ok);

  if (ok) {
    state.score++;
    answerBox.classList.add('correct');
    showFeedback(t().correct, 'correct');
    speak(t().correctSpeak);
    markDot(state.questionIndex - 1, 'correct');
  } else {
    answerBox.classList.add('wrong');
    showFeedback(t().wrong + correct, 'wrong');
    speak(t().wrongSpeak + correct + '.');
    markDot(state.questionIndex - 1, 'wrong');
  }

  updateHUD();
  setTimeout(nextQuestion, 2800);
}

/* ──────────────────────────────────────────────────────────
   15. END GAME
────────────────────────────────────────────────────────── */
function endGame() {
  stopTimer();
  state.waitingForAnswer = false;

  if (recognition) {
    micGranted = false;
    try { recognition.stop(); } catch (e) {}
  }

  document.getElementById('settingsBar').style.pointerEvents = '';
  document.getElementById('settingsBar').style.opacity       = '';

  finalScoreEl.textContent = state.score;
  document.getElementById('resultScoreText').innerHTML =
    t().resultScoreText.replace('{score}', '<strong>' + state.score + '</strong>') + ' / <strong>5</strong>';

  const o = t().outcomes.find(x => state.score >= x.min);
  resultEmoji.textContent = o.emoji;
  resultTitle.textContent = o.title;
  resultStars.textContent = o.stars;
  resultMsg.textContent   = o.msg;
  document.getElementById('btnRestart').textContent = t().btnRestart;

  showScreen('screenResult');
  speak(o.speech);
}

/* ──────────────────────────────────────────────────────────
   16. EVENT LISTENERS
────────────────────────────────────────────────────────── */
btnStart.addEventListener('click', startGame);
btnRestart.addEventListener('click', () => showScreen('screenStart'));
btnVoice.addEventListener('click', () => {
  if (!state.isListening && !state.answered) startListening();
});
btnRepeat.addEventListener('click', () => {
  if (state.answered) return;
  stopTimer();
  btnVoice.disabled  = true;
  btnRepeat.disabled = true;
  speak(t().questionSpeech(state.numA, state.numB), () => {
    btnVoice.disabled  = false;
    btnRepeat.disabled = false;
    startTimer();
  });
});

/* ──────────────────────────────────────────────────────────
   17. INIT
────────────────────────────────────────────────────────── */
if (window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {};
}

if (!SpeechRecognition) {
  btnVoice.disabled  = true;
  btnVoice.title     = 'Speech recognition not supported. Use Google Chrome.';
  btnVoice.querySelector('#btnVoiceLabel').textContent = '🚫 Chrome Only';
}

// Apply default language and build initial dots
applyLanguage('en');
buildDots();
