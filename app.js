// ===== STATE & STORAGE =====
const STORAGE_KEY = 'nihongo_anime_v1';
const defaultState = () => ({
  xp: 0,
  streak: 0,
  lastStudyDate: null,
  lastStreakDate: null,
  dailyXp: 0,
  dailyXpDate: null,
  dailyTarget: 20,
  learnedKana: {},      // key: "hira-あ" => true
  learnedVocab: {},     // key: "salam-0" => true
  knownKanji: {},       // key: "日" => true
  quizCorrect: 0,
  quizTotal: 0,
  history: [],          // {date, text, xp}
  srs: {},             // key: vocabKey => {box, due}
  levelCur: 1,          // current level in Tebak Level game (1-100)
  levelBest: 0         // highest level reached
});

let state = loadState();
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return { ...defaultState(), ...JSON.parse(raw) };
  } catch (e) {
    return defaultState();
  }
}
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  scheduleCloudSave();
}
function todayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function yesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate()-1);
  const y = d.getFullYear();
  const m = String(d.getMonth()+1).padStart(2,'0');
  const day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}
function ensureDaily() {
  const t = todayStr();
  if (state.dailyXpDate !== t) {
    state.dailyXp = 0;
    state.dailyXpDate = t;
  }
  // streak maintenance: if last streak day is not today and not yesterday, reset
  if (state.lastStreakDate && state.lastStreakDate !== t && state.lastStreakDate !== yesterdayStr()) {
    // keep streak but it will feel broken; reset to 0
    state.streak = 0;
  }
  saveState();
}

function addXp(amount, reason) {
  ensureDaily();
  const t = todayStr();
  state.xp += amount;
  state.dailyXp += amount;
  state.dailyXpDate = t;
  state.lastStudyDate = t;
  // streak update
  if (state.lastStreakDate !== t) {
    if (state.lastStreakDate === yesterdayStr()) state.streak += 1;
    else state.streak = 1;
    state.lastStreakDate = t;
  }
  addHistory(reason, amount);
  saveState();
  renderStats();
  toast(`+${amount} XP · ${reason}`);
}

function addHistory(text, xp) {
  const d = new Date();
  const time = d.toLocaleTimeString('id-ID', {hour:'2-digit', minute:'2-digit'});
  const date = d.toLocaleDateString('id-ID', {day:'2-digit', month:'short'});
  state.history.unshift({ date: `${date}, ${time}`, text, xp });
  if (state.history.length > 40) state.history.length = 40;
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2000);
}

