/* 今天吃了吗 — 交互逻辑 */

const $ = (id) => document.getElementById(id);

const sOpen = $('s-open');
const sQuiz = $('s-quiz');
const sResult = $('s-result');
const cookieBtn = $('cookieBtn');
const qText = $('qText');
const optsBox = $('opts');
const pips = Array.from(document.querySelectorAll('.dot'));
const quizLabel = document.querySelector('.quiz-label');

const CAT_WEIGHT = { reality: 1.0, hope: 1.05, whimsy: 1.35 };
const CAT_ORDER = ['reality', 'hope', 'whimsy'];
const Q_STORE = 'jtclm_used_q';

const state = {
  round: [],        // 本轮三道题
  idx: 0,
  answers: [],
  usedDishes: new Set(),
  locked: false
};

/* ---------- 题库抽取：同一批题十轮内不重复 ---------- */
function loadUsed() {
  try { return JSON.parse(localStorage.getItem(Q_STORE) || '{}'); }
  catch (e) { return {}; }
}
function saveUsed(u) {
  try { localStorage.setItem(Q_STORE, JSON.stringify(u)); } catch (e) {}
}

function pickRound() {
  const used = loadUsed();
  const round = [];

  CAT_ORDER.forEach((cat) => {
    const pool = QUESTIONS.filter((q) => q.cat === cat);
    let ids = used[cat] || [];
    let rest = pool.filter((q) => ids.indexOf(q.q) === -1);
    if (!rest.length) { rest = pool.slice(); ids = []; }

    const q = rest[Math.floor(Math.random() * rest.length)];
    ids.push(q.q);
    used[cat] = ids;
    round.push(q);
  });

  saveUsed(used);
  return round;
}

/* ---------- 匹配 ---------- */
function scoreCard(card, answers) {
  let s = 0;
  answers.forEach((a, i) => {
    const w = CAT_WEIGHT[CAT_ORDER[i]] || 1;
    a.tags.forEach((t) => { if (card.tags.indexOf(t) > -1) s += w; });
  });
  return s - card.tags.length * 0.12;
}

function pickCard(answers) {
  const ranked = CARDS
    .map((c) => ({ card: c, score: scoreCard(c, answers) }))
    .sort((a, b) => b.score - a.score);

  let pool = ranked.slice(0, 6).filter((r) => !state.usedDishes.has(r.card.dish));
  if (!pool.length) {
    state.usedDishes.clear();
    pool = ranked.slice(0, 6);
  }
  const picked = pool[Math.floor(Math.random() * pool.length)].card;
  state.usedDishes.add(picked.dish);
  return picked;
}

/* 找出跟这道菜最贴的那句回答，用来写「因为你说……」
   这里用朴素重合数（不加权），并优先取现实题——现实题的回答最具体，念出来最像人话 */
function pickReason(card, answers) {
  let best = null;
  let bestScore = 0;
  answers.forEach((a) => {
    let hit = 0;
    a.tags.forEach((t) => { if (card.tags.indexOf(t) > -1) hit += 1; });
    if (hit > bestScore) { bestScore = hit; best = a; }
  });
  return best;
}

/* 命中不到任何共同标签时的兜底理由，不能硬凑 */
const FALLBACK_REASON = { phrase: '今天想吃点踏实的' };

/* 今天的同款人数 —— TODO: 接云端真实统计后替换 */
function todayCount(dish) {
  const d = new Date();
  const seed = dish + '|' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
  return 8 + (h % 253);
}

/* ---------- 渲染 ---------- */
function show(el) {
  el.classList.remove('is-hidden');
  el.scrollTop = 0;           // 每次进屏都从顶开始，避免沿用上一次的滚动位置
}
function hide(el) { el.classList.add('is-hidden'); }

