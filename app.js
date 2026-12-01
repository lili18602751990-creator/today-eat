/* 今天吃什么 — 交互逻辑 */

const $ = (id) => document.getElementById(id);

const sOpen = $('s-open');
const sScene = $('s-scene');
const sQuiz = $('s-quiz');
const sResult = $('s-result');
const optsBox = $('opts');
const btnNext = $('btnNext');
const tabEls = Array.from(document.querySelectorAll('.tab'));
const pets = $('pets');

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

const EMO_Q = ['🍚','🥢','🍜','🍲','🧋','🍱','🌙','☁️','🔥','🥟','🍞','🧊'];
const EMO_OPT = ['🍜','🍛','🍙','🍤','🥘','🍢','🍰','🌶️','🍺','🥗','🍳','🧁','🍡','🍱','🥟','🍲'];

const state = {
  scene: null,
  round: [],
  idx: 0,
  answers: [],
  usedDishes: new Set(),
  locked: false,
  cheering: false
};

function hashStr(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 33 + str.charCodeAt(i)) % 99991;
  return h;
}
function emoOf(str, pool) {
  return pool[hashStr(str) % pool.length];
}

/* ---------- 淘宝闪购跳转 ---------- */
const UA = navigator.userAgent;
const IS_ANDROID = /Android/i.test(UA);
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/i.test(UA) && navigator.maxTouchPoints > 1);

function taobaoLinks(dish) {
  const q = encodeURIComponent(dish);
  const web = 'https://s.taobao.com/search?q=' + q;
  return {
    web: web,
    /* iOS：直接喂 scheme，1.5s 后还在页面上就说明没装 App，回落网页 */
    scheme: 'taobao://s.taobao.com/search?q=' + q,
    /* Android：intent 自带兜底地址，唤不起来会自动打开网页 */
    intent: 'intent://s.taobao.com/search?q=' + q +
            '#Intent;scheme=taobao;package=com.taobao.taobao;' +
            'S.browser_fallback_url=' + encodeURIComponent(web) + ';end'
  };
}

function wireTaobao(dish) {
  const t = taobaoLinks(dish);
  const a = $('btnTaobao');
  a.textContent = '淘宝闪购 · 搜「' + dish + '」';

  if (IS_ANDROID) {
    a.setAttribute('href', t.intent);
    a.removeAttribute('target');
    a.onclick = null;
  } else if (IS_IOS) {
    a.setAttribute('href', t.scheme);
    a.removeAttribute('target');
    a.onclick = function () {
      setTimeout(function () {
        if (!document.hidden) window.location.href = t.web;
      }, 1500);
    };
  } else {
    a.setAttribute('href', t.web);
    a.setAttribute('target', '_blank');
    a.onclick = null;
  }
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

/* ---------- 渲染 ---------- */
function show(el) {
  el.classList.remove('is-hidden');
  el.scrollTop = 0;
}
function hide(el) { el.classList.add('is-hidden'); }

function currentScene() {
  return SCENES.filter((s) => s.id === state.scene)[0] || SCENES[0];
}

/* ---------- 首页：坐着 → 点一下欢呼 ---------- */
function cheerAndGo() {
  if (state.cheering) return;
  state.cheering = true;

  $('petsSit').classList.remove('is-on');
  $('petsCheer').classList.add('is-on');
  pets.classList.add('is-cheer');
  $('petsHint').textContent = '它们同意了！这就去挑';
  $('btnStart').disabled = true;

  setTimeout(goScene, 980);
}

function backHome() {
  hide(sResult);
  hide(sScene);
  hide(sQuiz);
  show(sOpen);

  state.scene = null;
  state.answers = [];
  state.cheering = false;

  $('petsSit').classList.add('is-on');
  $('petsCheer').classList.remove('is-on');
  pets.classList.remove('is-cheer');
  $('petsHint').textContent = '戳一下小动物，看看它们同不同意';
  $('btnStart').disabled = false;
}

/* ---------- 场景选择屏 ---------- */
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

  setTimeout(() => {
    state.locked = false;
    startQuiz();
  }, 250);
}

/* ---------- 答题 ---------- */
function renderQuestion(i) {
  const q = state.round[i];
  state.locked = false;
  state.idx = i;

  tabEls.forEach((t, k) => t.classList.toggle('is-on', k === i));
  $('pagerNum').textContent = (i + 1) + ' / ' + state.round.length;

  $('qText').innerHTML = q.q.replace(/「([^」]*)」/g, '<em>「$1」</em>');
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
}

function choose(btn, opt) {
  if (state.locked) return;
  state.locked = true;

  Array.from(optsBox.children).forEach((c) => { c.classList.remove('picked'); c.disabled = true; });
  btn.classList.add('picked');
  state.answers.push(opt);

  btnNext.disabled = false;
}

function finish() {
  const card = pickCard(state.answers);
  const reason = pickReason(card, state.answers) || FALLBACK_REASON;

  const img = $('cardImg');
  img.classList.remove('is-in');
  img.src = 'img/food/' + picOf(card) + '.jpg';
  img.alt = card.dish;

  $('cardBadge').textContent = card.type;
  $('dish').textContent = card.dish;
  $('why').textContent = '因为你说『' + reason.phrase + '』';

  const label = card.type === '书' ? '书籍' : card.type;
  $('srcTitle').textContent = '来自' + label + '《' + card.title + '》' + (card.year ? ' · ' + card.year : '');
  $('srcQuote').textContent = '「' + card.hook + '」';
  $('link').textContent = card.link;

  $('count').innerHTML = '今天已有 <strong>' + todayCount(card.dish) + '</strong> 人和你吃了同一口';

  wireTaobao(card.dish);

  hide(sQuiz);
  show(sResult);

  void img.offsetWidth;
  img.classList.add('is-in');
}

/* ---------- 流程 ---------- */
function goScene() {
  prefetchFood();
  renderSceneScreen();
  hide(sOpen);
  show(sScene);
}

function startQuiz() {
  state.round = pickRound();
  state.idx = 0;
  state.answers = [];
  hide(sScene);
  show(sQuiz);
  renderQuestion(0);
}

/* ---------- 预取：只有 12 张原型图，一次性都拿下来 ---------- */
let prefetchedFood = false;
function prefetchFood() {
  if (prefetchedFood) return;
  prefetchedFood = true;
  PIC_KEYS.forEach((k, i) => {
    setTimeout(() => { new Image().src = 'img/food/' + k + '.jpg'; }, i * 110);
  });
}

/* ---------- 事件 ---------- */
pets.addEventListener('click', cheerAndGo);
pets.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); cheerAndGo(); }
});
$('btnStart').addEventListener('click', cheerAndGo);

btnNext.addEventListener('click', () => {
  const isLast = state.idx === state.round.length - 1;
  if (isLast) finish();
  else renderQuestion(state.idx + 1);
});

$('btnBackScene').addEventListener('click', backHome);

$('btnBackQuiz').addEventListener('click', () => {
  state.locked = false;
  renderSceneScreen();
  hide(sQuiz);
  show(sScene);
});

$('btnAgain').addEventListener('click', () => {
  // 「再拆一个」回到场景选择，处境可能已经变了
  state.locked = false;
  renderSceneScreen();
  hide(sResult);
  show(sScene);
});

/* 键盘：数字键选择（桌面预览方便） */
document.addEventListener('keydown', (e) => {
  if (sQuiz.classList.contains('is-hidden')) return;
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= optsBox.children.length) optsBox.children[n - 1].click();
  if (e.key === 'Enter' && !btnNext.disabled) btnNext.click();
});
