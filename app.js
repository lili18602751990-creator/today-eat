/* 今天吃了吗 — 交互逻辑 */

const $ = (id) => document.getElementById(id);

const sOpen = $('s-open');
const sCookie = $('s-cookie');
const sScene = $('s-scene');
const sQuiz = $('s-quiz');
const sResult = $('s-result');
const cookieBtn = $('cookieBtn');
const qText = $('qText');
const optsBox = $('opts');
const btnNext = $('btnNext');
const pips = Array.from(document.querySelectorAll('.dot'));
const quizLabel = document.querySelector('.quiz-label');

const CAT_WEIGHT = { reality: 1.0, hope: 1.05, whimsy: 1.35 };
const CAT_ORDER = ['reality', 'hope', 'whimsy'];
const Q_STORE = 'jtclm_used_q';

/* 每个场景对应一个"气味"标签，用来挑更贴场景的题 */
const SCENE_SCENT = {
  solo: 'alone',
  office: 'office',
  canteen: 'canteen',
  abroad: 'abroad',
  midnight: 'midnight',
  company: 'share'
};

/* 选项前面那枚小图标，按文字固定挑一个，刷新也不会跳 */
const EMO_Q = ['🍚','🥢','🍜','🍲','🧋','🍱','🌙','☁️','🔥','🥟','🍞','🧊'];
const EMO_OPT = ['🍜','🍛','🍙','🍤','🥘','🍢','🍰','🌶️','🍺','🥗','🍳','🧁','🍡','🍱','🥟','🍲'];

const state = {
  scene: null,
  round: [],        // 本轮三道题
  idx: 0,
  answers: [],
  usedDishes: new Set(),
  locked: false
};

function hashStr(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 33 + str.charCodeAt(i)) % 99991;
  return h;
}
function emoOf(str, pool) {
  return pool[hashStr(str) % pool.length];
}

/* ---------- 题库抽取：同一批题十轮内不重复 ---------- */
function loadUsed() {
  try { return JSON.parse(localStorage.getItem(Q_STORE) || '{}'); }
  catch (e) { return {}; }
}
function saveUsed(u) {
  try { localStorage.setItem(Q_STORE, JSON.stringify(u)); } catch (e) {}
}

/* 场景气味：把跟当下处境有关的题捞出来，问的时候才像在问你此刻 */
function smellsOfScene(q) {
  const scent = SCENE_SCENT[state.scene];
  if (!scent) return false;
  if (q.cat === 'whimsy') return false;   // 奇想题不贴场景，保持它的荒诞
  return q.opts.some((o) => o.tags.indexOf(scent) > -1);
}

function pickRound() {
  const used = loadUsed();
  const round = [];

  CAT_ORDER.forEach((cat) => {
    const pool = QUESTIONS.filter((q) => q.cat === cat);
    let ids = used[cat] || [];
    let rest = pool.filter((q) => ids.indexOf(q.q) === -1);
    if (!rest.length) { rest = pool.slice(); ids = []; }

    // 七成概率从"有场景气味"的题里挑，剩下三成留给通用题，别太刻意
    const scented = rest.filter(smellsOfScene);
    const useScented = scented.length >= 5 && Math.random() < 0.7;
    const from = useScented ? scented : rest;

    const q = from[Math.floor(Math.random() * from.length)];
    ids.push(q.q);
    used[cat] = ids;
    round.push(q);
  });

  saveUsed(used);
  return round;
}

/* ---------- 匹配 ---------- */
function sceneOf(card) {
  return (card.scenes && card.scenes[0]) || null;
}

function scoreCard(card, answers) {
  let s = 0;
  answers.forEach((a, i) => {
    const w = CAT_WEIGHT[CAT_ORDER[i]] || 1;
    a.tags.forEach((t) => { if (card.tags.indexOf(t) > -1) s += w; });
  });

  // 主场景的菜优先，兼容场景的次之——一个人在家不该被推双人份大盘鸡
  if (card.scenes) {
    if (sceneOf(card) === state.scene) s += 1.6;
    else if (card.scenes.indexOf(state.scene) > -1) s += 0.4;
  }

  return s - card.tags.length * 0.12;
}

function poolForScene() {
  const all = CARDS.filter((c) => c.scenes && c.scenes.indexOf(state.scene) > -1);
  return all.length ? all : CARDS;
}

function pickCard(answers) {
  const pool = poolForScene();
  const ranked = pool
    .map((c) => ({ card: c, score: scoreCard(c, answers) }))
    .sort((a, b) => b.score - a.score);

  let top = ranked.slice(0, 8).filter((r) => !state.usedDishes.has(r.card.dish));
  if (!top.length) {
    state.usedDishes.clear();
    top = ranked.slice(0, 8);
  }
  const picked = top[Math.floor(Math.random() * top.length)].card;
  state.usedDishes.add(picked.dish);
  return picked;
}