// ===== UTIL =====
function $(id) { return document.getElementById(id); }
function shuffle(arr) {
  const a = arr.slice();
  for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
const RENAKO_FRONT = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maskot chibi Renako">
  <!-- back hair -->
  <path d="M60 18 C31 18 15 40 17 65 C18 82 25 95 35 102 C32 89 30 76 35 65 C50 75 70 75 85 65 C90 76 88 89 85 102 C95 95 102 82 103 65 C105 40 89 18 60 18 Z" fill="#f6a8c5" stroke="#d4528d" stroke-width="3" stroke-linejoin="round"/>
  <!-- face -->
  <circle cx="60" cy="68" r="28" fill="#fff3e7" stroke="#e8b7a0" stroke-width="2"/>
  <!-- front hair -->
  <path d="M32 60 C34 36 86 36 88 60 C80 48 72 52 64 50 C68 42 63 36 60 40 C57 36 52 42 56 50 C48 52 40 48 32 60 Z" fill="#ffb3cf" stroke="#d4528d" stroke-width="3" stroke-linejoin="round"/>
  <!-- ahoge -->
  <path d="M60 24 C62 14 72 12 74 18 C68 18 64 21 63 25" fill="#ffb3cf" stroke="#d4528d" stroke-width="2" stroke-linecap="round"/>
  <!-- hairpins -->
  <rect x="21" y="55" width="15" height="6" rx="3" fill="#2b2131" transform="rotate(-14 28 58)"/>
  <rect x="84" y="55" width="15" height="6" rx="3" fill="#2b2131" transform="rotate(14 91 58)"/>
  <!-- eyes -->
  <circle cx="47" cy="70" r="7" fill="#3a2a3a"/>
  <circle cx="73" cy="70" r="7" fill="#3a2a3a"/>
  <circle cx="45" cy="68" r="2.8" fill="#fff"/>
  <circle cx="71" cy="68" r="2.8" fill="#fff"/>
  <path d="M41 60 Q47 58 53 60" fill="none" stroke="#3a2a3a" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M67 60 Q73 58 79 60" fill="none" stroke="#3a2a3a" stroke-width="2.5" stroke-linecap="round"/>
  <!-- cheeks -->
  <ellipse cx="38" cy="80" rx="5.5" ry="3" fill="#ff9fbc" opacity="0.65"/>
  <ellipse cx="82" cy="80" rx="5.5" ry="3" fill="#ff9fbc" opacity="0.65"/>
  <!-- mouth -->
  <path d="M55 83 Q60 89 65 83" fill="none" stroke="#c9587f" stroke-width="3" stroke-linecap="round"/>
  <!-- sparkle -->
  <path d="M32 34 L34 39 L39 41 L34 43 L32 48 L30 43 L25 41 L30 39 Z" fill="#ffd94d"/>
  <path d="M84 30 L85.5 33 L88.5 34.5 L85.5 36 L84 39 L82.5 36 L79.5 34.5 L82.5 33 Z" fill="#ffd94d"/>
</svg>`;
const RENAKO_BACK = `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <circle cx="60" cy="65" r="45" fill="#eef2ff" stroke="#6a55c8" stroke-width="3"/>
  <path d="M20 50 C 5 30, 5 70, 15 85" fill="none" stroke="#2b2131" stroke-width="8" stroke-linecap="round"/>
  <path d="M100 50 C 115 30, 115 70, 105 85" fill="none" stroke="#2b2131" stroke-width="8" stroke-linecap="round"/>
  <path d="M25 50 Q 60 20 95 50 Q 90 35 60 30 Q 30 35 25 50 Z" fill="#2b2131"/>
  <path d="M40 62 Q 45 56 50 62" fill="none" stroke="#6a55c8" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="75" cy="62" rx="6" ry="8" fill="#6a55c8"/>
  <circle cx="73" cy="59" r="2" fill="#fff"/>
  <ellipse cx="37" cy="72" rx="5" ry="3" fill="#c7b9ff" opacity="0.8"/>
  <ellipse cx="83" cy="72" rx="5" ry="3" fill="#c7b9ff" opacity="0.8"/>
  <path d="M52 72 Q 60 82 68 72" fill="none" stroke="#2b2131" stroke-width="3" stroke-linecap="round"/>
  <text x="52" y="28" font-size="20" fill="#ffcc00">⭐</text>
</svg>`;
let audioManifest = typeof window.AUDIO_MANIFEST !== 'undefined' ? window.AUDIO_MANIFEST : null;
if (!audioManifest) {
  fetch('audio_manifest.json').then(r=>r.json()).then(m=> audioManifest = m).catch(e=>console.log('Audio manifest not loaded'));
}

function speakJa(text) {
  if (window.__nihongoSoundOn === false) return;
  if (!audioManifest && typeof window.AUDIO_MANIFEST !== 'undefined') {
    audioManifest = window.AUDIO_MANIFEST;
  }
  let path = audioManifest ? audioManifest[text] : null;
  if (!path && audioManifest) {
    const clean = String(text || '').trim();
    for (let k in audioManifest) {
      if (k.trim() === clean || k.includes(clean) || clean.includes(k)) {
        path = audioManifest[k];
        break;
      }
    }
  }
  if (path) {
    const a = new Audio(path);
    a.play().catch(err => {
      console.log('Audio play error', err);
      fallbackTTS(text);
    });
    return;
  }
  fallbackTTS(text);
}

function fallbackTTS(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = 0.85;
  const voices = window.speechSynthesis.getVoices();
  const ja = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ja'));
  if (ja) u.voice = ja;
  window.speechSynthesis.speak(u);
}

function totalKanaLearned() {
  return Object.keys(state.learnedKana).filter(k => state.learnedKana[k]).length;
}
function totalVocabLearned() {
  return Object.keys(state.learnedVocab).filter(k => state.learnedVocab[k]).length;
}
function totalKanjiKnown() {
  return Object.keys(state.knownKanji).filter(k => state.knownKanji[k]).length;
}
function accuracy() {
  if (!state.quizTotal) return 0;
  return Math.round((state.quizCorrect / state.quizTotal) * 100);
}
function levelFromXp(xp) { return Math.floor(xp / 100) + 1; }

// ===== NAV =====
const pages = ['home','kana','kosakata','flashcard','kuis','kanji','grammar','listening','game','level','kamus','progres'];
const pageTitles = {
  home: ['Beranda', 'Belajar bahasa Jepang dengan cara yang seru dan imut ✨'],
  kana: ['Kana', 'Hafal Hiragana dan Katakana langkah demi langkah.'],
  kosakata: ['Kosakata', 'Kata-kata penting per topik dengan contoh kalimat.'],
  flashcard: ['Flashcard', 'Latih ingatan dengan kartu bolak-balik + SRS.'],
  kuis: ['Kuis & Latihan', 'Uji pemahamanmu dan kumpulkan XP.'],
  kanji: ['Kanji N5', 'Kenali kanji dasar yang paling sering dipakai.'],
  grammar: ['Tata Bahasa', 'Partikel dan pola kalimat dasar untuk pemula.'],
  listening: ['Listening', 'Latih telinga dengan audio bahasa Jepang.'],
  game: ['Mini Game', 'Belajar sambil main, biar nggak bosan.'],
  level: ['Tebak Level 1-100', 'Tantangan tebak campuran hiragana, katakana & kosakata.'],
  kamus: ['Kamus Mini', 'Cari cepat kata yang ingin kamu pelajari.'],
  progres: ['Progres Belajar', 'Lihat perkembangan dan target harianmu.']
};

function showPage(name) {
  pages.forEach(p => {
    const el = $(`page-${p}`);
    if (el) el.classList.toggle('active', p === name);
  });
  document.querySelectorAll('.nav-item[data-page]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.page === name);
  });
  const t = pageTitles[name] || ['Nihongo Anime',''];
  $('pageTitle').textContent = t[0];
  $('pageSubtitle').textContent = t[1];
  $('sidebar')?.classList?.remove('open');
  document.querySelector('.sidebar').classList.remove('open');
  window.scrollTo({top:0, behavior:'smooth'});
  // render page-specific
  if (name === 'home') renderLearningMap();
  if (name === 'progres') renderProgress();
  if (name === 'kana') renderKana();
  if (name === 'kosakata') renderVocab();
  if (name === 'flashcard') renderFlashcard();
  if (name === 'kanji') renderKanjiList();
  if (name === 'grammar') renderGrammar();
  if (name === 'listening') renderListening();
  if (name === 'game') renderGame();
  if (name === 'level') renderLevelGame();
  if (name === 'kamus') renderDict();
}

function setupNav() {
  document.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.page));
  });
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => showPage(btn.dataset.goto));
  });
  $('mobileMenuBtn').addEventListener('click', () => {
    document.querySelector('.sidebar').classList.toggle('open');
  });
  // close sidebar on outside click (mobile)
  document.addEventListener('click', (e) => {
    const sb = document.querySelector('.sidebar');
    const btn = $('mobileMenuBtn');
    if (window.innerWidth <= 980 && sb.classList.contains('open') && !sb.contains(e.target) && e.target !== btn) {
      sb.classList.remove('open');
    }
  });
}

// ===== STATS RENDER =====
function renderStats() {
  ensureDaily();
  const lvl = levelFromXp(state.xp);
  $('totalXp').textContent = state.xp;
  $('levelNum').textContent = lvl;
  $('streakCount').textContent = state.streak;
  $('dailyTargetLabel').textContent = state.dailyTarget;
  $('dailyXpTarget').textContent = state.dailyTarget;
  $('dailyXpText').textContent = state.dailyXp;
  const pct = Math.min(100, Math.round((state.dailyXp / state.dailyTarget) * 100));
  $('dailyXpFill').style.width = pct + '%';

  $('statKana').textContent = `${totalKanaLearned()} / ${HIRAGANA.length}`;
  $('statWords').textContent = totalVocabLearned();
  $('statKanji').textContent = totalKanjiKnown();
  $('statAcc').textContent = accuracy() + '%';
}

// ===== KANA =====
let currentKanaMode = 'hiragana';
let selectedKanaIndex = 0;

function kanaData() { return currentKanaMode === 'hiragana' ? HIRAGANA : KATAKANA; }
function kanaKey(char) { return `${currentKanaMode === 'hiragana' ? 'hira' : 'kata'}-${char}`; }

function renderKana() {
  const data = kanaData();
  const grid = $('kanaGrid');
  grid.innerHTML = '';
  data.forEach((item, idx) => {
    const [char, ro] = item;
    const cell = document.createElement('button');
    cell.className = 'kana-cell' + (idx === selectedKanaIndex ? ' selected' : '') + (state.learnedKana[kanaKey(char)] ? ' learned' : '');
    cell.innerHTML = `<div class="kana-char">${char}</div><div class="kana-ro">${ro}</div>`;
    cell.addEventListener('click', () => {
      selectedKanaIndex = idx;
      renderKana();
    });
    grid.appendChild(cell);
  });
  updateKanaDetail();
}

function updateKanaDetail() {
  const data = kanaData();
  const item = data[selectedKanaIndex] || data[0];
  const [char, ro, ex] = item;
  $('kanaBig').textContent = char;
  $('kanaRomaji').textContent = ro;
  $('kanaExample').textContent = ex;
  const learned = !!state.learnedKana[kanaKey(char)];
  const btn = $('markKanaLearned');
  btn.textContent = learned ? '✅ Sudah dipelajari' : 'Tandai sudah hafal';
  btn.classList.toggle('marked', learned);
}

function toggleKanaLearned() {
  const data = kanaData();
  const [char] = data[selectedKanaIndex];
  const k = kanaKey(char);
  const nowLearned = !state.learnedKana[k];
  state.learnedKana[k] = nowLearned;
  saveState();
  renderKana();
  renderStats();
  if (nowLearned) addXp(2, `Hafal kana ${char}`);
}

function playKanaAudio() {
  const data = kanaData();
  const [char] = data[selectedKanaIndex];
  speakJa(char);
}

function setupKana() {
  $('tabHiragana').addEventListener('click', () => {
    currentKanaMode = 'hiragana';
    selectedKanaIndex = 0;
    $('tabHiragana').classList.add('active');
    $('tabKatakana').classList.remove('active');
    $('kanaModeLabel').textContent = 'Hiragana';
    renderKana();
  });
  $('tabKatakana').addEventListener('click', () => {
    currentKanaMode = 'katakana';
    selectedKanaIndex = 0;
    $('tabKatakana').classList.add('active');
    $('tabHiragana').classList.remove('active');
    $('kanaModeLabel').textContent = 'Katakana';
    renderKana();
  });
  $('markKanaLearned').addEventListener('click', toggleKanaLearned);
  $('playKanaAudio').addEventListener('click', playKanaAudio);
}

// ===== VOCAB =====
let currentVocabTopic = 'salam';
const topicLabels = {
  salam: 'Salam',
  angka: 'Angka',
  hari: 'Hari',
  keluarga: 'Keluarga',
  sekolah: 'Sekolah',
  makanan: 'Makanan',
  warna: 'Warna',
  hewancha: 'Hewan',
  tempat: 'Tempat',
  tubuh: 'Anggota Tubuh',
  perasaan: 'Perasaan'
};

function vocabKey(topic, idx) { return `${topic}-${idx}`; }

function renderVocab() {
  $('vocabTopicLabel').textContent = topicLabels[currentVocabTopic];
  const list = VOCAB[currentVocabTopic];
  const wrap = $('vocabList');
  wrap.innerHTML = '';
  list.forEach((v, idx) => {
    const key = vocabKey(currentVocabTopic, idx);
    const learned = !!state.learnedVocab[key];
    const card = document.createElement('div');
    card.className = 'vocab-card';
    card.innerHTML = `
      <div style="flex:1;min-width:0">
        <div class="vocab-jp">${v.jp}</div>
        <div class="vocab-ro">${v.romaji}</div>
        <div class="vocab-id">${v.id}</div>
        <div class="vocab-ex">${v.ex}</div>
      </div>
      <div class="vocab-actions">
        <button class="icon-btn" data-act="speak" title="Dengarkan audio">🔊</button>
        <button class="icon-btn ${learned?'learned':''}" data-act="learn" title="Tandai hafal">${learned?'✅':'➕'}</button>
      </div>`;
    card.querySelector('[data-act="speak"]').addEventListener('click', () => speakJa(v.jp));
    card.querySelector('[data-act="learn"]').addEventListener('click', () => {
      const now = !state.learnedVocab[key];
      state.learnedVocab[key] = now;
      saveState();
      renderVocab();
      renderStats();
      if (now) addXp(3, `Hafal: ${v.jp}`);
    });
    wrap.appendChild(card);
  });
}

function setupVocab() {
  $('vocabTopic').addEventListener('change', e => {
    currentVocabTopic = e.target.value;
    renderVocab();
  });
}

// ===== FLASHCARD (with simple SRS) =====
let fcDeck = [];
let fcIndex = 0;
let fcFlipped = false;
let fcReviewed = 0;

function buildDeck() {
  const all = [];
  Object.keys(VOCAB).forEach(topic => {
    VOCAB[topic].forEach((v, idx) => all.push({ topic, idx, ...v, key: vocabKey(topic, idx) }));
  });
  // prioritize due cards
  const now = Date.now();
  const due = all.filter(v => state.srs[v.key] && state.srs[v.key].due <= now);
  const fresh = all.filter(v => !state.srs[v.key]);
  const rest = all.filter(v => state.srs[v.key] && state.srs[v.key].due > now);
  return shuffle(due).concat(shuffle(fresh), shuffle(rest));
}

function renderFlashcard() {
  if (!fcDeck.length) fcDeck = buildDeck();
  if (fcIndex >= fcDeck.length) {
    $('fcCardArea').innerHTML = `<div style="text-align:center;padding:40px 10px">
      <div style="font-size:3rem;margin-bottom:12px">🎉</div>
      <h3 style="color:#5a3458;margin-bottom:8px">Selesai!</h3>
      <p style="color:#7a6580;font-weight:600">Kamu sudah meninjau ${fcReviewed} kartu. Hebat!</p>
      <button class="btn-primary" id="fcRestart" style="margin-top:18px">Ulangi lagi</button>
    </div>`;
    $('fcRestart').addEventListener('click', () => {
      fcDeck = buildDeck(); fcIndex = 0; fcReviewed = 0; renderFlashcard();
    });
    $('fcCounter').textContent = `${fcDeck.length} / ${fcDeck.length}`;
    return;
  }
  const card = fcDeck[fcIndex];
  const frontIsJp = $('fcDirection').value === 'jp-id';
  $('fcCardArea').innerHTML = `
    <div class="fc-card" id="fcCard">
      <div class="fc-inner">
        <div class="fc-face fc-front">
          <div class="fc-left-box">
            <div class="fc-label">${frontIsJp ? 'Bahasa Jepang' : 'Bahasa Indonesia'}</div>
            <div class="fc-word ${frontIsJp?'':'id-word'}">${frontIsJp ? card.jp : card.id}</div>
            ${frontIsJp ? `<div class="fc-reading">${card.romaji}</div>` : ''}
            <div class="fc-hint">Klik kartu untuk membalik ↻</div>
          </div>
          <div class="fc-right-char">${RENAKO_FRONT}</div>
        </div>
        <div class="fc-face fc-back">
          <div class="fc-left-box">
            <div class="fc-label">${frontIsJp ? 'Arti & Contoh' : 'Jepang'}</div>
            <div class="fc-word ${frontIsJp?'id-word':''}">${frontIsJp ? card.id : card.jp}</div>
            <div class="fc-reading">${card.romaji}</div>
            <div style="color:#7a6580;font-weight:600;margin-top:8px;font-size:.82rem;max-width:380px">${card.ex}</div>
            <div class="fc-hint">Seberapa mudah kamu mengingatnya?</div>
          </div>
          <div class="fc-right-char">${RENAKO_BACK}</div>
        </div>
      </div>
    </div>`;
  $('fcCard').addEventListener('click', () => {
    fcFlipped = !fcFlipped;
    $('fcCard').classList.toggle('flipped', fcFlipped);
  });
  $('fcCounter').textContent = `${fcIndex+1} / ${fcDeck.length}`;
}

function rateFlashcard(rating) {
  const card = fcDeck[fcIndex];
  const s = state.srs[card.key] || { box: 0, due: 0 };
  // simpleleitner boxes in days: 0=10min,1=1d,2=3d,3=7d,4=14d
  const intervals = [10/1440, 1, 3, 7, 14];
  if (rating === 'easy') s.box = Math.min(4, s.box + 2);
  else if (rating === 'good') s.box = Math.min(4, s.box + 1);
  else s.box = 0;
  s.due = Date.now() + intervals[s.box] * 86400000;
  state.srs[card.key] = s;
  state.learnedVocab[card.key] = true;
  saveState();
  if (rating !== 'bad') addXp(rating === 'easy' ? 4 : 3, `Flashcard: ${card.jp}`);
  fcReviewed++;
  fcIndex++;
  fcFlipped = false;
  renderFlashcard();
  renderStats();
}

function setupFlashcard() {
  $('fcDirection').addEventListener('change', () => { fcFlipped=false; renderFlashcard(); });
  $('fcShuffle').addEventListener('click', () => {
    fcDeck = shuffle(fcDeck); fcIndex = 0; fcFlipped = false; renderFlashcard();
    toast('Deck diacak ulang');
  });
  $('fcBad').addEventListener('click', () => rateFlashcard('bad'));
  $('fcGood').addEventListener('click', () => rateFlashcard('good'));
  $('fcEasy').addEventListener('click', () => rateFlashcard('easy'));
  $('fcSpeak').addEventListener('click', () => {
    if (fcDeck[fcIndex]) speakJa(fcDeck[fcIndex].jp);
  });
}

// ===== QUIZ =====
let quizMode = 'multiple';
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let matchState = { left: [], right: [], selectedLeft: null, selectedRight: null, matched: 0, total: 0 };

function buildVocabPool() {
  const pool = [];
  Object.keys(VOCAB).forEach(topic => {
    VOCAB[topic].forEach(v => pool.push({ ...v, topic }));
  });
  return pool;
}

function buildMultipleQuestions() {
  const pool = buildVocabPool();
  const qs = shuffle(pool).slice(0, 8);
  return qs.map(q => {
    const wrong = shuffle(pool.filter(p => p.jp !== q.jp)).slice(0,3).map(p => p.id);
    const options = shuffle([q.id, ...wrong]);
    return { type:'multiple', prompt: q.jp, romaji: q.romaji, answer: q.id, options, speak: q.jp };
  });
}

function buildTypeQuestions() {
  const pool = buildVocabPool();
  const qs = shuffle(pool).slice(0, 8);
  return qs.map(q => ({ type:'type', prompt: q.id, answerRomaji: q.romaji.toLowerCase(), answerJp: q.jp, display: q.jp }));
}

function buildMatchRound() {
  const pool = shuffle(buildVocabPool()).slice(0, 5);
  const left = pool.map((p,i) => ({ id:i, text:p.jp, sub:p.romaji, key:i, matched:false }));
  const right = shuffle(pool.map((p,i) => ({ id:i, text:p.id, key:i, matched:false })));
  matchState = { left, right, selectedLeft:null, selectedRight:null, matched:0, total:5 };
  renderMatch();
}

function renderMatch() {
  const wrap = $('quizArea');
  wrap.innerHTML = `
    <div class="quiz-card">
      <p style="color:#7a6580;font-weight:700;margin-bottom:16px;text-align:center">Cocokkan kata Jepang dengan artinya.</p>
      <div class="match-grid">
        <div class="match-col" id="matchLeft"></div>
        <div class="match-col" id="matchRight"></div>
      </div>
      <div style="text-align:center;margin-top:18px;color:#7a6580;font-weight:700" id="matchStatus">Cocok: ${matchState.matched} / ${matchState.total}</div>
    </div>`;
  const L = $('matchLeft'); const R = $('matchRight');
  matchState.left.forEach(item => {
    const b = document.createElement('button');
    b.className = 'match-item' + (item.matched?' matched':'') + (matchState.selectedLeft===item.id?' selected':'');
    b.innerHTML = `<span>${item.text}</span>`;
    b.addEventListener('click', () => selectMatch('left', item.id));
    L.appendChild(b);
  });
  matchState.right.forEach(item => {
    const b = document.createElement('button');
    b.className = 'match-item' + (item.matched?' matched':'') + (matchState.selectedRight===item.id?' selected':'');
    b.textContent = item.text;
    b.addEventListener('click', () => selectMatch('right', item.id));
    R.appendChild(b);
  });
}

function selectMatch(side, id) {
  if (side === 'left') {
    const item = matchState.left.find(x=>x.id===id);
    if (item.matched) return;
    matchState.selectedLeft = id;
  } else {
    const item = matchState.right.find(x=>x.id===id);
    if (item.matched) return;
    matchState.selectedRight = id;
  }
  renderMatch();
  if (matchState.selectedLeft !== null && matchState.selectedRight !== null) {
    const l = matchState.selectedLeft; const r = matchState.selectedRight;
    if (l === r) {
      matchState.left.find(x=>x.id===l).matched = true;
      matchState.right.find(x=>x.id===r).matched = true;
      matchState.matched++;
      matchState.selectedLeft = null; matchState.selectedRight = null;
      state.quizCorrect++; state.quizTotal++;
      saveState();
      addXp(2, 'Cocok kata benar');
      renderStats();
      renderMatch();
      if (matchState.matched === matchState.total) {
        setTimeout(() => {
          $('quizArea').innerHTML = `<div class="quiz-result">
            <div style="font-size:3rem">🎊</div>
            <div class="quiz-score">Mantap!</div>
            <p style="color:#7a6580;font-weight:700">Semua pasangan cocok.</p>
            <button class="btn-primary" id="matchAgain" style="margin-top:18px">Main lagi</button>
          </div>`;
          $('matchAgain').addEventListener('click', startQuiz);
        }, 400);
      }
    } else {
      state.quizTotal++; saveState(); renderStats();
      // flash wrong
      const leftEl = [...$('matchLeft').children].find((_,i)=>matchState.left[i].id===l);
      const rightEl = [...$('matchRight').children].find((_,i)=>matchState.right[i].id===r);
      if (leftEl) leftEl.classList.add('wrongflash');
      if (rightEl) rightEl.classList.add('wrongflash');
      setTimeout(() => { matchState.selectedLeft=null; matchState.selectedRight=null; renderMatch(); }, 500);
    }
  }
}

function startQuiz() {
  quizScore = 0; quizIndex = 0; quizAnswered = false;
  if (quizMode === 'multiple') { quizQuestions = buildMultipleQuestions(); renderQuizQuestion(); }
  else if (quizMode === 'type') { quizQuestions = buildTypeQuestions(); renderQuizQuestion(); }
  else { buildMatchRound(); }
}

function renderQuizQuestion() {
  const wrap = $('quizArea');
  if (quizIndex >= quizQuestions.length) {
    const pct = Math.round((quizScore/quizQuestions.length)*100);
    wrap.innerHTML = `<div class="quiz-result">
      <div style="font-size:3rem">${pct>=70?'🌸':'💪'}</div>
      <div class="quiz-score">${quizScore} / ${quizQuestions.length}</div>
      <p style="color:#7a6580;font-weight:700">Akurasi ${pct}%. ${pct>=70?'Keren, lanjutkan!':'Coba lagi, pasti bisa!'}</p>
      <button class="btn-primary" id="quizAgain" style="margin-top:18px">Main lagi</button>
    </div>`;
    $('quizAgain').addEventListener('click', startQuiz);
    return;
  }
  const q = quizQuestions[quizIndex];
  quizAnswered = false;
  if (q.type === 'multiple') {
    wrap.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-progress">Soal ${quizIndex+1} dari ${quizQuestions.length}</div>
        <div class="quiz-q">${q.prompt}</div>
        <div class="quiz-sub">${q.romaji} — pilih arti yang benar</div>
        <div class="quiz-options" id="quizOptions">
          ${q.options.map(o => `<button class="quiz-opt">${o}</button>`).join('')}
        </div>
        <div class="quiz-feedback" id="quizFeedback"></div>
        <div class="quiz-next"><button class="btn-small" id="quizNext" style="display:none">Lanjut →</button></div>
      </div>`;
    wrap.querySelectorAll('.quiz-opt').forEach(btn => {
      btn.addEventListener('click', () => answerMultiple(btn, q));
    });
    $('quizNext').addEventListener('click', () => { quizIndex++; renderQuizQuestion(); });
  } else {
    wrap.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-progress">Soal ${quizIndex+1} dari ${quizQuestions.length}</div>
        <div class="quiz-q" style="font-size:1.5rem">"${q.prompt}"</div>
        <div class="quiz-sub">Ketik romajinya (contoh: ohayou gozaimasu)</div>
        <div class="type-row">
          <input class="input" id="typeAnswer" placeholder="ketik romaji..." autocomplete="off" />
          <button class="btn-primary" id="typeSubmit" style="padding:12px 20px">Cek</button>
        </div>
        <div class="quiz-feedback" id="quizFeedback"></div>
        <div class="quiz-next"><button class="btn-small" id="quizNext" style="display:none">Lanjut →</button></div>
      </div>`;
    $('typeSubmit').addEventListener('click', () => answerType(q));
    $('typeAnswer').addEventListener('keydown', (e) => { if (e.key==='Enter') answerType(q); });
    $('quizNext').addEventListener('click', () => { quizIndex++; renderQuizQuestion(); });
    $('typeAnswer').focus();
  }
}

function answerMultiple(btn, q) {
  if (quizAnswered) return;
  quizAnswered = true;
  const chosen = btn.textContent;
  const correct = chosen === q.answer;
  state.quizTotal++;
  if (correct) { state.quizCorrect++; quizScore++; addXp(5, 'Jawaban kuis benar'); }
  saveState(); renderStats();
  document.querySelectorAll('.quiz-opt').forEach(b => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add('correct');
    if (b === btn && !correct) b.classList.add('wrong');
  });
  const fb = $('quizFeedback');
  fb.className = 'quiz-feedback show ' + (correct ? 'ok' : 'ng');
  fb.textContent = correct ? '✅ Benar!' : `❌ Kurang tepat. Jawaban: ${q.answer}`;
  $('quizNext').style.display = 'inline-flex';
  speakJa(q.speak);
}

function answerType(q) {
  if (quizAnswered) return;
  const val = $('typeAnswer').value.trim().toLowerCase().replace(/\s+/g,' ');
  if (!val) return;
  quizAnswered = true;
  const ans = q.answerRomaji.replace(/\s+/g,' ');
  const correct = val === ans || val === ans.replace(/ou/g,'o').replace(/oo/g,'o');
  state.quizTotal++;
  if (correct) { state.quizCorrect++; quizScore++; addXp(6, 'Jawaban ketik benar'); }
  saveState(); renderStats();
  const fb = $('quizFeedback');
  fb.className = 'quiz-feedback show ' + (correct ? 'ok' : 'ng');
  fb.textContent = correct ? `✅ Benar! ${q.display} (${q.answerRomaji})` : `❌ Jawaban: ${q.display} (${q.answerRomaji})`;
  $('quizNext').style.display = 'inline-flex';
  $('typeSubmit').disabled = true;
  $('typeAnswer').disabled = true;
  speakJa(q.answerJp);
}

function setupQuiz() {
  document.querySelectorAll('[data-quizmode]').forEach(btn => {
    btn.addEventListener('click', () => {
      quizMode = btn.dataset.quizmode;
      document.querySelectorAll('[data-quizmode]').forEach(b => b.classList.toggle('active', b===btn));
      startQuiz();
    });
  });
}

// ===== KANJI =====
let selectedKanjiIndex = 0;

function renderKanjiList() {
  const wrap = $('kanjiList');
  wrap.innerHTML = '';
  KANJI.forEach((k, idx) => {
    const b = document.createElement('button');
    b.className = 'kanji-item' + (idx===selectedKanjiIndex?' selected':'') + (state.knownKanji[k.k]?' known':'');
    b.textContent = k.k;
    b.addEventListener('click', () => { selectedKanjiIndex = idx; renderKanjiList(); renderKanjiDetail(); });
    wrap.appendChild(b);
  });
  renderKanjiDetail();
}

function renderKanjiDetail() {
  const k = KANJI[selectedKanjiIndex];
  $('kanjiBig').textContent = k.k;
  $('kanjiMeaning').textContent = k.meaning;
  $('kanjiOn').textContent = k.on;
  $('kanjiKun').textContent = k.kun;
  $('kanjiWords').textContent = k.words;
  const known = !!state.knownKanji[k.k];
  const btn = $('markKanjiKnown');
  btn.textContent = known ? '✅ Sudah dikenal' : 'Tandai sudah dikenal';
  btn.classList.toggle('marked', known);
  // stroke demo (visual representation as repeated char in boxes)
  const sg = $('strokeGrid');
  sg.innerHTML = '';
  for (let i=1;i<=k.stroke;i++) {
    const cell = document.createElement('div');
    cell.className = 'stroke-cell active';
    cell.innerHTML = `<span>${k.k}</span><span class="step">${i}</span>`;
    sg.appendChild(cell);
  }
}

function setupKanji() {
  $('markKanjiKnown').addEventListener('click', () => {
    const k = KANJI[selectedKanjiIndex];
    const now = !state.knownKanji[k.k];
    state.knownKanji[k.k] = now;
    saveState();
    renderKanjiList();
    renderStats();
    if (now) addXp(4, `Kenal kanji ${k.k}`);
  });
  $('playKanjiAudio').addEventListener('click', () => {
    const k = KANJI[selectedKanjiIndex];
    speakJa(k.speak || k.k);
  });
}

// ===== GRAMMAR =====
let gqIndex = 0;

function renderGrammar() {
  const list = $('grammarList');
  list.innerHTML = '';
  GRAMMAR.forEach(g => {
    const card = document.createElement('div');
    card.className = 'grammar-card';
    card.innerHTML = `
      <h4>${g.title}</h4>
      <p>${g.explain}</p>
      <div class="g-examples">
        ${g.examples.map(ex => `
          <div class="g-ex">
            <div class="g-jp">${ex.jp}</div>
            <div class="g-ro">${ex.romaji}</div>
            <div class="g-id">${ex.id}</div>
          </div>`).join('')}
      </div>`;
    list.appendChild(card);
  });
  renderGrammarQuiz();
}

function renderGrammarQuiz() {
  if (gqIndex >= GRAMMAR_QUIZ.length) gqIndex = 0;
  const q = GRAMMAR_QUIZ[gqIndex];
  $('gqSentence').textContent = q.q;
  const opts = $('gqOptions');
  opts.innerHTML = '';
  $('gqFeedback').textContent = '';
  $('gqFeedback').className = 'gq-feedback';
  q.options.forEach(o => {
    const b = document.createElement('button');
    b.className = 'gq-opt';
    b.textContent = o;
    b.addEventListener('click', () => {
      if (opts.dataset.answered) return;
      opts.dataset.answered = '1';
      const correct = o === q.answer;
      state.quizTotal++;
      if (correct) { state.quizCorrect++; addXp(4, 'Latihan partikel benar'); }
      saveState(); renderStats();
      opts.querySelectorAll('.gq-opt').forEach(x => {
        x.disabled = true;
        if (x.textContent === q.answer) x.classList.add('correct');
        if (x.textContent === o && !correct) x.classList.add('wrong');
      });
      const fb = $('gqFeedback');
      fb.className = 'gq-feedback ' + (correct?'ok':'ng');
      fb.textContent = correct ? `✅ Benar! Partikel yang tepat: ${q.answer}` : `❌ Jawaban yang tepat: ${q.answer} (${q.hint})`;
    });
    opts.appendChild(b);
  });
  delete opts.dataset.answered;
}

function setupGrammar() {
  $('gqNext').addEventListener('click', () => { gqIndex = (gqIndex+1) % GRAMMAR_QUIZ.length; renderGrammarQuiz(); });
}

// ===== LISTENING =====
let listenIndex = 0;
let listenScore = 0;

function renderListening() {
  if (listenIndex >= LISTENING.length) listenIndex = 0;
  const q = LISTENING[listenIndex];
  $('listenJp').textContent = '???';
  $('listenRomaji').textContent = '(tekan tombol Putar Audio)';
  const opts = $('listenOptions');
  opts.innerHTML = '';
  $('listenFeedback').textContent = '';
  $('listenFeedback').className = 'gq-feedback';
  q.choices.forEach(c => {
    const b = document.createElement('button');
    b.className = 'listen-opt';
    b.textContent = c;
    b.addEventListener('click', () => {
      if (opts.dataset.answered) return;
      opts.dataset.answered = '1';
      const correct = c === q.answer;
      state.quizTotal++;
      if (correct) { state.quizCorrect++; listenScore++; addXp(5, 'Listening benar'); }
      saveState(); renderStats();
      $('listenJp').textContent = q.jp;
      $('listenRomaji').textContent = q.romaji;
      opts.querySelectorAll('.listen-opt').forEach(x => {
        x.disabled = true;
        if (x.textContent === q.answer) x.classList.add('correct');
        if (x.textContent === c && !correct) x.classList.add('wrong');
      });
      const fb = $('listenFeedback');
      fb.className = 'gq-feedback ' + (correct?'ok':'ng');
      fb.textContent = correct ? '✅ Benar!' : `❌ Jawaban: ${q.answer}`;
    });
    opts.appendChild(b);
  });
  delete opts.dataset.answered;
  $('listenScore').textContent = listenScore;
}

function setupListening() {
  $('listenPlay').addEventListener('click', () => {
    const q = LISTENING[listenIndex];
    speakJa(q.jp);
  });
  $('listenReveal').addEventListener('click', () => {
    const q = LISTENING[listenIndex];
    $('listenJp').textContent = q.jp;
    $('listenRomaji').textContent = q.romaji;
  });
  $('listenNext').addEventListener('click', () => {
    listenIndex = (listenIndex + 1) % LISTENING.length;
    renderListening();
  });
}

// ===== MINI GAME =====
let gameMode = 'sentence';
let sgIndex = 0;
let sgAnswer = [];
let speedTimer = null;
let speedTimeLeft = 30;
let speedScore = 0;
let speedCurrent = null;

function renderGame() {
  if (gameMode === 'sentence') renderSentenceGame();
  else renderSpeedGame();
}

function renderSentenceGame() {
  if (sgIndex >= SENTENCE_GAME.length) sgIndex = 0;
  const q = SENTENCE_GAME[sgIndex];
  sgAnswer = [];
  const wrap = $('gameArea');
  wrap.innerHTML = `
    <div class="sentence-builder">
      <div class="sb-meaning">Susun kalimat: <strong>${q.meaning}</strong></div>
      <div class="sb-answer" id="sbAnswer"><span style="color:#c7b2c0;font-weight:700">Klik kata di bawah untuk menyusun...</span></div>
      <div class="sb-words" id="sbWords"></div>
      <div class="sb-actions">
        <button class="btn-small" id="sbReset">Reset</button>
        <button class="btn-primary" id="sbCheck" style="padding:12px 24px">Cek Jawaban</button>
      </div>
      <div class="gq-feedback" id="sbFeedback" style="margin-top:16px;text-align:center"></div>
    </div>`;
  const words = shuffle(q.words.map((w,i) => ({w, i})));
  const wordsWrap = $('sbWords');
  words.forEach((obj) => {
    const b = document.createElement('button');
    b.className = 'word-chip';
    b.textContent = obj.w;
    b.dataset.i = obj.i;
    b.addEventListener('click', () => {
      if (b.classList.contains('used')) return;
      b.classList.add('used');
      sgAnswer.push({ w: obj.w, btn: b });
      renderSbAnswer();
    });
    wordsWrap.appendChild(b);
  });
  $('sbReset').addEventListener('click', () => renderSentenceGame());
  $('sbCheck').addEventListener('click', () => checkSentence(q));
}

function renderSbAnswer() {
  const box = $('sbAnswer');
  box.innerHTML = '';
  if (!sgAnswer.length) {
    box.innerHTML = `<span style="color:#c7b2c0;font-weight:700">Klik kata di bawah untuk menyusun...</span>`;
    return;
  }
  sgAnswer.forEach((item, idx) => {
    const chip = document.createElement('button');
    chip.className = 'word-chip';
    chip.textContent = item.w;
    chip.addEventListener('click', () => {
      item.btn.classList.remove('used');
      sgAnswer.splice(idx, 1);
      renderSbAnswer();
    });
    box.appendChild(chip);
  });
}

function checkSentence(q) {
  const attempt = sgAnswer.map(x=>x.w).join('');
  const correct = attempt === q.answer;
  const fb = $('sbFeedback');
  if (correct) {
    fb.className = 'gq-feedback ok';
    fb.textContent = '✅ Benar! ' + q.answer;
    addXp(8, 'Susun kalimat benar');
    state.quizCorrect++; state.quizTotal++; saveState(); renderStats();
    setTimeout(() => { sgIndex++; renderSentenceGame(); }, 1200);
  } else {
    fb.className = 'gq-feedback ng';
    fb.textContent = '❌ Belum tepat. Coba susun lagi.';
    state.quizTotal++; saveState(); renderStats();
  }
}

function renderSpeedGame() {
  const wrap = $('gameArea');
  speedScore = 0;
  speedTimeLeft = 30;
  wrap.innerHTML = `
    <div class="speed-game">
      <div class="speed-top">
        <div>⏱️ Waktu: <strong id="speedTime">30</strong>s</div>
        <div>⭐ Skor: <strong id="speedScore">0</strong></div>
      </div>
      <div class="speed-word" id="speedWord">Siap?</div>
      <div class="speed-ro" id="speedRo">Tekan Mulai untuk bermain</div>
      <div class="speed-options" id="speedOptions">
        <button class="btn-primary" id="speedStart" style="grid-column:1/-1;max-width:220px;margin:0 auto">Mulai!</button>
      </div>
    </div>`;
  $('speedStart').addEventListener('click', startSpeedRound);
}

function startSpeedRound() {
  speedScore = 0; speedTimeLeft = 30;
  $('speedScore').textContent = '0';
  $('speedTime').textContent = '30';
  nextSpeedQuestion();
  clearInterval(speedTimer);
  speedTimer = setInterval(() => {
    speedTimeLeft--;
    $('speedTime').textContent = speedTimeLeft;
    if (speedTimeLeft <= 0) {
      clearInterval(speedTimer);
      endSpeedGame();
    }
  }, 1000);
}

function nextSpeedQuestion() {
  const pool = buildVocabPool();
  const q = pool[Math.floor(Math.random()*pool.length)];
  speedCurrent = q;
  const wrong = shuffle(pool.filter(p=>p.id!==q.id)).slice(0,3).map(p=>p.id);
  const options = shuffle([q.id, ...wrong]);
  $('speedWord').textContent = q.jp;
  $('speedRo').textContent = q.romaji;
  const box = $('speedOptions');
  box.innerHTML = '';
  options.forEach(opt => {
    const b = document.createElement('button');
    b.className = 'quiz-opt';
    b.style.textAlign = 'center';
    b.textContent = opt;
    b.addEventListener('click', () => {
      if (opt === q.id) {
        speedScore++;
        $('speedScore').textContent = speedScore;
        addXp(2, 'Speed game benar');
        state.quizCorrect++; state.quizTotal++;
        saveState(); renderStats();
        nextSpeedQuestion();
      } else {
        state.quizTotal++; saveState(); renderStats();
        b.classList.add('wrong');
        // show correct briefly
        box.querySelectorAll('.quiz-opt').forEach(x => { if (x.textContent === q.id) x.classList.add('correct'); });
        setTimeout(nextSpeedQuestion, 450);
      }
    });
    box.appendChild(b);
  });
}

function endSpeedGame() {
  const wrap = $('gameArea');
  wrap.innerHTML = `
    <div class="quiz-result">
      <div style="font-size:3rem">⚡</div>
      <div class="quiz-score">${speedScore} poin</div>
      <p style="color:#7a6580;font-weight:700">Waktu habis! Kamu menjawab ${speedScore} kata dengan benar.</p>
      <button class="btn-primary" id="speedAgain" style="margin-top:18px">Main lagi</button>
    </div>`;
  $('speedAgain').addEventListener('click', renderSpeedGame);
}

function setupGame() {
  document.querySelectorAll('[data-gamemode]').forEach(btn => {
    btn.addEventListener('click', () => {
      gameMode = btn.dataset.gamemode;
      document.querySelectorAll('[data-gamemode]').forEach(b => b.classList.toggle('active', b===btn));
      clearInterval(speedTimer);
      renderGame();
    });
  });
}

// ===== LEVEL GAME (TEBAK LEVEL 1-100) =====
const KOTOBA_ALL = (function(){
  const arr = [];
  Object.keys(VOCAB).forEach(topic => VOCAB[topic].forEach(v => arr.push({jp:v.jp, romaji:v.romaji, id:v.id})));
  return arr;
})();

let levelQ = null; // current generated question

function levelTypePool(n){
  if (n <= 20)  return ['hira'];
  if (n <= 40)  return ['kata'];
  if (n <= 70)  return ['kata','koto'];
  return ['hira','kata','koto'];
}

function genLevelQuestion(){
  const types = levelTypePool(state.levelCur);
  const type = types[Math.floor(Math.random()*types.length)];
  if (type === 'hira') {
    const [c, ro, ex] = HIRAGANA[Math.floor(Math.random()*HIRAGANA.length)];
    const wrong = shuffle(HIRAGANA.map(x=>x[1]).filter(r=>r!==ro)).slice(0,3);
    levelQ = {display:c, sub:ex, prompt:'Apa bunyi huruf hiragana ini?', correct:ro, options:shuffle([ro, ...wrong]), type};
  } else if (type === 'kata') {
    const [c, ro, ex] = KATAKANA[Math.floor(Math.random()*KATAKANA.length)];
    const wrong = shuffle(KATAKANA.map(x=>x[1]).filter(r=>r!==ro)).slice(0,3);
    levelQ = {display:c, sub:ex, prompt:'Apa bunyi huruf katakana ini?', correct:ro, options:shuffle([ro, ...wrong]), type};
  } else {
    const k = KOTOBA_ALL[Math.floor(Math.random()*KOTOBA_ALL.length)];
    const wrong = shuffle(KOTOBA_ALL.map(x=>x.id).filter(x=>x!==k.id)).slice(0,3);
    levelQ = {display:k.jp, sub:k.romaji, prompt:'Apa arti kata ini?', correct:k.id, options:shuffle([k.id, ...wrong]), type};
  }
}

function renderLevelGame(){
  state.levelCur = Math.max(1, Math.min(100, state.levelCur || 1));
  const wrap = $('levelArea');
  if (!levelQ) genLevelQuestion();
  const q = levelQ;
  const stage = state.levelCur <= 20 ? 'Hiragana' : state.levelCur <= 40 ? 'Katakana' : state.levelCur <= 70 ? 'Katakana + Kosakata' : 'Campuran Total';
  const pct = Math.round(((state.levelCur-1)/99)*100);
  wrap.innerHTML = `
    <div class="level-hud">
      <div class="level-hud-item"><span class="l-hud-label">Level</span><span class="l-hud-val">${state.levelCur}<em>/100</em></span></div>
      <div class="level-hud-item"><span class="l-hud-label">Tahap</span><span class="l-hud-val">${stage}</span></div>
      <div class="level-hud-item"><span class="l-hud-label">Rekor</span><span class="l-hud-val">${state.levelBest || 0}</span></div>
    </div>
    <div class="level-progress"><div class="level-progress-fill" style="width:${pct}%"></div></div>
    <p class="level-prompt">${q.prompt}</p>
    <div class="level-display" id="levelDisplay">${q.display}</div>
    <div class="level-sub" id="levelSub">${q.sub || ''}</div>
    <div class="level-options" id="levelOptions">
      ${q.options.map((o,i)=>`<button class="level-opt" data-opt="${i}">${o}</button>`).join('')}
    </div>
    <div class="gq-feedback" id="levelFeedback" style="margin-top:14px;text-align:center"></div>`;
  document.querySelectorAll('#levelOptions .level-opt').forEach(btn => {
    btn.addEventListener('click', () => answerLevel(parseInt(btn.dataset.opt,10)));
  });
  if (q.type !== 'koto') speakJa(q.display); else speakJa(q.display.slice(0,8));
}

function answerLevel(idx){
  const q = levelQ;
  const chosen = q.options[idx];
  const fb = $('levelFeedback');
  const btns = document.querySelectorAll('#levelOptions .level-opt');
  if (chosen === q.correct) {
    btns[idx].classList.add('ok');
    fb.className = 'gq-feedback ok';
    fb.textContent = state.levelCur >= 100 ? '🏆 SEMPURNA! Level 100 selesai!' : '✅ Benar! Naik ke level berikutnya';
    addXp(5, 'Tebak level ' + state.levelCur + ' benar');
    state.quizCorrect++; state.quizTotal++;
    if (state.levelCur < 100) {
      state.levelCur++;
      state.levelBest = Math.max(state.levelBest, state.levelCur);
    }
    saveState(); renderStats();
    setTimeout(() => {
      levelQ = null;
      if (state.levelCur > 100) state.levelCur = 100;
      renderLevelGame();
    }, 900);
  } else {
    btns[idx].classList.add('ng');
    btns.forEach(b => { if (q.options[parseInt(b.dataset.opt,10)] === q.correct) b.classList.add('ok'); });
    fb.className = 'gq-feedback ng';
    fb.innerHTML = '❌ Belum! Jawabannya: <strong>' + q.correct + '</strong>. <button class="btn-small" id="levelRetry" style="margin-left:8px">Coba lagi</button>';
    state.quizTotal++;
    saveState();
    $('levelRetry').addEventListener('click', () => { levelQ = null; renderLevelGame(); });
  }
}

function setupLevelGame(){
  // no static elements; all rendered dynamically
}

// ===== LEARNING MAP (PETA BELAJAR) =====
const LEARN_STEPS = [
  {n:1, ico:'あ', name:'Hiragana', page:'kana', desc:'Fondasi paling awal: huruf baca lengkap (dasar, dakuon, handakuon, yoon). Tanpa ini, hal lain nggak bisa dimulai.'},
  {n:2, ico:'カ', name:'Katakana', page:'kana', desc:'Huruf kedua untuk kata serapan asing (kopi, TV, robot). Pelajari setelah hiragana lancar.'},
  {n:3, ico:'📚', name:'Kosakata Dasar', page:'kosakata', desc:'Kata per topik: salam, angka, hari, keluarga, makanan. Mulai dari topik paling sering dipakai.'},
  {n:4, ico:'📖', name:'Tata Bahasa Dasar', page:'grammar', desc:'Partikel (wa, ga, wo) dan pola kalimat sederhana biar bisa menyusun kalimat sendiri.'},
  {n:5, ico:'🃏', name:'Flashcard SRS', page:'flashcard', desc:'Ulangi materi yang belum hafal dengan kartu pintar. Lakukan 10-15 menit tiap hari.'},
  {n:6, ico:'🎧', name:'Listening', page:'listening', desc:'Latih telinga: dengar audio Jepang lalu pilih artinya. Kombinasi dengan kuis.'},
  {n:7, ico:'漢', name:'Kanji N5', page:'kanji', desc:'Kanji dasar paling sering muncul. Kenali bentuk + arti + cara bacanya.'},
  {n:8, ico:'🎮', name:'Mini Game', page:'game', desc:'Susun kalimat & speed quiz. Cara menyegarkan ulang materi tanpa terasa belajar.'},
  {n:9, ico:'🏆', name:'Tebak Level 1-100', page:'level', desc:'Tantangan akhir: tebak campuran hiragana, katakana & kosakata sampai level 100!'}
];

function stepDone(s){
  switch(s.page){
    case 'kana':
      // step1 hiragana: all hiragana learned; step2 katakana: all katakana learned
      const key = s.n === 1 ? 'hiragana' : 'katakana';
      const data = key === 'hiragana' ? HIRAGANA : KATAKANA;
      return data.every(([c]) => state.learnedKana[(key==='hiragana'?'hira':'kata')+'-'+c]);
    case 'kosakata': return totalVocabLearned() >= 30;
    case 'grammar': return state.quizCorrect >= 10;
    case 'flashcard': return totalVocabLearned() >= 15;
    case 'listening': return state.quizTotal >= 15;
    case 'kanji': return totalKanjiKnown() >= 10;
    case 'game': return state.quizTotal >= 30;
    case 'level': return (state.levelBest || 0) >= 50;
    default: return false;
  }
}

function renderLearningMap(){
  const wrap = $('learnMap');
  if (!wrap) return;
  const firstOpen = LEARN_STEPS.findIndex(s => !stepDone(s));
  wrap.innerHTML = LEARN_STEPS.map(s => {
    const done = stepDone(s);
    const isNext = s.n === (firstOpen === -1 ? 99 : firstOpen + 1);
    return `
    <div class="map-step ${done?'map-done':''} ${isNext?'map-next':''}" data-goto="${s.page}">
      <div class="map-num">${done ? '✓' : s.n}</div>
      <div class="map-body">
        <div class="map-title"><span class="map-ico">${s.ico}</span> ${s.name} ${isNext && !done ? '<span class="map-next-tag">← mulai dari sini</span>' : ''}</div>
        <p>${s.desc}</p>
      </div>
      <div class="map-go">${done ? 'Lanjut' : 'Mulai'}</div>
    </div>`;
  }).join('');
  document.querySelectorAll('#learnMap .map-step').forEach(el => {
    el.addEventListener('click', () => showPage(el.dataset.goto));
  });
}
function buildDictIndex() {
  const idx = [];
  Object.keys(VOCAB).forEach(topic => {
    VOCAB[topic].forEach(v => idx.push({ ...v, type:'Kosakata', topic: topicLabels[topic] }));
  });
  KANJI.forEach(k => {
    idx.push({ jp:k.k, romaji:k.on.split('、')[0], id:k.meaning, type:'Kanji', topic:'Kanji N5', ex:k.words.split('\n')[0] });
  });
  // add kana as entries (searchable by romaji)
  HIRAGANA.forEach(([c,r,ex]) => idx.push({ jp:c, romaji:r, id:`Hiragana ${r}`, type:'Kana', topic:'Hiragana', ex }));
  KATAKANA.forEach(([c,r,ex]) => idx.push({ jp:c, romaji:r, id:`Katakana ${r}`, type:'Kana', topic:'Katakana', ex }));
  return idx;
}
const DICT = buildDictIndex();

function renderDict() {
  const q = $('dictSearch').value.trim().toLowerCase();
  const wrap = $('dictResults');
  let items = DICT;
  if (q) {
    items = DICT.filter(it =>
      it.jp.includes(q) ||
      it.romaji.toLowerCase().includes(q) ||
      it.id.toLowerCase().includes(q) ||
      (it.topic && it.topic.toLowerCase().includes(q))
    );
  } else {
    // show only vocab by default (not all kana) to keep it clean
    items = DICT.filter(it => it.type === 'Kosakata' || it.type === 'Kanji');
  }
  wrap.innerHTML = '';
  if (!items.length) {
    wrap.innerHTML = `<div style="color:#7a6580;font-weight:700;padding:20px 0">Tidak ditemukan. Coba kata lain.</div>`;
    return;
  }
  items.slice(0, 60).forEach(it => {
    const el = document.createElement('div');
    el.className = 'dict-item';
    el.innerHTML = `
      <div class="dict-jp">${it.jp}</div>
          <div class="dict-ro">${it.romaji}</div>
          <div class="dict-id">${it.id}</div>
          ${it.ex ? `<div style="font-size:.74rem;color:#8a7587;margin-top:6px;line-height:1.6">${it.ex}</div>` : ''}
          <div class="dict-meta">${it.type} · ${it.topic}</div>`;
    el.addEventListener('click', () => { if (it.jp) speakJa(it.jp.length <= 8 ? it.jp : it.jp.slice(0,8)); });
    wrap.appendChild(el);
  });
}

function setupDict() {
  $('dictSearch').addEventListener('input', renderDict);
}

// ===== PROGRESS =====
function renderProgress() {
  ensureDaily();
  $('progStreak').textContent = state.streak;
  $('progXp').textContent = state.xp;
  $('progLevel').textContent = levelFromXp(state.xp);
  $('progKana').textContent = totalKanaLearned();
  $('progVocab').textContent = totalVocabLearned();
  $('progKanji').textContent = totalKanjiKnown();
  $('progQuiz').textContent = `${accuracy()}% (${state.quizCorrect}/${state.quizTotal})`;
  $('progTarget').value = state.dailyTarget;

  const pct = Math.min(100, Math.round((state.dailyXp / state.dailyTarget) * 100));
  const ring = $('dailyRing');
  ring.style.background = `conic-gradient(#ff7eb3 ${pct}%, #f0deea ${pct}%)`;
  $('dailyRingText').textContent = pct + '%';
  $('progDailyXp').textContent = state.dailyXp;
  $('progDailyTarget').textContent = state.dailyTarget;
  $('progDailyMsg').textContent = pct >= 100 ? 'Target tercapai! Mantap 🌸' : `Kurang ${Math.max(0, state.dailyTarget - state.dailyXp)} XP lagi.`;

  const hist = $('historyList');
  hist.innerHTML = '';
  if (!state.history.length) {
    hist.innerHTML = `<div style="color:#a0899a;font-weight:600;font-size:.85rem">Belum ada aktivitas. Yuk mulai belajar!</div>`;
    return;
  }
  state.history.slice(0,20).forEach(h => {
    const el = document.createElement('div');
    el.className = 'history-item';
    el.innerHTML = `<div class="h-top"><span>${h.text}</span><span style="color:#ff7eb3">+${h.xp}</span></div><div class="h-meta">${h.date}</div>`;
    hist.appendChild(el);
  });
}

function setupProgress() {
  $('saveTarget').addEventListener('click', () => {
    const v = parseInt($('progTarget').value, 10);
    if (v && v >= 5 && v <= 500) {
      state.dailyTarget = v;
      saveState();
      renderStats();
      renderProgress();
      toast('Target harian disimpan');
    } else {
      toast('Masukkan target 5-500 XP');
    }
  });
  $('resetProgress').addEventListener('click', () => {
    if (confirm('Reset semua progres belajar? (XP, streak, hafalan akan dihapus)')) {
      state = defaultState();
      saveState();
      renderStats();
      renderProgress();
      renderKana(); renderVocab(); renderKanjiList();
      toast('Progres direset');
    }
  });
}

// ===== GOOGLE LOGIN (Firebase, optional) =====
let firebaseReady = false;
let firebaseAuth = null;
let firebaseDb = null;
let currentUser = null;
let cloudSaveTimer = null;
let applyingCloudState = false;

function firebaseIsConfigured() {
  const cfg = window.FIREBASE_CONFIG || {};
  return !!(window.FIREBASE_ENABLED && window.firebase && cfg.apiKey && !String(cfg.apiKey).startsWith('PASTE_') && cfg.projectId && !String(cfg.projectId).startsWith('PASTE_'));
}

function initFirebaseAuth() {
  const btn = document.getElementById('authBtn');
  const menu = document.getElementById('authMenu');
  const logoutBtn = document.getElementById('logoutBtn');

  if (btn) {
    btn.addEventListener('click', async () => {
      if (!firebaseIsConfigured()) {
        toast('Login belum aktif. Isi firebase-config.js dulu (lihat panduan).');
        return;
      }
      if (currentUser) {
        menu?.classList.toggle('hidden');
        return;
      }
      const provider = new firebase.auth.GoogleAuthProvider();
      try {
        await firebaseAuth.signInWithPopup(provider);
      } catch (e) {
        console.error('Login error', e);
        const code = e && e.code ? e.code : '';
        // Popup diblokir / tidak didukung -> fallback ke redirect
        if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request' || code === 'auth/operation-not-supported-in-this-environment') {
          try {
            await firebaseAuth.signInWithRedirect(provider);
            return;
          } catch (e2) {
            console.error('Redirect login error', e2);
            toast('Gagal login Google: ' + ((e2 && e2.code) || 'coba lagi'));
            return;
          }
        }
        const pesan = {
          'auth/unauthorized-domain': 'Domain web ini belum diizinkan di Firebase (Authorized domains).',
          'auth/operation-not-allowed': 'Login Google belum diaktifkan di Firebase Authentication.',
          'auth/popup-closed-by-user': 'Popup login ditutup sebelum selesai.',
          'auth/popup-blocked': 'Popup login diblokir browser. Izinkan popup lalu coba lagi.',
        };
        toast(pesan[code] || ('Gagal login Google: ' + (code || 'coba lagi')));
      }
    });
  }
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try { await firebaseAuth.signOut(); } catch (e) { console.error(e); }
      menu?.classList.add('hidden');
    });
  }
  document.addEventListener('click', (e) => {
    const wrap = document.querySelector('.auth-wrap');
    if (wrap && !wrap.contains(e.target)) menu?.classList.add('hidden');
  });

  if (!firebaseIsConfigured()) {
    renderAuthUI();
    return;
  }

  try {
    if (!firebase.apps.length) firebase.initializeApp(window.FIREBASE_CONFIG);
    firebaseAuth = firebase.auth();
    firebaseDb = firebase.firestore();
    firebaseReady = true;
    firebaseAuth.onAuthStateChanged(handleAuthStateChange);
    // Tangkap hasil redirect login (fallback saat popup diblokir)
    firebaseAuth.getRedirectResult().catch((e) => {
      if (!e) return;
      console.error('Redirect result error', e);
      const code = e.code || '';
      if (code && code !== 'auth/no-auth-event') {
        toast('Gagal login Google: ' + code);
      }
    });
  } catch (e) {
    console.error('Firebase init error', e);
    firebaseReady = false;
  }
  renderAuthUI();
}