function renderQuestion(i) {
  const q = state.round[i];
  state.locked = false;
  state.idx = i;

  pips.forEach((p, k) => p.classList.toggle('done', k < i));
  if (quizLabel) quizLabel.textContent = '第 ' + (i + 1) + ' / ' + state.round.length + ' 问';

  qText.innerHTML = q.q.replace(/「([^」]*)」/g, '<em>「$1」</em>');
  optsBox.innerHTML = '';

  q.opts.forEach((opt) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.type = 'button';
    b.textContent = opt.t;
    b.addEventListener('click', () => choose(b, opt));
    optsBox.appendChild(b);
  });

  const wrap = qText.parentElement;
  wrap.classList.remove('q-enter');
  void wrap.offsetWidth;
  wrap.classList.add('q-enter');
}

function choose(btn, opt) {
  if (state.locked) return;
  state.locked = true;

  btn.classList.add('picked');
  Array.from(optsBox.children).forEach((c) => { c.disabled = true; });
  state.answers.push(opt);

  const isLast = state.idx === state.round.length - 1;
  setTimeout(() => {
    pips[state.idx].classList.add('done');
    if (isLast) finish();
    else renderQuestion(state.idx + 1);
  }, isLast ? 420 : 280);
}

function finish() {
  const card = pickCard(state.answers);
  const reason = pickReason(card, state.answers) || FALLBACK_REASON;

  const img = $('cardImg');
  img.src = 'img/' + card.id + '.jpg';
  img.alt = card.dish;
  $('cardBadge').textContent = card.type;
  $('dish').textContent = card.dish;
  $('why').textContent = '因为你说『' + reason.phrase + '』';
  $('link').textContent = card.link;
  $('bridge').textContent = card.hook;
  $('src').textContent = card.type + '《' + card.title + '》' + (card.type === '书' ? '' : card.year) + ' · ' + card.where;
  $('order').textContent = card.order;
  $('count').innerHTML = '今天 <strong>' + todayCount(card.dish) + '</strong> 人和你吃了同一口';

  const eat = $('btnEat');
  eat.textContent = '就吃这个';
  eat.disabled = false;

  hide(sQuiz);
  show(sResult);

  const cardEl = document.querySelector('.card');
  cardEl.style.animation = 'none';
  void cardEl.offsetWidth;
  cardEl.style.animation = '';

  img.classList.remove('is-in');
  void img.offsetWidth;
  img.classList.add('is-in');
  sResult.scrollTop = 0;
}

/* ---------- 流程 ---------- */
function crackAndStart() {
  if (cookieBtn.classList.contains('is-cracked')) return;
  cookieBtn.classList.add('is-cracked');

  setTimeout(() => {
    state.round = pickRound();
    state.idx = 0;
    state.answers = [];
    hide(sOpen);
    show(sQuiz);
    renderQuestion(0);
  }, 820);
}

function backToStart() {
  hide(sResult);
  show(sOpen);
  cookieBtn.classList.remove('is-cracked');
}

cookieBtn.addEventListener('click', crackAndStart);
cookieBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); crackAndStart(); }
});
$('btnCrack').addEventListener('click', crackAndStart);

$('btnAgain').addEventListener('click', () => {
  state.round = pickRound();
  state.idx = 0;
  state.answers = [];
  hide(sResult);
  show(sQuiz);
  renderQuestion(0);
});

$('btnEat').addEventListener('click', function () {
  this.textContent = '好，去吃吧 ✓';
  this.disabled = true;
  setTimeout(backToStart, 900);
});

/* 键盘：数字键选择（桌面预览方便） */
document.addEventListener('keydown', (e) => {
  if (sQuiz.classList.contains('is-hidden')) return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= optsBox.children.length) optsBox.children[n - 1].click();
});

/* ---------- 空闲时预取剧照，避免结果页首帧空白 ---------- */
window.addEventListener('load', function () {
  var queue = CARDS.map(function (c) { return 'img/' + c.id + '.jpg'; });
  var i = 0;
  function step() {
    if (i >= queue.length) return;
    var im = new Image();
    im.src = queue[i++];
    setTimeout(step, 220);
  }
  setTimeout(step, 1000);
});