/* 找出跟这道菜最贴的那句回答，用来写「因为你说……」 */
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

const FALLBACK_REASON = { phrase: '今天想吃点踏实的' };

/* 今天的同款人数 —— TODO: 接云端真实统计后替换 */
function todayCount(dish) {
  const d = new Date();
  const seed = dish + '|' + d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 9973;
  return 8 + (h % 253);
}

/* 热门推荐上的参考价：按菜品量级粗分，不做真实报价 */
function priceOf(card) {
  const h = hashStr(card.id);
  const big = /烤鸭|大盘鸡|烤鱼|自助|日料|铁锅|石锅|烤羊|咖喱蟹|串串|烤鱼|羊排|拼盘|扇贝|生蚝/.test(card.dish);
  return big ? 46 + (h % 38) : 16 + (h % 14);
}

/* ---------- 渲染 ---------- */
function show(el) {
  el.classList.remove('is-hidden');
  el.scrollTop = 0;
}
function hide(el) { el.classList.add('is-hidden'); }

function currentScene() {
  return SCENES.filter((s) => s.id === state.scene)[0] || SCENES[0];
}

/* 开场的热门推荐：四道随机菜，替掉一张空白的首页
   画还没生成的菜就换一张，别让首页一半是空盘子 */
function renderHot() {
  const grid = $('hotGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const used = new Set();
  const slots = [];

  function pickCardForHot() {
    const rest = CARDS.filter((c) => !used.has(c.id));
    const card = rest[Math.floor(Math.random() * rest.length)];
    used.add(card.id);
    return card;
  }

  for (let i = 0; i < 4; i++) {
    const a = document.createElement('div');
    a.className = 'hot__item';
    const pic = document.createElement('div');
    pic.className = 'hot__pic';
    const name = document.createElement('p');
    name.className = 'hot__name';
    const price = document.createElement('p');
    price.className = 'hot__price';
    a.appendChild(pic);
    a.appendChild(name);
    a.appendChild(price);
    grid.appendChild(a);
    slots.push({ pic: pic, name: name, price: price });
    fillSlot(slots[i]);
  }

  function fillSlot(slot, tries) {
    tries = tries || 0;
    const card = pickCardForHot();

    slot.name.textContent = card.dish;
    slot.price.textContent = '¥' + priceOf(card);

    const im = new Image();
    im.alt = '';
    im.onload = function () {
      slot.pic.innerHTML = '';
      slot.pic.classList.remove('is-empty');
      slot.pic.appendChild(im);
    };
    im.onerror = function () {
      if (tries < 8) fillSlot(slot, tries + 1);
      else slot.pic.classList.add('is-empty');
    };
    im.src = 'img/' + card.id + '.jpg';
  }
}

/* 场景选择屏 */
function renderSceneScreen() {
  const grid = $('sceneGrid');
  grid.innerHTML = '';

  SCENES.forEach((sc) => {
    const b = document.createElement('button');
    b.className = 'scene-card';
    b.type = 'button';
    b.setAttribute('aria-label', sc.name);
    b.innerHTML =
      '<svg viewBox="0 0 48 48" aria-hidden="true"><use href="#' + sc.icon + '"/></svg>' +
      '<span class="sc-name">' + sc.name + '</span>' +
      '<span class="sc-sub">' + sc.sub + '</span>';
    b.addEventListener('click', () => chooseScene(b, sc));
    grid.appendChild(b);
  });
}

function chooseScene(btn, sc) {
  if (state.locked) return;
  state.locked = true;
  btn.classList.add('picked');

  state.scene = sc.id;
  prefetchScene(sc.id);

  setTimeout(() => {
    state.locked = false;
    startQuiz();
  }, 260);
}

function renderQuestion(i) {
  const q = state.round[i];
  state.locked = false;
  state.idx = i;

  pips.forEach((p, k) => p.classList.toggle('done', k < i));
  if (quizLabel) quizLabel.textContent = (i + 1) + ' / ' + state.round.length;

  const emo = $('qEmo');
  if (emo) emo.textContent = emoOf(q.q, EMO_Q);

  qText.innerHTML = q.q.replace(/「([^」]*)」/g, '<em>「$1」</em>');
  optsBox.innerHTML = '';

  const base = hashStr(q.q) % EMO_OPT.length;
  q.opts.forEach((opt, k) => {
    const b = document.createElement('button');
    b.className = 'opt';
    b.type = 'button';

    const em = document.createElement('span');
    em.className = 'opt__em';
    em.setAttribute('aria-hidden', 'true');
    em.textContent = EMO_OPT[(base + k * 3) % EMO_OPT.length];

    const tx = document.createElement('span');
    tx.className = 'opt__tx';
    tx.textContent = opt.t;

    b.appendChild(em);
    b.appendChild(tx);
    b.addEventListener('click', () => choose(b, opt));
    optsBox.appendChild(b);
  });

  btnNext.disabled = true;
  btnNext.textContent = i === state.round.length - 1 ? '看看今天吃什么' : '下一题';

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

  btnNext.disabled = false;
}

function finish() {
  const card = pickCard(state.answers);
  const reason = pickReason(card, state.answers) || FALLBACK_REASON;

  const img = $('cardImg');
  const shot = $('shot');

  img.onerror = function () { shot.classList.add('shot--empty'); };
  img.onload = function () { shot.classList.remove('shot--empty'); };

  img.src = 'img/' + card.id + '.jpg';
  img.alt = card.dish;

  $('cardBadge').textContent = card.type;
  $('dish').textContent = card.dish;
  $('why').textContent = '因为你说『' + reason.phrase + '』';

  $('srcEmo').textContent = card.type === '书' ? '📖' : '🎬';
  $('srcTitle').textContent = '来自' + card.type + '《' + card.title + '》';
  $('srcQuote').textContent = '「' + card.hook + '」';
  $('count').innerHTML =
    '今天已有 <strong>' + todayCount(card.dish) + '</strong> 人和你吃了同一口';
  $('order').textContent = card.order;
  $('link').textContent = card.link;

  const tail = $('resultTail');
  if (tail) tail.textContent = currentScene().tail;

  const eat = $('btnEat');
  eat.textContent = '去点单';
  eat.disabled = false;

  hide(sQuiz);
  show(sResult);

  const inner = document.querySelector('.result-inner');
  inner.style.animation = 'none';
  void inner.offsetWidth;
  inner.style.animation = '';

  img.classList.remove('is-in');
  void img.offsetWidth;
  img.classList.add('is-in');

  const scroller = document.querySelector('.r-scroll');
  scroller.scrollTop = 0;
  scroller.classList.toggle('is-more', scroller.scrollHeight > scroller.clientHeight + 4);
}

/* ---------- 流程 ---------- */
function goCookie() {
  renderHot();
  hide(sOpen);
  show(sCookie);
}

function crackAndStart() {
  if (cookieBtn.classList.contains('is-cracked')) return;
  cookieBtn.classList.add('is-cracked');

  setTimeout(() => {
    renderSceneScreen();
    hide(sCookie);
    show(sScene);
  }, 820);
}

function backToStart() {
  hide(sResult);
  hide(sScene);
  hide(sQuiz);
  hide(sCookie);
  show(sOpen);
  cookieBtn.classList.remove('is-cracked');
  state.scene = null;
  state.answers = [];
}

function startQuiz() {
  state.round = pickRound();
  state.idx = 0;
  state.answers = [];
  hide(sScene);
  show(sQuiz);
  renderQuestion(0);
}

$('btnCrack').addEventListener('click', goCookie);
cookieBtn.addEventListener('click', crackAndStart);
cookieBtn.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); crackAndStart(); }
});