const RENAKO_MOTIVATIONS = [
  "Setiap hari 10 menit juga ngefek. 頑張って！🌸",
  "Jangan cuma dipikirin, langsung dicoba. 使ってみよう！💪",
  "Salah itu tanda lo lagi ngejaga. 大丈夫だよ！🚀",
  "10 kata yang dipakai terus, lebih nempel daripada 100 kata yang cuma dihafal. 毎日少し！🌱",
  "Listening 5 menit sehari, 30 hari jadi 150 menit. Lumayan! 聞き続けよう！👂",
  "Gak usah nunggu siap, mulai aja dari yang paling dasar. 始めること！⚡",
  "Nanya lebih baik daripada stuck diem. 聞こう！📚",
  "Gak paham hari ini, besok bakal lebih paham. 明日も頑張ろう！🌤️",
  "Baca, dengerin, cobain ngomong. Ulangi terus. 繰り返そう！🔄",
  "Anime/J-drama bukan cuma buat hiburan, bisa jadi alat belajar juga. 楽しもう！🎬",
  "Eka/i/ka/ku/ki/ke/ko/ko, hafalin pelan-pelan. かな、もっと！🔤",
  "Salah ekan/okon/kan itu normal, itu bagian dari belajar. 大丈夫！✅",
  "Satu kalimat hari ini, besok jadi dua. Chibi Renako approve. 🌸",
  "Konsistensi kecil tiap hari > begadang narget 10 jam. 毎日！💯",
  "Kata kerja itu bisa ngubah mood, belajar satu per satu. 動詞、ゆっくり！🏃",
  "Gak usah malu salah, yang malu itu cuma lo sendiri. 恥ずかしいのは自分だけ！😎",
  "Hafal 5 kata, bikin 1 kalimat. Ulangi. 文を作る！🧩",
  "Belajar bahasa itu kayak ngecharge HP, tiap hari dikit-dikit. 充電中！🔋",
  "Gak perlu cepat, asal tiap hari maju. 少しずつ、前に！🚀",
  "Nonton 1 scene pakai sub Jepang, besok lebih paham. 見よう！📺",
  "Kanji itu gambar cerita, bukan hantu. 漢字、友達！👀",
  "Yang penting bukan sempurna, tapi konsisten. 完璧じゃなくて、続けること！🌟",
  "Kalau stuck 5 menit, pindah soal dulu, nanti balik. 後で戻る！⏩",
  "Salah grammar itu tanda lo lagi ngejaga batas. 文法、練習中！🛠️",
  "Setiap soal yang lo kerjain, besok bakal lebih gampang. 問題を解く！✏️",
  "Dengerin sekali lagi, besok jadi lebih jernih. もう一度！🎧",
  "Jangan bandingkan sama yang lain, bandingkan sama kemarin. 昨日より！📈",
  "Hafalan itu kayak namanan, dikit-dikit jadi kuat. 単語、食べよう！🍙",
  "Lo udah mulai, itu lebih jauh dari yang masih cuma ngerencanain. 始めた！🏁",
  "Gak usah takut salah, yang takut itu cuma lo sendiri. 大丈夫、聞こう！🗣️",
  "Satu kata baru hari ini, besok jadi senjata. 新語、使おう！⚔️",
  "Belajar bahasa itu maraton, bukan sprint. 長距離！🏃‍♂️",
  "Kalau capek, istirahat, tapi besok balik lagi. 明日、また！☀️",
  "Kata-kata itu kayak kunci, makin banyak makin banyak pintu yang bisa dibuka. キー、もっと！🔑",
  "Gak usah nunggu mood, mulai aja. モードじゃなくて、行動！⚡",
  "Setiap hari 1 soal, 1 bulan jadi 30 soal. 問題を続ける！📊",
  "Salah ekan/okon/kan? Gak apa-apa, yang penting belajar. 大丈夫、次！✅",
  "Lo nanya, lo maju. Lo ngomong, lo kuat. 聞いて、話して！🗣️",
  "Niat besar, langkah kecil. 大きな目標、小さな一歩！🌱",
  "Belajar itu investasi, bukan beban. 投資中！💎"
];

function renderRenakoGreeting() {
  const charEl = document.getElementById('renakoChar');
  const bubble = document.getElementById('renakoBubble');
  if (!charEl || !bubble) return;

  charEl.innerHTML = RENAKO_FRONT;

  if (currentUser) {
    const full = currentUser.displayName || (currentUser.email ? currentUser.email.split('@')[0] : '') || 'Kawan';
    const nama = full.trim().split(/\s+/)[0];
    const year = new Date().getFullYear();
    const dayOfYear = Math.floor((Date.now() - new Date(year, 0, 0)) / 86400000);
    const motivation = RENAKO_MOTIVATIONS[dayOfYear % RENAKO_MOTIVATIONS.length];
    bubble.textContent = `Halo, ${nama}! ${motivation}`;
  } else {
    bubble.textContent = 'Login terlebih dahulu untuk menyimpan progresmu 🌸';
  }
}

function renderAuthUI() {
  const btn = document.getElementById('authBtn');
  const btnText = document.getElementById('authBtnText');
  const icon = btn?.querySelector('.auth-btn-icon');
  const menu = document.getElementById('authMenu');
  const avatar = document.getElementById('authAvatar');
  const nameEl = document.getElementById('authName');
  const emailEl = document.getElementById('authEmail');
  const note = document.getElementById('authSyncNote');

  renderRenakoGreeting();

  if (!btn) return;

  if (!firebaseIsConfigured()) {
    btnText.textContent = 'Login';
    btn.title = 'Login Google (belum dikonfigurasi)';
    if (icon) { icon.style.display = ''; icon.textContent = 'G'; }
    if (avatar) avatar.classList.add('hidden');
    if (note) note.textContent = 'Login Google belum diaktifkan (perlu konfigurasi Firebase).';
    return;
  }

  if (currentUser) {
    const display = currentUser.displayName || 'Akun Google';
    btnText.textContent = display.split(' ')[0].slice(0, 12);
    btn.title = 'Akun: ' + display;
    btn.classList.add('logged-in');
    if (icon) icon.style.display = 'none';
    if (avatar) {
      if (currentUser.photoURL) { avatar.src = currentUser.photoURL; avatar.classList.remove('hidden'); }
      else { avatar.classList.add('hidden'); if (icon) { icon.style.display=''; icon.textContent = (display[0]||'U').toUpperCase(); } }
    }
    if (nameEl) nameEl.textContent = display;
    if (emailEl) emailEl.textContent = currentUser.email || '';
    if (note) note.textContent = 'Progres belajar tersinkron ke akun ini.';
  } else {
    btnText.textContent = 'Login';
    btn.title = 'Login dengan Google';
    btn.classList.remove('logged-in');
    if (icon) { icon.style.display = ''; icon.textContent = 'G'; }
    if (avatar) avatar.classList.add('hidden');
    menu?.classList.add('hidden');
    if (note) note.textContent = 'Login untuk simpan progres ke akun Google.';
  }
}