btnNext.addEventListener('click', () => {
  const isLast = state.idx === state.round.length - 1;
  pips[state.idx].classList.add('done');
  if (isLast) finish();
  else renderQuestion(state.idx + 1);
});

$('btnBackScene').addEventListener('click', backToStart);

$('btnBackQuiz').addEventListener('click', () => {
  state.locked = false;
  renderSceneScreen();
  hide(sQuiz);
  show(sScene);
});

$('btnAgain').addEventListener('click', () => {
  // 「再来一次」回到场景选择，处境可能已经变了
  state.locked = false;
  renderSceneScreen();
  hide(sResult);
  show(sScene);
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
  if (e.key === 'Enter' && !btnNext.disabled) btnNext.click();
});

/* ---------- 预取：只取当前场景会用到的那一批 ---------- */
const prefetched = new Set();
function prefetchScene(sceneId) {
  const pool = CARDS.filter((c) => c.scenes && c.scenes.indexOf(sceneId) > -1);
  const shuffled = pool.slice().sort(() => Math.random() - 0.5).slice(0, 26);

  let i = 0;
  function step() {
    if (i >= shuffled.length) return;
    const src = 'img/' + shuffled[i++].id + '.jpg';
    if (!prefetched.has(src)) {
      prefetched.add(src);
      const im = new Image();
      im.src = src;
    }
    setTimeout(step, 180);
  }
  setTimeout(step, 500);
}

/* 首屏就把热门推荐填上，进页面不空 */
renderHot();