async function handleAuthStateChange(user) {
  currentUser = user || null;
  renderAuthUI();
  if (currentUser) {
    toast('Login sebagai ' + (currentUser.displayName || currentUser.email || 'user'));
    await loadCloudStateAndMerge();
  } else {
    // signed out: keep local state as-is
  }
}

function mergeStates(local, cloud) {
  // pick the "richer" state; merge known maps so nothing is lost
  const merged = { ...defaultState(), ...cloud, ...local };
  const mergeMap = (a,b) => ({ ...(a||{}), ...(b||{}) });
  merged.learnedKana = mergeMap(cloud.learnedKana, local.learnedKana);
  merged.learnedVocab = mergeMap(cloud.learnedVocab, local.learnedVocab);
  merged.knownKanji = mergeMap(cloud.knownKanji, local.knownKanji);
  merged.srs = { ...(cloud.srs||{}), ...(local.srs||{}) };
  merged.xp = Math.max(Number(local.xp||0), Number(cloud.xp||0));
  merged.quizCorrect = Math.max(Number(local.quizCorrect||0), Number(cloud.quizCorrect||0));
  merged.quizTotal = Math.max(Number(local.quizTotal||0), Number(cloud.quizTotal||0));
  merged.levelBest = Math.max(Number(local.levelBest||0), Number(cloud.levelBest||0));
  merged.levelCur = Math.max(Number(local.levelCur||1), Number(cloud.levelCur||1));
  merged.streak = Math.max(Number(local.streak||0), Number(cloud.streak||0));
  // keep most recent daily/streak dates
  merged.lastStudyDate = (local.lastStudyDate > cloud.lastStudyDate ? local.lastStudyDate : cloud.lastStudyDate) || local.lastStudyDate || cloud.lastStudyDate || null;
  merged.lastStreakDate = (local.lastStreakDate > cloud.lastStreakDate ? local.lastStreakDate : cloud.lastStreakDate) || local.lastStreakDate || cloud.lastStreakDate || null;
  merged.dailyXpDate = (local.dailyXpDate > cloud.dailyXpDate ? local.dailyXpDate : cloud.dailyXpDate) || local.dailyXpDate || cloud.dailyXpDate || null;
  if (merged.dailyXpDate === local.dailyXpDate && merged.dailyXpDate === cloud.dailyXpDate) {
    merged.dailyXp = Math.max(Number(local.dailyXp||0), Number(cloud.dailyXp||0));
  } else if (merged.dailyXpDate === local.dailyXpDate) {
    merged.dailyXp = Number(local.dailyXp||0);
  } else {
    merged.dailyXp = Number(cloud.dailyXp||0);
  }
  // merge history (newest-first, dedupe by text+date+xp)
  const seen = new Set();
  const hist = [];
  [...(local.history||[]), ...(cloud.history||[])].forEach(h => {
    const k = (h.date||'')+'|'+(h.text||'')+'|'+(h.xp||'');
    if (seen.has(k)) return; seen.add(k); hist.push(h);
  });
  merged.history = hist.slice(0,40);
  return merged;
}

async function loadCloudStateAndMerge() {
  if (!firebaseReady || !currentUser || !firebaseDb) return;
  try {
    const ref = firebaseDb.collection('users').doc(currentUser.uid);
    const snap = await ref.get();
    if (snap.exists) {
      const cloud = snap.data().state || {};
      const merged = mergeStates(state, cloud);
      applyingCloudState = true;
      state = merged;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      applyingCloudState = false;
      refreshAllUI();
      toast('Progres akun dimuat & disinkronkan.');
      // push merged back so cloud has union
      await ref.set({ state: merged, updatedAt: firebase.firestore.FieldValue.serverTimestamp(), email: currentUser.email || null }, { merge: true });
    } else {
      // first time: push local to cloud
      await ref.set({ state: state, updatedAt: firebase.firestore.FieldValue.serverTimestamp(), email: currentUser.email || null, createdAt: firebase.firestore.FieldValue.serverTimestamp() }, { merge: true });
      // lapor user baru (log ke Firestore logs/new_users)
      try {
        await firebaseDb.collection('logs/new_users').doc(currentUser.uid).set({
          uid: currentUser.uid,
          email: currentUser.email || null,
          name: currentUser.displayName || '',
          at: firebase.firestore.FieldValue.serverTimestamp()
        }, { merge: true });
      } catch (e) { console.warn('Gagal lapor user baru:', e); }
      toast('Akun baru terhubung! Progres lokal disimpan. Selamat datang 🌸');
    }
  } catch (e) {
    console.error('Cloud load error', e);
    toast('Gagal sinkron cloud (cek Firestore rules/config).');
  }
}

function scheduleCloudSave() {
  if (!firebaseReady || !currentUser || !firebaseDb || applyingCloudState) return;
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(async () => {
    try {
      await firebaseDb.collection('users').doc(currentUser.uid).set({
        state: state,
        updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
        email: currentUser.email || null
      }, { merge: true });
    } catch (e) {
      console.error('Cloud save error', e);
    }
  }, 1500);
}

function refreshAllUI() {
  try { renderStats(); } catch(e){}
  try { renderKana(); } catch(e){}
  try { renderVocab(); } catch(e){}
  try { renderFlashcard(); } catch(e){}
  try { renderKanjiList(); } catch(e){}
  try { renderGrammar(); } catch(e){}
  try { renderListening(); } catch(e){}
  try { renderGame(); } catch(e){}
  try { renderLevelGame(); } catch(e){}
  try { renderDict(); } catch(e){}
  try { renderProgress(); } catch(e){}
}

// ===== UPDATE / MAINTENANCE NOTICE =====
const STATUS_URL = 'status.json';
let _statusBaselineVersion = null;

async function checkSiteStatus(manual = false) {
  try {
    const res = await fetch(STATUS_URL + '?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const status = await res.json();
    const overlay = document.getElementById('maintenanceOverlay');
    const msg = document.getElementById('maintenanceMsg');
    const banner = document.getElementById('updateBanner');

    // maintenance mode
    if (status.maintenance) {
      if (msg) msg.textContent = status.message || 'Web sedang diperbarui. Coba lagi sebentar ya!';
      if (overlay) overlay.classList.remove('hidden');
    } else {
      if (overlay) overlay.classList.add('hidden');
    }

    // version banner: show when version changes AFTER this page was opened
    if (_statusBaselineVersion === null && status.version) {
      _statusBaselineVersion = status.version;
    }
    const versionChanged = !!(status.version && _statusBaselineVersion && status.version !== _statusBaselineVersion);
    const forceBanner = !!status.updateAvailable;
    if (versionChanged || forceBanner) {
      const bmsg = document.getElementById('updateBannerMsg');
      if (bmsg) bmsg.textContent = status.message || '✨ Ada versi baru nih! Muat ulang biar dapat fitur terbaru.';
      if (banner) banner.classList.remove('hidden');
      if (manual) toast('Ada versi baru tersedia.');
    } else if (manual) {
      if (!status.maintenance) toast('Web sudah versi terbaru.');
      if (banner) banner.classList.add('hidden');
    }
  } catch (e) {
    if (manual) toast('Gagal cek status update (mungkin offline).');
  }
}

function setupUpdateNotice() {
  const retryBtn = document.getElementById('maintenanceRetryBtn');
  const reloadBtn = document.getElementById('updateReloadBtn');
  const dismissBtn = document.getElementById('updateDismissBtn');
  if (retryBtn) retryBtn.addEventListener('click', () => checkSiteStatus(true));
  if (reloadBtn) reloadBtn.addEventListener('click', () => location.reload());
  if (dismissBtn) dismissBtn.addEventListener('click', () => document.getElementById('updateBanner')?.classList.add('hidden'));
}

// ===== INIT =====
function init() {
  ensureDaily();
  initFirebaseAuth();
  setupNav();
  setupUpdateNotice();
  setupKana();
  setupVocab();
  setupFlashcard();
  setupQuiz();
  setupKanji();
  setupGrammar();
  setupListening();
  setupGame();
  setupLevelGame();
  setupDict();
  setupProgress();

  renderStats();
  renderKana();
  renderVocab();
  renderFlashcard();
  renderKanjiList();
  renderGrammar();
  renderListening();
  renderGame();
  renderLevelGame();
  renderDict();
  renderProgress();

  // default page
  showPage('home');

  // cek status update saat buka + tiap 60 detik
  checkSiteStatus(false);
  setInterval(() => checkSiteStatus(false), 60000);
}

document.addEventListener('DOMContentLoaded', init);
