import { GAMES, T, ELEMENT, ELEMENT_COLOR, WEAPON_TYPE, RELIC_SLOT, MONSTER_TYPE, CATS, ITEM_GROUPS, isJunk, LIST_PARAM, GI_RELIC, isStella } from './data.js';
import { RELIC_SETS } from './relic_sets.js';
import { TEAMS } from './teams.js';
import { TEAM_HOW } from './team_how.js';

const API = 'https://api.yuuki.me';
const BOOK = `${API}/book`;
const CMD_JSON = 'https://ps.yuuki.me/json';
const DEFAULT_API_GAME = { 1: 2, 2: 2 }; // Genshin: Grasscutter (file lệnh 2), Star Rail: LunarCore (2)
const SEND_GAP = 7000;                    // trang gốc cũng chờ ~7s giữa các lệnh
const PAGE = 60;
const LS = { user: 'yhp_user', chars: 'yhp_chars', game: 'yhp_game', lang: 'yhp_lang', log: 'yhp_log', owned: 'yhp_owned' };

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const cleanText = s => String(s ?? '').replace(/\\n/g, '\n').replace(/<[^>]+>/g, '');
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

const state = {
  game: load(LS.game, 2),
  cat: 'team',
  lang: load(LS.lang, 'EN'),
  f: {},                      // bộ lọc theo `${game}:${cat}`
  user: load(LS.user, null),
  accounts: [],               // nhân vật có UID
  chars: load(LS.chars, {}),  // nhân vật đang chọn theo game
  owned: load(LS.owned, {}),  // tướng đang có (tự đánh dấu) theo game: { 1: [id…], 2: [id…] }
  list: [], shown: 0,
  log: load(LS.log, []), unread: 0,
};
const cache = new Map();
let socket = null;

// ============ fetch dữ liệu ============
async function getData(game, type, lang = state.lang) {
  const key = `${game}:${type}:${lang}`;
  if (!cache.has(key)) {
    cache.set(key, fetch(`${BOOK}/item?game=${game}&type=${type}&lang=${lang}`).then(r => r.json()).then(j => {
      if (j.retcode !== 200) throw new Error(j.message || 'retcode ' + j.retcode);
      return j.data || [];
    }).catch(e => { cache.delete(key); throw e; }));
  }
  return cache.get(key);
}
function apiGame(game) { return state.chars[game]?.server?.api_game ?? DEFAULT_API_GAME[game]; }
// File lệnh của Yuuki ghi /mission start|finish <ID>, server thật nhận cú pháp khác (xem /mission không tham số)
const MISSION_ACTIONS = { finishmain: 'finishmain (hoàn thành, mainID)', accept: 'accept (nhận, mainID)', goto: 'goto (nhảy tới, mainID)', remove: 'remove (xoá, mainID)',
  finish: 'finish (bước con, subID)', status: 'status', running: 'running', pass: 'pass', rollback: 'rollback' };
const MISSION_NOARG = new Set(['status', 'running', 'pass', 'rollback']);
const isMission = cmd => cmd.value === '/mission' && cmd.params?.some(p => p.type === 'missionList');
function fixCommand(c) {
  if (!isMission(c)) return c;
  return { ...c, params: c.params.map(p => p.type === 'select' ? { ...p, value: 'finishmain', data: MISSION_ACTIONS } : p) };
}
async function getCommands(game) {
  const key = `cmd:${game}:${apiGame(game)}`;
  if (!cache.has(key)) {
    cache.set(key, fetch(`${CMD_JSON}/${GAMES[game].slug}/command/${apiGame(game)}.json`).then(r => r.json()).then(j => Array.isArray(j) ? j.map(fixCommand) : [])
      .catch(e => { cache.delete(key); throw e; }));
  }
  return cache.get(key);
}

// ============ UI chung ============
let toastT;
function toast(t, ms = 2200) { const el = $('toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, ms); }
async function copy(t) { try { await navigator.clipboard.writeText(t); } catch { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); } toast('Đã copy'); }

let sheetOnClose = null;
function openSheet(html, onClose) {
  $('sheetBody').innerHTML = html; $('sheet').hidden = false; $('sheetBg').hidden = false;
  $('sheetBody').scrollTop = 0; document.body.style.overflow = 'hidden'; sheetOnClose = onClose || null;
  return $('sheetBody');
}
function closeSheet() { $('sheet').hidden = true; $('sheetBg').hidden = true; document.body.style.overflow = ''; const f = sheetOnClose; sheetOnClose = null; f && f(); }
$('sheetClose').onclick = closeSheet;
$('sheetBody').addEventListener('click', e => { const b = e.target.closest('[data-quick]'); if (b) enqueue(b.dataset.quick, state.game); }); $('sheetBg').onclick = closeSheet;
// Chạm vào ô giá trị thì chọn hết để gõ đè (setTimeout: mobile đặt con trỏ sau focus)
document.addEventListener('focusin', e => { const t = e.target; if (t.matches?.('input[type=number], input[type=text], input:not([type])')) setTimeout(() => { try { t.select(); } catch {} }, 0); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('sheet').hidden) closeSheet(); });

const stars = n => n ? `<span class="stars">${'★'.repeat(Math.min(n, 5))}</span>` : '';
const icon = (x, cls = 'ic') => x.icon ? `<img class="${cls}" loading="lazy" src="${esc(x.icon)}" alt="" onerror="this.outerHTML='<div class=&quot;ph&quot;>?</div>'">` : `<div class="ph">${esc((x.name || '?')[0])}</div>`;

// ============ header: game + category ============
function renderGames() {
  document.querySelectorAll('#games button').forEach(b => b.classList.toggle('on', +b.dataset.game === state.game));
  $('cats').innerHTML = CATS[state.game].map(c => `<button data-cat="${c.id}" class="${c.id === state.cat ? 'on' : ''}">${c.label}</button>`).join('');
  $('btnLang').textContent = state.lang;
  renderAcctLabel();
}
$('games').onclick = e => { const b = e.target.closest('button'); if (!b) return; state.game = +b.dataset.game; save(LS.game, state.game); renderGames(); refresh(); };
$('cats').onclick = e => { const b = e.target.closest('button'); if (!b) return; state.cat = b.dataset.cat; renderGames(); refresh(); };
$('btnLang').onclick = () => { state.lang = state.lang === 'EN' ? 'VI' : 'EN'; save(LS.lang, state.lang); renderGames(); refresh(); };
let qT; $('q').oninput = () => { clearTimeout(qT); qT = setTimeout(applyFilters, 150); };

const fkey = () => `${state.game}:${state.cat}`;
const F = () => (state.f[fkey()] ||= {});

// ============ danh sách + bộ lọc ============
let raw = [];
async function refresh() {
  const cat = CATS[state.game].find(c => c.id === state.cat);
  $('q').parentElement.hidden = cat.id === 'cmd' || cat.id === 'fly';
  $('filters').innerHTML = ''; $('grid').innerHTML = ''; $('count').textContent = 'Đang tải…';
  // đổi tab là huỷ lượt tải cũ + xoá danh sách cũ (không thì cuộn xuống lại chèn thẻ của tab trước)
  const token = refresh.token = Symbol(); state.list = []; state.shown = 0;
  if (cat.id === 'cmd') return renderCommands();
  if (cat.id === 'team') return renderTeams();
  if (cat.id === 'fly') { $('count').textContent = ''; const { renderFly } = await import('./fly.js'); if (refresh.token !== token) return; return renderFly($('grid'), { esc, enqueue, enqueueMove, game: state.game, mini: MINI }); }
  try {
    let d = await getData(state.game, cat.type);
    if (refresh.token !== token) return;
    raw = prepare(d, cat.id);
    renderFilters(); applyFilters();
  } catch (e) { $('count').innerHTML = `<span class="err">Lỗi tải dữ liệu: ${esc(e.message)}</span>`; }
}
function prepare(d, cat) {
  const g = state.game;
  d = d.map(x => x.name && /<|\\n/.test(x.name) ? { ...x, name: cleanText(x.name).replace(/\n/g, ' ') } : x);
  if (cat === 'item') {
    const groups = ITEM_GROUPS[g];
    return d.map(x => ({ ...x, _g: groups.find(gr => gr.test(x)).id, _junk: isJunk(x) || !x.icon })).filter(x => x._g !== 'hide');
  }
  if (cat === 'relic') {
    // gộp biến thể giống nhau (khác số dòng phụ ban đầu), giữ bản nhiều dòng phụ nhất
    const m = new Map();
    for (const x of d) {
      const k = `${x.name}|${x.starType}|${x.equipType}`, o = m.get(k);
      if (!o || (x.appendPropNum ?? 0) > (o.appendPropNum ?? 0)) m.set(k, x);
    }
    return [...m.values()].map(x => ({ ...x, _junk: isJunk(x), _set: setOf(x) }));
  }
  return d.map(x => ({ ...x, _junk: isJunk(x) }));
}
// ============ bộ thánh di vật (Genshin) ============
// set id nằm trong icon: Genshin UI_RelicIcon_<setId>_<slot>, Star Rail IconRelic_<setId>_<slot>
const SETS = () => RELIC_SETS[state.game] || {};
const setOf = x => { const k = (x.icon || '').match(/(?:UI_RelicIcon|IconRelic)_(\d+)_/)?.[1]; return k && SETS()[k] ? k : '0'; };
const setName = k => k === '0' ? 'Khác (không rõ bộ)' : SETS()[k][state.lang === 'VI' ? 'vi' : 'en'];
const bonusHtml = k => SETS()[k] ? `<div class="setbonus">${SETS()[k].bonus.map(b =>
  `<div><b>${b.n} món</b> ${esc(state.lang === 'VI' ? b.vi : b.en)}</div>`).join('')}</div>` : '';
// sắp xếp chung: sao giảm dần, rồi ID tăng dần
const byStarId = (a, b) => (b.starType || 0) - (a.starType || 0) || a.id - b.id;
const topStar = xs => Math.max(...xs.map(x => x.starType || 0));
const useSets = () => state.cat === 'relic';
function renderSets(q) {
  const f = F(), by = new Map();
  for (const x of raw) {
    if (!f.junk && x._junk) continue;
    if (f.slot != null && String(x.equipType) !== String(f.slot)) continue;
    if (f.star != null && String(x.starType) !== String(f.star)) continue;
    (by.get(x._set) || by.set(x._set, []).get(x._set)).push(x);
  }
  const sets = [...by.entries()].filter(([k]) => !q || norm(setName(k)).includes(q) || norm(SETS()[k]?.en || '').includes(q))
    .sort(([a, xa], [b, xb]) => (a === '0') - (b === '0') || topStar(xb) - topStar(xa) || Math.min(...xa.map(x => x.id)) - Math.min(...xb.map(x => x.id)));
  $('count').textContent = `${sets.length} bộ`;
  $('grid').innerHTML = sets.length ? sets.map(([k, xs]) => {
    const top = Math.max(...xs.map(x => x.starType || 0));
    const ic = xs.filter(x => x.starType === top).sort((a, b) => a.equipType - b.equipType)[0];
    const S = SETS()[k], st = S?.stars;
    return `<div class="card set s${top}" data-set="${k}">${icon(ic)}<div class="nm">${esc(setName(k))}</div>
      <div class="meta">${S?.planar ? 'Trang sức Vị Diện · ' : ''}${st ? `${Math.min(...st)}–${Math.max(...st)}★` : ''} · ${xs.length} món</div>
      ${SETS()[k] ? `<div class="sb">${SETS()[k].bonus.map(b => `<div><b>${b.n}</b> ${esc(state.lang === 'VI' ? b.vi : b.en)}</div>`).join('')}</div>` : ''}</div>`;
  }).join('') : '<div class="empty">Không có kết quả</div>';
}

function chipRow(label, key, opts) {
  if (opts.length < 2) return '';
  const cur = F()[key];
  return `<div class="frow"><span class="lbl">${label}</span><div class="chips">` +
    `<button class="chip ${cur == null ? 'on' : ''}" data-k="${key}" data-v="">Tất cả</button>` +
    opts.map(([v, t, color]) => `<button class="chip ${String(cur) === String(v) ? 'on' : ''}" data-k="${key}" data-v="${esc(v)}">${color ? `<i style="background:${color}"></i>` : ''}${t}</button>`).join('') +
    `</div></div>`;
}
const present = (key) => [...new Set(raw.map(x => x[key]).filter(v => v != null))].sort((a, b) => a - b);
function renderFilters() {
  const g = state.game, cat = state.cat; let h = '';
  const starOpts = present('starType').filter(s => s > 0).sort((a, b) => b - a).map(s => [s, s + '★']);
  if (cat === 'item') {
    const counts = {}; raw.forEach(x => { if (!x._junk || F().junk) counts[x._g] = (counts[x._g] || 0) + 1; });
    h += chipRow('Nhóm', 'grp', ITEM_GROUPS[g].filter(gr => gr.label && counts[gr.id]).map(gr => [gr.id, `${gr.label} <span class="dim">${counts[gr.id]}</span>`]));
  }
  if (cat === 'avatar') {
    h += chipRow('Nguyên tố', 'elem', present('elementType').filter(v => ELEMENT[g][v] && v !== 0).map(v => [v, ELEMENT[g][v], ELEMENT_COLOR[ELEMENT[g][v]]]));
    h += chipRow(g === 1 ? 'Vũ khí' : 'Vận mệnh', 'wt', present('weaponType').filter(v => WEAPON_TYPE[g][v]).map(v => [v, WEAPON_TYPE[g][v]]));
  }
  if (cat === 'weapon') h += chipRow(g === 1 ? 'Loại' : 'Vận mệnh', 'wt', present('weaponType').filter(v => WEAPON_TYPE[g][v]).map(v => [v, WEAPON_TYPE[g][v]]));
  if (cat === 'relic') {
    const ks = [...new Set(raw.map(x => x._set))].sort((a, b) => setName(a).localeCompare(setName(b)));
    h += `<div class="frow"><span class="lbl">Bộ</span><select id="setSel"><option value="">— Xem theo bộ —</option><option value="*" ${F().set === '*' ? 'selected' : ''}>Tất cả món (không gộp)</option>${ks.map(k => `<option value="${k}" ${F().set === k ? 'selected' : ''}>${esc(setName(k))}</option>`).join('')}</select></div>`;
  }
  if (cat === 'relic') h += chipRow('Vị trí', 'slot', present('equipType').filter(v => RELIC_SLOT[g][v]).map(v => [v, RELIC_SLOT[g][v]]));
  if (cat === 'monster' && g === 1) h += chipRow('Loại', 'mt', present('typeMonster').filter(v => MONSTER_TYPE[v]).map(v => [v, MONSTER_TYPE[v]]));
  if (cat !== 'monster') h += chipRow('Độ hiếm', 'star', starOpts);
  h += `<div class="frow"><span class="lbl"></span><div class="chips"><button class="chip ${F().junk ? 'on' : ''}" data-k="junk" data-v="${F().junk ? '' : '1'}">Hiện cả mục test/ẩn</button></div></div>`;
  $('filters').innerHTML = h;
}
$('filters').onchange = e => {
  if (e.target.id !== 'setSel') return;
  const f = F(); if (e.target.value) f.set = e.target.value; else delete f.set;
  applyFilters();
};
$('filters').onclick = e => {
  const b = e.target.closest('.chip'); if (!b) return;
  const f = F(), k = b.dataset.k, v = b.dataset.v;
  if (v === '') delete f[k]; else f[k] = v;
  if (state.cat === 'team') return renderTeams();
  const sx = [...$('filters').querySelectorAll('.chips')].map(c => c.scrollLeft);
  renderFilters();
  [...$('filters').querySelectorAll('.chips')].forEach((c, i) => c.scrollLeft = sx[i] || 0);
  applyFilters();
};
function applyFilters() {
  if (state.cat === 'team') return renderTeams();
  const f = F(), q = norm($('q').value.trim());
  const eq = (a, b) => b == null || String(a) === String(b);
  // Genshin: chưa chọn bộ → lưới các bộ (tìm theo tên bộ); tìm bằng số ID thì vẫn ra từng món
  if (useSets() && f.set == null && !/^\d+$/.test(q)) { state.list = []; state.shown = 0; return renderSets(q); }
  const setF = useSets() && f.set !== '*' ? f.set : null;
  state.list = raw.filter(x => (f.junk || !x._junk) && eq(x._g, f.grp) && eq(x.elementType, f.elem) && eq(x.weaponType, f.wt) &&
    eq(x.equipType, f.slot) && eq(x.typeMonster, f.mt) && eq(x.starType, f.star) && eq(x._set, setF) &&
    (!q || String(x.id) === q || norm(x.name).includes(q)));
  state.list.sort(byStarId);
  $('count').textContent = `${state.list.length} mục`;
  state.shown = 0; $('grid').innerHTML = setF ? `<div class="sethead"><button class="ghost sm" id="setBack">← Các bộ</button><b>${esc(setName(setF))}</b>${bonusHtml(setF)}</div>` : '';
  if (!state.list.length) $('grid').innerHTML = '<div class="empty">Không có kết quả</div>';
  more();
}
function tagFor(x) {
  const g = state.game;
  if (state.cat === 'avatar') { const e = ELEMENT[g][x.elementType]; return e ? `<span class="tag" style="color:${ELEMENT_COLOR[e]}">${e}</span>` : ''; }
  if (state.cat === 'relic') return `<span class="tag">${RELIC_SLOT[g][x.equipType] ?? ''}</span>`;
  if (state.cat === 'weapon' && g === 2) return `<span class="tag">${WEAPON_TYPE[2][x.weaponType] ?? ''}</span>`;
  return '';
}
function more() {
  const part = state.list.slice(state.shown, state.shown + PAGE); if (!part.length) return;
  const base = state.shown;
  $('grid').insertAdjacentHTML('beforeend', part.map((x, i) => `<div class="card s${x.starType || 0}" data-i="${base + i}">${tagFor(x)}${icon(x)}
    <div class="nm">${esc(x.name || '(không tên)')}</div><div class="meta">${stars(x.starType)} ${x.id}</div></div>`).join(''));
  state.shown += part.length;
}
new IntersectionObserver(es => { if (es[0].isIntersecting) more(); }, { rootMargin: '600px' }).observe($('sentinel'));
$('grid').onclick = e => {
  if (e.target.id === 'setBack') { delete F().set; renderFilters(); return applyFilters(); }
  const c = e.target.closest('.card'); if (!c) return;
  if (c.dataset.set != null) { F().set = c.dataset.set; renderFilters(); applyFilters(); return window.scrollTo({ top: 0 }); }
  openDetail(state.list[+c.dataset.i]);
};

// ============ ghép lệnh (theo đúng quy tắc trang gốc) ============
const fmt = (p, v) => p.format.includes('blank') ? ` ${v}` : p.format.startsWith('s-') ? ` ${p.format.slice(2)}${v}` : ` ${p.format} ${v}`;
function selectDefault(p, v) {
  const keys = Object.keys(p.data || {});
  v = v ?? p.value;
  if (!v) return keys[0];
  if (/^\d+$/.test(v)) { const n = +v; return n < keys.length ? keys[n] : keys[0]; }
  if (Object.values(p.data).includes(v)) return keys.find(k => p.data[k] === v);
  return p.data[v] != null ? v : keys[0];
}
function pickCommand(cmds, cat) {
  const lt = LIST_PARAM[cat];
  const has = c => (c.params || []).some(p => p.type === lt);
  return cmds.find(c => has(c) && /give|spawn|art|item|weapon|avatar/i.test(c.id)) || cmds.find(has);
}

// ============ popup chọn nhiệm vụ (Star Rail): tab → khu vực → chương → hồi, dạng timeline ============
const missionName = m => (state.lang === 'VI' ? m[3] || m[4] : m[4] || m[3]);
async function openMissionPicker(cur, onPick) {
  const { MISSIONS, CHAPTERS, MISSION_TABS, MISSION_TYPES } = await import('./missions.js');
  const VI = state.lang === 'VI', chap = new Map(CHAPTERS.map(c => [c[0], c]));
  const tabOf = m => m[1] ? chap.get(m[1])[1] : 3;
  const curM = MISSIONS.find(m => String(m[0]) === String(cur));
  let tab = curM ? tabOf(curM) : 0;
  const body = openSheet(`<h3>Chọn nhiệm vụ</h3>
    <input id="mq" type="search" placeholder="Tìm theo tên hoặc ID…" autocomplete="off">
    <div class="chips mtabs" style="margin:8px 0">${MISSION_TABS.map((t, k) => `<button class="chip" data-tab="${k}">${t}</button>`).join('')}</div>
    <div id="mtl" class="mtl"></div>`);
  // gom các nhiệm vụ liền nhau cùng tên thành 1 hồi (nhiều phần)
  const acts = list => { const out = []; for (const m of list) { const last = out.at(-1), n = missionName(m);
    if (last && last.name === n && last.ch === m[1] && last.type === m[2]) last.ids.push(m[0]); else out.push({ name: n, ch: m[1], type: m[2], ids: [m[0]] }); } return out; };
  const actHtml = a => `<div class="mact"><div class="mact-n">${esc(a.name)}${a.type ? ` <span class="tag">${MISSION_TYPES[a.type]}</span>` : ''}</div>
    <div class="mids">${a.ids.map((id, k) => `<button class="mid${String(id) === String(cur) ? ' on' : ''}" data-id="${id}">${a.ids.length > 1 ? `<b>P${k + 1}</b> ` : ''}${id}</button>`).join('')}</div></div>`;
  const render = () => {
    const q = norm(body.querySelector('#mq').value.trim());
    body.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', !q && +b.dataset.tab === tab));
    const list = q ? MISSIONS.filter(m => String(m[0]).includes(q) || norm(m[3]).includes(q) || norm(m[4]).includes(q)) : MISSIONS.filter(m => tabOf(m) === tab);
    let h = '', stage = null, ch = null, type = null;
    for (const a of acts(list)) {
      if (a.ch) {
        const c = chap.get(a.ch), st = VI ? c[2] || c[3] : c[3] || c[2];
        if (st !== stage) { stage = st; h += `<div class="mstage">${esc(st || '—')}</div>`; ch = null; }
        if (a.ch !== ch) { ch = a.ch; h += `<div class="mchap">${esc(VI ? c[4] || c[5] : c[5] || c[4])}</div>`; }
      } else if (a.type !== type || stage !== null) { stage = null; type = a.type; h += `<div class="mstage">${MISSION_TYPES[a.type]}</div>`; }
      h += actHtml(a);
    }
    body.querySelector('#mtl').innerHTML = h || '<div class="empty">Không có kết quả</div>';
  };
  body.querySelector('.mtabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (!b) return; tab = +b.dataset.tab; body.querySelector('#mq').value = ''; render(); body.scrollTop = 0; };
  let qT; body.querySelector('#mq').oninput = () => { clearTimeout(qT); qT = setTimeout(render, 150); };
  body.querySelector('#mtl').onclick = e => { const b = e.target.closest('[data-id]'); if (!b) return; onPick(b.dataset.id); closeSheet(); };
  render();
  body.querySelector('.mid.on')?.scrollIntoView({ block: 'center' });
}

// Dựng form cho 1 lệnh. ctx: { listType, entity, game }
async function buildForm(root, cmd, ctx) {
  const vals = {}; const g = ctx.game;
  const needProps = cmd.params.some(p => p.type === 'propmainList' || p.type === 'propSub');
  const [mains, subs] = needProps ? await Promise.all([getData(g, T.RELIC_MAIN), getData(g, T.RELIC_SUB)]) : [[], []];
  // Thánh di vật Genshin: chỉ cho chọn tổ hợp hợp lệ như game gốc (sai luật là UI Túi trong game bị kẹt)
  const gi = g === 1 && ctx.listType === 'artifactList' && ctx.entity ? ctx.entity : null;
  const star = gi?.starType;
  let boundList = false, h = '';
  cmd.params.forEach((p, i) => {
    const id = `p${i}`, lbl = `<label>${esc(p.label || p.type)}${p.required ? ' *' : ''}</label>`;
    if (ctx.entity && p.type === ctx.listType && !boundList) { boundList = true; vals[i] = String(ctx.entity.id); return; }
    switch (p.type) {
      case 'select': {
        const d = selectDefault(p); vals[i] = d;
        h += `<div class="field inl">${lbl}<select data-i="${i}">${Object.entries(p.data || {}).map(([k, t]) => `<option value="${esc(k)}" ${k === d ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>`; break;
      }
      case 'range': {
        const max = gi && p.format === 's-lv' ? GI_RELIC.maxLv(star) : p.max;
        vals[i] = String(ctx.entity?._qty && p.format === 's-x' ? ctx.entity._qty : (p.value ?? p.min ?? ''));
        h += `<div class="field inl"><label title="${esc(p.label || p.type)}${max !== p.max ? ` (tối đa ${max})` : ''}">${esc(p.label || p.type)}${p.required ? ' *' : ''}${max !== p.max ? ` <span class="dim">(tối đa ${max} với ${star}★)</span>` : ''}</label><div class="range"><input type="number" data-i="${i}" data-max="${max}" min="${p.min}" max="${max}" value="${esc(vals[i])}" inputmode="numeric"></div></div>`; break;
      }
      case 'textoff': vals[i] = p.value || ''; h += `<div class="dim">${esc(p.label)}: <code>${esc(p.value)}</code></div>`; break;
      case 'propmainList': {
        const list = mains.filter(m => (ctx.entity?.main == null || m.grup === ctx.entity.main) && (!gi || GI_RELIC.mainOk(gi.equipType, m)));
        vals[i] = list[0] ? String(list[0].id) : '';
        h += `<div class="field inl">${lbl}<select data-i="${i}" data-main>${list.map(m => `<option value="${m.id}" data-key="${esc(GI_RELIC.statKey(m.name))}">${esc(m.name)}</option>`).join('')}</select></div>`; break;
      }
      case 'propSub': {
        const list = gi ? subs.filter(s => s.grup === GI_RELIC.subGroup(star) && GI_RELIC.subOk(s))
          : subs.filter(s => ctx.entity?.sub == null || s.grup === ctx.entity.sub);
        const n = gi ? GI_RELIC.maxLines(star) : ctx.entity?.appendPropNum || 4, step = p.format === 'blank-colon-step';
        vals[i] = '';
        h += `<div class="field">${lbl}<div class="dim" style="margin-bottom:4px">Chỉ số phụ · Số lần${step ? ' · Bậc (step)' : ''}${gi ? ` · tổng số lần tối đa ${GI_RELIC.maxRolls(star)} (${star}★)` : ''}</div>`;
        for (let k = 0; k < n; k++) h += `<div class="subslot ${step ? '' : 'nostep'}" data-sub="${i}" style="margin-top:6px">
          <select data-s="id"><option value="">— trống —</option>${list.map(s => `<option value="${s.id}" data-key="${esc(GI_RELIC.statKey(s.name))}" data-step="${s.stats?.StepNum ?? 2}">${esc(s.name)}</option>`).join('')}</select>
          <input data-s="n" type="number" min="1" value="1" inputmode="numeric">${step ? `<input data-s="st" type="number" min="0" value="2" inputmode="numeric">` : ''}</div>`;
        h += `</div>`; break;
      }
      case 'missionList': if (g === 2) {
        vals[i] = p.value ?? '';
        h += `<div class="field inl wide"><label>${esc(p.label || 'Mission')} (ID)</label><div class="mrow"><input type="number" data-i="${i}" value="${esc(vals[i])}" inputmode="numeric" placeholder="ID">
          <button type="button" class="ghost sm" data-mission="${i}">📜 Chọn nhiệm vụ</button></div><div class="dim mname" data-mname="${i}"></div></div>`; break;
      } // Genshin: ô nhập ID thường
      default: {
        vals[i] = p.value ?? '';
        const hint = /List$/.test(p.type) ? ' (ID)' : '';
        h += `<div class="field inl"><label>${esc(p.label || p.type)}${hint}</label><input type="${p.type === 'number' ? 'number' : 'text'}" data-i="${i}" value="${esc(vals[i])}" placeholder="${esc(p.label || '')}${hint}" autocapitalize="off" spellcheck="false"></div>`;
      }
    }
  });
  root.innerHTML = `<div class="form">${h || '<div class="dim">Lệnh này không có tham số.</div>'}</div>
    ${gi ? '<div class="err" id="relicWarn" hidden></div>' : ''}
    <div class="preview field"><label>Lệnh sẽ gửi (sửa được)</label><textarea id="cmdOut" rows="2" spellcheck="false" autocapitalize="off"></textarea></div>
    <div class="actions"><button class="ghost" id="btnCopyCmd">Copy</button><button id="btnSendCmd">Gửi Yuuki Bot</button></div>`;
  const out = root.querySelector('#cmdOut');
  root.querySelectorAll('[data-mission]').forEach(btn => {
    const i = btn.dataset.mission, inp = root.querySelector(`input[data-i="${i}"]`), nm = root.querySelector(`[data-mname="${i}"]`);
    const showName = async () => { const { MISSIONS } = await import('./missions.js'); const m = MISSIONS.find(m => String(m[0]) === inp.value); nm.textContent = m ? missionName(m) : ''; };
    inp.addEventListener('input', showName);
    btn.onclick = () => openMissionPicker(inp.value, id => { inp.value = id; inp.dispatchEvent(new Event('input', { bubbles: true })); });
  });
  const compose = () => {
    root.querySelectorAll('[data-sub]').length && cmd.params.forEach((p, i) => {
      if (p.type !== 'propSub') return;
      vals[i] = [...root.querySelectorAll(`[data-sub="${i}"]`)].map(row => {
        const sid = row.querySelector('[data-s=id]').value; if (!sid) return null;
        const n = row.querySelector('[data-s=n]').value || '1', st = row.querySelector('[data-s=st]')?.value || '2';
        return p.format === 'blank-colon-step' ? `${sid}:${n}:${st}` : p.format === 'blank-comma' ? `${sid},${n}` : `${sid}:${n}`;
      }).filter(Boolean).join(' ');
    });
    let s = cmd.value;
    const noArg = isMission(cmd) && MISSION_NOARG.has(vals[cmd.params.findIndex(p => p.type === 'select')]);
    cmd.params.forEach((p, i) => { const v = vals[i]; if (v != null && v !== '' && !(noArg && p.type !== 'select')) s += fmt(p, v); });
    out.value = s;
    if (gi) checkRelic();
  };
  // Chặn gửi món sai luật: dòng phụ trùng nhau / trùng chỉ số chính, quá tổng số lần, cấp vượt mức
  const checkRelic = () => {
    const errs = [], rows = [...root.querySelectorAll('[data-sub]')].filter(r => r.querySelector('[data-s=id]').value);
    const keys = rows.map(r => r.querySelector('[data-s=id]').selectedOptions[0].dataset.key);
    const mainKey = root.querySelector('[data-main]')?.selectedOptions[0]?.dataset.key;
    if (new Set(keys).size !== keys.length) errs.push('Hai dòng phụ trùng chỉ số.');
    if (mainKey && keys.includes(mainKey)) errs.push('Dòng phụ không được trùng chỉ số chính.');
    const total = rows.reduce((a, r) => a + Math.max(1, +r.querySelector('[data-s=n]').value || 1), 0);
    if (total > GI_RELIC.maxRolls(star)) errs.push(`Tổng số lần dòng phụ ${total} > ${GI_RELIC.maxRolls(star)}.`);
    root.querySelectorAll('[data-max]').forEach(x => { if (+x.value > +x.dataset.max) errs.push(`Cấp tối đa ${x.dataset.max} với ${star}★.`); });
    const w = root.querySelector('#relicWarn');
    w.hidden = !errs.length; w.textContent = errs.join(' ');
    root.querySelector('#btnSendCmd').disabled = errs.length > 0;
  };
  root.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.s === 'id') { const st = t.parentElement.querySelector('[data-s=st]'); const o = t.selectedOptions[0]; if (st && o?.dataset.step) st.value = o.dataset.step; }
    if (t.dataset.i != null) { vals[t.dataset.i] = t.value; root.querySelectorAll(`[data-i="${t.dataset.i}"]`).forEach(o => { if (o !== t) o.value = t.value; }); }
    if (t !== out) compose();
  });
  root.addEventListener('change', e => { if (e.target.tagName === 'SELECT') compose(); });
  // focus vào ô số → chọn hết để gõ đè (setTimeout cho mobile, nơi mouseup bỏ chọn)
  root.addEventListener('focusin', e => { const t = e.target; if (t.matches?.('input[type=number], input[type=text]')) setTimeout(() => t.select(), 0); });
  root.querySelector('#btnCopyCmd').onclick = () => copy(out.value);
  root.querySelector('#btnSendCmd').onclick = () => enqueue(out.value, ctx.game);
  compose();
  if (gi) checkRelic();
}

// ============ chi tiết 1 mục ============
async function openDetail(x, cat = state.cat) {
  const g = state.game;
  const info = [];
  if (x.elementType != null && ELEMENT[g][x.elementType]) info.push(ELEMENT[g][x.elementType]);
  if (x.weaponType != null && WEAPON_TYPE[g][x.weaponType]) info.push(WEAPON_TYPE[g][x.weaponType]);
  if (cat === 'relic' && RELIC_SLOT[g][x.equipType]) info.push(RELIC_SLOT[g][x.equipType]);
  if (cat === 'item') { const gr = ITEM_GROUPS[g].find(gr => gr.id === x._g); gr?.label && info.push(gr.label); }
  if (x.typeMonster && MONSTER_TYPE[x.typeMonster]) info.push(MONSTER_TYPE[x.typeMonster]);
  const body = openSheet(`<div class="detail-top">${icon(x)}<div><h3>${esc(x.name || '(không tên)')}</h3>
    <div>${stars(x.starType)} <span class="dim">${info.map(esc).join(' · ')}</span></div>
    <div class="dim">ID <code id="dId">${x.id}</code> <button class="ghost sm" id="btnCopyId">Copy ID</button></div></div></div>
    ${cat === 'weapon' ? '<div id="wInfo"></div>' : ''}
    ${cat === 'relic' && x._set && x._set !== '0' ? `<h4>Bộ: ${esc(setName(x._set))}</h4>${bonusHtml(x._set)}` : ''}
    ${x.desc || x.desc2 ? `<div class="desc">${esc(cleanText(x.desc || x.desc2))}</div>` : ''}
    ${cat === 'avatar' || cat === 'weapon' ? '<details class="cmdsec"><summary>Lệnh</summary><div id="formBox" class="dim">Đang tải cú pháp lệnh…</div></details>'
      : '<h4>Lệnh</h4><div id="formBox" class="dim">Đang tải cú pháp lệnh…</div>'}
    ${cat === 'avatar' ? '<div id="aInfo"></div>' : ''}`);
  body.querySelector('#btnCopyId').onclick = () => copy(String(x.id));
  if (cat === 'avatar') {
    const b = document.createElement('button'); b.className = 'ghost sm';
    const paint = () => b.textContent = isOwned(g, x.id) ? '✓ Đã có' : '+ Đánh dấu đã có';
    paint(); b.onclick = () => { setOwned(g, [x.id], !isOwned(g, x.id)); paint(); if (state.cat === 'team') renderTeams(); };
    body.querySelector('#btnCopyId').after(' ', b);
  }
  if (cat === 'weapon') weaponInfo(body.querySelector('#wInfo'), g, x.id);
  if (cat === 'avatar') import('./skills.js').then(m => m.avatarInfo(body.querySelector('#aInfo'), g, x.id, state.lang)).catch(() => {});
  try {
    const cmds = await getCommands(g);
    if (g === 1 && cat === 'avatar') return genshinAvatar(body, x, cmds);
    const cmd = pickCommand(cmds, cat);
    if (!cmd) { body.querySelector('#formBox').innerHTML = `Không tìm thấy lệnh phù hợp trong bộ lệnh của server. <button class="ghost sm" id="raw">Dùng /give ${x.id}</button>`; body.querySelector('#raw').onclick = () => enqueue(`/give ${x.id}`, g); return; }
    const box = body.querySelector('#formBox'); box.className = '';
    box.insertAdjacentHTML('beforebegin', `<div class="dim" style="margin-bottom:8px">${esc(cmd.label || '')}${cmd.warning ? `<br><span class="warn">⚠ ${esc(cmd.warning)}</span>` : ''}</div>`);
    // Vũ khí / Vật phẩm: số lượng mặc định 1 (file lệnh Genshin để sẵn 100)
    await buildForm(box, cmd, { listType: LIST_PARAM[cat], entity: cat === 'weapon' || cat === 'item' ? { ...x, _qty: 1 } : x, game: g });
  } catch (e) { body.querySelector('#formBox').innerHTML = `<span class="err">Lỗi tải lệnh: ${esc(e.message)}</span>`; }
}

// Hiệu ứng vũ khí / Nón Ánh Sáng + chỉ số cấp tối đa (weapon_info.js ~360 KB, chỉ tải khi mở chi tiết vũ khí)
let weaponData;
async function weaponInfo(el, g, id) {
  try {
    weaponData ??= import('./weapon_info.js').then(m => m.WEAPON_INFO);
    const w = (await weaponData)[g]?.[id]; if (!w) return;
    const L = state.lang === 'VI' ? 'vi' : 'en', p = w[L] || w.en;
    el.innerHTML = `${w.stats.length ? `<div class="wstats"><span class="dim">Lv${w.lv}</span>${w.stats.map(s => `<span>${esc(s[L] || s.en)} <b>${esc(s.v)}</b></span>`).join('')}</div>` : ''}
      ${p ? `<h4>${esc(p.name)} <span class="dim">· ${g === 1 ? 'Tinh luyện R1–R5' : 'Chồng ấn S1–S5'}</span></h4><div class="setbonus">${esc(p.text)}</div>` : ''}`;
  } catch {}
}

// Genshin: server thêm nhân vật qua item THẺ nhân vật (vd. Ayaka 10000002 → item 1002),
// /give <ID nhân vật> bị từ chối ("is an avatar id"). Map qua icon UI_AvatarIcon_X(.png ↔ _Card.png).
async function genshinCard(av) {
  const items = await getData(1, T.ITEM);
  const k = (av.icon || '').match(/UI_AvatarIcon_(.+)\.png/)?.[1];
  const byIcon = k && items.find(i => (i.icon || '').endsWith(`UI_AvatarIcon_${k}_Card.png`));
  if (byIcon) return byIcon;
  const n = av.id - 10000000, id = n < 100 ? 1000 + n : 4000 + n;
  return items.find(i => i.id === id) || null;
}
async function genshinAvatar(body, x, cmds) {
  const box = body.querySelector('#formBox'); box.className = '';
  const card = await genshinCard(x);
  const items = await getData(1, T.ITEM);
  // thẻ 1xxx → Stella 11xx, thẻ 4xxx → Stella 5xxx (đúng cả Traveler 1005/1007 → 1105/1107)
  const stellaId = card && (card.id < 2000 ? card.id + 100 : card.id + 1000);
  const stella = card && items.find(i => i.id === stellaId && isStella(i));
  const cmd = pickCommand(cmds, 'item');
  if (!card || !cmd) { box.innerHTML = `<span class="warn">Không tìm thấy item thẻ của nhân vật này.</span>`; return; }
  box.insertAdjacentHTML('beforebegin', `<div class="dim" style="margin-bottom:8px">Thêm nhân vật = give item thẻ <b>${esc(card.name)}</b> (ID <code>${card.id}</code>), không phải ID nhân vật <code>${x.id}</code>.</div>`);
  await buildForm(box, cmd, { listType: LIST_PARAM.item, entity: { ...card, _qty: 1 }, game: 1 });
  if (stella) box.insertAdjacentHTML('beforeend', `<h4>Cung mệnh</h4><div class="row"><span class="dim" style="flex:1">${esc(stella.name)} (ID <code>${stella.id}</code>)</span>
    ${[1, 6].map(n => `<button class="sm ghost" data-quick="${esc(composeQuick(cmd, stella.id, n))}">+${n}</button>`).join('')}</div>`);
}
function composeQuick(cmd, id, qty, listType = 'itemList') {
  let s = cmd.value, bound = false;
  cmd.params.forEach(p => {
    let v;
    if (p.type === listType && !bound) { bound = true; v = String(id); }
    else if (p.type === 'select') v = selectDefault(p);
    else if (/s-x/.test(p.format) || /quantity|amount|number/i.test(p.label || '')) v = String(qty);
    else if (p.type === 'range') v = String(p.value ?? '');
    else v = p.value ?? '';
    if (v !== '') s += fmt(p, v);
  });
  return s;
}


// ============ tab "Đội hình" ============
// Tướng đang có do người dùng tự đánh dấu (server private không có API liệt kê tướng của tài khoản).
const ownedSet = g => new Set(state.owned[g] || []);
const isOwned = (g, id) => (state.owned[g] || []).includes(id);
function setOwned(g, ids, on) {
  const s = ownedSet(g); ids.forEach(id => on ? s.add(id) : s.delete(id));
  state.owned[g] = [...s]; save(LS.owned, state.owned);
}
// TEAMS dùng tên EN → đổi sang ID qua danh sách EN (dữ liệu hiển thị vẫn theo ngôn ngữ đang chọn)
async function teamData(g) {
  const [en, cur] = await Promise.all([getData(g, T.AVATAR, 'EN'), getData(g, T.AVATAR)]);
  const byName = new Map(en.map(x => [cleanText(x.name).trim(), x.id]));   // vd. "Silver Wolf LV.<unbreak>999</unbreak>"
  const byId = new Map(cur.map(x => [x.id, x.name && /<|\\n/.test(x.name) ? { ...x, name: cleanText(x.name).replace(/\n/g, ' ') } : x]));
  const teams = TEAMS[g].map((t, i) => ({ ...t, i, slots: t.slots.map(s => s.split('|').map(n => /^\d+$/.test(n) ? +n : byName.get(n)).filter(id => byId.has(id))) }));
  return { teams, byId };
}
// mỗi tướng chỉ lấp 1 ô (vd. Silver Wolf là phương án của 2 ô Acheron)
function teamPicks(t, own) {
  const used = new Set();
  const picks = t.slots.map(alts => { const o = alts.find(id => own.has(id) && !used.has(id)); if (o != null) used.add(o); return { owned: o != null, id: o, alts }; });
  picks.forEach(p => { if (p.id == null) { p.id = p.alts.find(id => !used.has(id)) ?? p.alts[0]; used.add(p.id); } });
  return picks;
}
let teamCtx = null;
async function renderTeams() {
  const g = state.game, f = F(), q = norm($('q').value.trim());
  const token = Symbol(), tk = refresh.token; renderTeams.token = token;
  let d; try { d = await teamData(g); } catch (e) { $('count').innerHTML = `<span class="err">Lỗi tải dữ liệu: ${esc(e.message)}</span>`; return; }
  if (renderTeams.token !== token || refresh.token !== tk || state.cat !== 'team' || state.game !== g) return;
  const own = ownedSet(g), { teams, byId } = d;
  const nm = id => byId.get(id)?.name || id;
  const rows = teams.map(t => { const picks = teamPicks(t, own); return { t, picks, miss: picks.filter(p => !p.owned).length }; });
  const full = rows.filter(r => !r.miss).length, one = rows.filter(r => r.miss <= 1).length;
  $('filters').innerHTML = chipRow('Trạng thái', 'st', [['full', `Đủ tướng <span class="dim">${full}</span>`], ['one', `Thiếu tối đa 1 <span class="dim">${one}</span>`]]);
  const list = rows.filter(r => (f.st !== 'full' || !r.miss) && (f.st !== 'one' || r.miss <= 1) &&
    (!q || norm(r.t.name + ' ' + r.t.tag).includes(q) || r.t.slots.flat().some(id => norm(nm(id)).includes(q))))
    .sort((a, b) => a.miss - b.miss || a.t.i - b.t.i);
  teamCtx = { g, rows: list, byId };
  state.list = []; state.shown = 0;
  const nOwn = [...own].filter(id => byId.has(id)).length;
  $('count').textContent = `${list.length} đội`;
  $('grid').innerHTML = `<div class="teamwrap">
    <div class="ownbar"><span>Tướng của tôi: <b>${nOwn}</b> / ${byId.size}</span><button class="sm" id="btnOwned">Chọn tướng của tôi</button></div>
    ${nOwn ? '' : '<div class="hint">Chưa đánh dấu tướng nào. Bấm <b>Chọn tướng của tôi</b> để tick những tướng đang có, các đội sẽ được xếp theo số tướng còn thiếu.</div>'}
    <div class="teams">${list.map((r, k) => `<div class="team">
      <div class="th"><b>${esc(r.t.name)}</b><span class="dim">${esc(r.t.tag)}</span><span class="miss ${r.miss ? '' : 'ok'}">${r.miss ? `Thiếu ${r.miss}` : 'Đủ ✓'}</span></div>
      <div class="tm">${r.picks.map(p => { const x = byId.get(p.id) || { name: String(p.id) };
        const alt = p.alts.filter(id => id !== p.id).map(nm);
        return `<div class="mem ${p.owned ? '' : 'no'}" data-av="${p.id}">${icon(x)}<div class="nm">${esc(x.name)}</div>${alt.length ? `<div class="alt">hoặc ${esc(alt.join(', '))}</div>` : ''}</div>`; }).join('')}</div>
      ${r.t.note || r.t.src ? `<div class="dim note">${esc(r.t.note || '')}${r.t.src ? ` <span class="srcb">· ${esc(r.t.src)}</span>` : ''}</div>` : ''}
      ${TEAM_HOW[g]?.[r.t.name] ? `<details class="how"><summary>Cách vận hành</summary><div>${esc(TEAM_HOW[g][r.t.name])}</div></details>` : ''}
      ${r.miss ? `<div class="row"><button class="sm ghost" data-give="${k}">Give ${r.miss} tướng thiếu</button></div>` : ''}
    </div>`).join('') || '<div class="empty">Không có đội phù hợp</div>'}</div>
    <div class="dim src">Đội hình tổng hợp từ các trang hướng dẫn (Game8, Prydwen, KQM, genshin.gg…). Ô có "hoặc" là tướng thay thế được.</div>
  </div>`;
}
$('grid').addEventListener('click', e => {
  if (state.cat !== 'team' || !teamCtx) return;
  if (e.target.id === 'btnOwned') return openOwnedPicker();
  const m = e.target.closest('[data-av]'); if (m) { const x = teamCtx.byId.get(+m.dataset.av); return x && openDetail(x, 'avatar'); }
  const gb = e.target.closest('[data-give]'); if (gb) giveMissing(teamCtx.rows[+gb.dataset.give]);
});
async function giveMissing(r) {
  const g = state.game;
  if (!state.user) { toast('Chưa đăng nhập'); return openAccount(); }
  if (!state.chars[g]) { toast(`Chọn nhân vật ${GAMES[g].short} trước`); return openAccount(); }
  try {
    const cmds = await getCommands(g), out = [];
    for (const p of r.picks.filter(p => !p.owned)) {
      const x = teamCtx.byId.get(p.id);
      if (g === 1) {   // Genshin: give item thẻ nhân vật
        const card = await genshinCard(x), cmd = pickCommand(cmds, 'item');
        if (card && cmd) out.push([p.id, composeQuick(cmd, card.id, 1)]);
      } else {
        const cmd = pickCommand(cmds, 'avatar');
        if (cmd) out.push([p.id, composeQuick(cmd, p.id, 1, LIST_PARAM.avatar)]);
      }
    }
    if (!out.length) return toast('Không ghép được lệnh cho tướng thiếu');
    if (!confirm(`Gửi ${out.length} lệnh cho Yuuki Bot?\n\n${out.map(o => o[1]).join('\n')}`)) return;
    out.forEach(o => enqueue(o[1], g));
    setOwned(g, out.map(o => o[0]), true);
    toast(`Đã xếp hàng ${out.length} lệnh, đánh dấu là đã có`);
    renderTeams();
  } catch (e) { toast('Lỗi: ' + e.message); }
}
async function openOwnedPicker() {
  const g = state.game;
  const list = (await getData(g, T.AVATAR)).filter(x => !isJunk(x) && x.icon)
    .sort(byStarId);
  const own = ownedSet(g);
  const body = openSheet(`<h3>Tướng của tôi · ${esc(GAMES[g].short)}</h3>
    <div class="dim">Chạm để đánh dấu tướng đang có. Chỉ lưu trên trình duyệt này.</div>
    <div class="row" style="margin:8px 0"><input id="ownQ" placeholder="Tìm tên…" autocomplete="off" style="flex:1"><button class="ghost sm" id="ownAll">Chọn hết</button><button class="ghost sm" id="ownNone">Bỏ hết</button></div>
    <div class="dim" id="ownCount"></div>
    <div class="owngrid">${list.map(x => `<div class="own ${own.has(x.id) ? 'on' : ''}" data-id="${x.id}" data-n="${esc(norm(x.name))}">${icon(x)}<span>${esc(cleanText(x.name))}</span></div>`).join('')}</div>`,
    () => { if (state.cat === 'team') renderTeams(); });
  const count = () => body.querySelector('#ownCount').textContent = `Đã chọn ${body.querySelectorAll('.own.on').length} / ${list.length}`;
  count();
  body.querySelector('.owngrid').onclick = e => { const c = e.target.closest('.own'); if (!c) return; const on = !c.classList.contains('on'); c.classList.toggle('on', on); setOwned(g, [+c.dataset.id], on); count(); };
  body.querySelector('#ownQ').oninput = e => { const q = norm(e.target.value.trim()); body.querySelectorAll('.own').forEach(c => c.hidden = !!q && !c.dataset.n.includes(q)); };
  const bulk = on => { const vis = [...body.querySelectorAll('.own')].filter(c => !c.hidden); vis.forEach(c => c.classList.toggle('on', on)); setOwned(g, vis.map(c => +c.dataset.id), on); count(); };
  body.querySelector('#ownAll').onclick = () => bulk(true);
  body.querySelector('#ownNone').onclick = () => bulk(false);
}

// ============ tab "Lệnh khác" ============
async function renderCommands() {
  $('count').textContent = '';
  const g = state.game, tk = refresh.token;
  try {
    const cmds = await getCommands(g);
    if (refresh.token !== tk) return;
    const ch = state.chars[g];
    $('grid').innerHTML = `<div style="grid-column:1/-1">
      <div class="dim">Bộ lệnh: <b>${esc(ch?.server?.title || (g === 1 ? 'Grasscutter (mặc định)' : 'LunarCore'))}</b> · ${cmds.length} lệnh. Bấm vào lệnh để mở form.</div>
      <div class="field" style="margin-top:8px"><label>Lệnh tự gõ</label><div class="row"><input id="freeCmd" placeholder="/heal" autocapitalize="off" spellcheck="false" style="flex:1"><button id="btnFree">Gửi</button></div></div>
      ${cmds.map((c, i) => `<details class="cmd-card" data-i="${i}"><summary>${esc(c.head || c.value)}<span class="dim">${esc(c.label || '')}</span></summary><div class="cbox" style="margin-top:8px"></div></details>`).join('')}
    </div>`;
    $('btnFree').onclick = () => enqueue($('freeCmd').value, g);
    $('freeCmd').onkeydown = e => { if (e.key === 'Enter') enqueue($('freeCmd').value, g); };
    $('grid').querySelectorAll('details').forEach(d => d.addEventListener('toggle', () => {
      if (!d.open || d.dataset.built) return; d.dataset.built = 1;
      const c = cmds[+d.dataset.i];
      if (c.warning) d.querySelector('.cbox').insertAdjacentHTML('beforebegin', `<div class="warn" style="margin-top:6px">⚠ ${esc(c.warning)}</div>`);
      buildForm(d.querySelector('.cbox'), c, { game: g });
    }));
  } catch (e) { $('grid').innerHTML = `<div class="empty err">Lỗi tải bộ lệnh: ${esc(e.message)}</div>`; }
}

// ============ tài khoản / session ============
function gameOf(acc) { return acc?.server?.type_game; }
function renderAcctLabel() {
  const ch = state.chars[state.game];
  $('acctLabel').textContent = !state.user ? 'Đăng nhập' : ch ? `${ch.player.data.nickname || 'UID ' + ch.player.data.uid}` : 'Chọn nhân vật';
}
function parseKey(raw) {
  raw = (raw || '').trim(); if (!raw) return null;
  try { raw = decodeURIComponent(raw); } catch {}
  if (raw.startsWith('{')) { const o = JSON.parse(raw); if (!o.sessionKey) throw new Error('JSON không có sessionKey'); return o; }
  return { sessionKey: raw };
}
function setUser(o) { state.user = o; save(LS.user, o); connectSocket(); loadAccounts(); renderAcctLabel(); }
async function loadAccounts() {
  if (!state.user) return;
  try {
    const r = await fetch(`${API}/account`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: state.user.sessionKey }) });
    const j = await r.json();
    if (j.retcode !== 200) throw new Error(j.message || 'retcode ' + j.retcode);
    const acc = j.data?.account;
    if (acc) { state.user = { ...state.user, uid: state.user.uid ?? acc.id, username: state.user.username ?? acc.username }; save(LS.user, state.user); }
    state.accounts = (j.data?.player || []).filter(a => a.player?.data?.uid);
    // tự chọn nếu mỗi game chỉ có 1 nhân vật; làm mới bản đã lưu
    for (const g of [1, 2]) {
      const list = state.accounts.filter(a => gameOf(a) === g);
      const cur = state.chars[g];
      const fresh = cur && list.find(a => a.server.id === cur.server.id && a.player.data.uid === cur.player.data.uid);
      if (fresh) state.chars[g] = fresh; else if (list.length === 1) state.chars[g] = list[0]; else if (cur && !fresh) delete state.chars[g];
    }
    save(LS.chars, state.chars); renderAcctLabel();
    if (!$('sheet').hidden && $('sheetBody').querySelector('#accList')) renderAccountList();
    loadAccounts.err = null;
  } catch (e) { loadAccounts.err = e.message; toast('Lỗi tải tài khoản: ' + e.message, 4000); }
}
function bookmarklet() {
  const url = location.href.split('#')[0];
  return `javascript:(function(){var m=document.cookie.match(/(?:^|; )yuukips_user=([^;]*)/);if(!m){alert('Chưa đăng nhập ps-new.yuuki.me (không thấy cookie yuukips_user)');return}location.href=${JSON.stringify(url)}+'#k='+m[1]})()`;
}
function renderAccountList() {
  const box = $('sheetBody').querySelector('#accList'); if (!box) return;
  if (!state.accounts.length) { box.innerHTML = `<div class="dim">${loadAccounts.err ? `<span class="err">${esc(loadAccounts.err)}</span>` : 'Chưa có nhân vật nào (hoặc đang tải).'}</div>`; return; }
  const groups = [1, 2].map(g => [g, state.accounts.filter(a => gameOf(a) === g)]).filter(([, l]) => l.length);
  const others = state.accounts.filter(a => !GAMES[gameOf(a)]);
  box.innerHTML = groups.map(([g, list]) => `<div class="acc-group">` + list.map(a => {
    const sel = state.chars[g] && state.chars[g].server.id === a.server.id && state.chars[g].player.data.uid === a.player.data.uid;
    return `<div class="acc-item ${sel ? 'sel' : ''}" data-sid="${esc(a.server.id)}" data-uid="${esc(a.player.data.uid)}">
      <span class="gtag g${g}">${GAMES[g].short}</span>
      <div style="flex:1;min-width:0"><b>${esc(a.player.data.nickname || '(không tên)')}</b> <span class="dim">UID ${esc(a.player.data.uid)}</span><div class="dim">${esc(a.server.title || a.server.id)}</div></div>
      ${sel ? '<span class="ok">✓</span>' : ''}</div>`;
  }).join('') + `</div>`).join('') + (others.length ? `<div class="dim" style="margin-top:8px">Ẩn ${others.length} nhân vật ở game khác.</div>` : '');
  box.onclick = e => {
    const it = e.target.closest('.acc-item'); if (!it) return;
    const a = state.accounts.find(a => a.server.id === it.dataset.sid && String(a.player.data.uid) === it.dataset.uid);
    const g = gameOf(a); const oldApi = apiGame(g);
    state.chars[g] = a; save(LS.chars, state.chars);
    if (g !== state.game) { state.game = g; save(LS.game, g); renderGames(); refresh(); }
    else if (apiGame(g) !== oldApi && state.cat === 'cmd') refresh();
    renderAcctLabel(); renderAccountList();
    toast(`Đã chọn ${a.player.data.nickname} · ${GAMES[g].short}`);
  };
}
function openAccount() {
  const u = state.user;
  let exp = '';
  if (u?.expiredlogin) { const d = new Date(u.expiredlogin * 1000), left = (d - Date.now()) / 864e5; exp = `Hết hạn: <b class="${left < 0 ? 'err' : left < 3 ? 'warn' : 'ok'}">${d.toLocaleString('vi-VN')}</b> (${left < 0 ? 'ĐÃ HẾT HẠN' : 'còn ' + left.toFixed(1) + ' ngày'})`; }
  const bm = bookmarklet();
  const body = openSheet(`<h3>Tài khoản</h3>
    ${u ? `<div>${u.username ? `<b>${esc(u.username)}</b> ` : ''}<span class="dim">${u.uid ? 'uid ' + esc(u.uid) : ''}</span></div><div class="dim">${exp || 'Không rõ hạn session'} · Socket: <span id="sockTxt"></span></div>
      <h4>Nhân vật</h4><div id="accList"></div>
      <div class="row" style="margin-top:10px"><button class="ghost sm" id="btnReload">Tải lại danh sách</button><button class="ghost sm" id="btnLogout">Xoá session khỏi máy</button></div>`
      : `<div class="dim">Chưa có session. Đăng nhập ở ps-new.yuuki.me rồi dùng bookmarklet bên dưới.</div>`}
    <h4>Lấy session bằng bookmarklet</h4>
    <ol class="dim"><li>Bấm <b>Copy</b>, tạo bookmark tên <code>ykey</code>, URL = đoạn mã.</li>
      <li>Mở <a href="https://ps-new.yuuki.me/account" target="_blank" rel="noopener">ps-new.yuuki.me</a> và đăng nhập.</li>
      <li>Chrome Android: gõ <code>ykey</code> vào thanh địa chỉ, chọn dòng bookmark ⭐. Safari/máy tính: bấm bookmark.</li></ol>
    <div class="row"><button class="sm" id="btnBm">Copy bookmarklet</button><a class="bm" id="bmLink">ykey</a><span class="dim">← máy tính: kéo lên thanh bookmark</span></div>
    <details style="margin-top:10px"><summary class="dim">Dán session thủ công</summary>
      <textarea id="keyIn" placeholder='Cookie yuukips_user (JSON) hoặc chỉ sessionKey' style="margin-top:6px"></textarea>
      <button class="sm" id="btnKey" style="margin-top:6px">Lưu</button></details>`);
  body.querySelector('#bmLink').href = bm;
  body.querySelector('#btnBm').onclick = () => copy(bm);
  body.querySelector('#btnKey').onclick = () => { try { const o = parseKey(body.querySelector('#keyIn').value); if (o) { setUser(o); openAccount(); } } catch (e) { toast('Không đọc được: ' + e.message); } };
  if (u) {
    body.querySelector('#btnReload').onclick = () => loadAccounts().then(renderAccountList);
    body.querySelector('#btnLogout').onclick = () => { localStorage.removeItem(LS.user); localStorage.removeItem(LS.chars); state.user = null; state.chars = {}; state.accounts = []; socket?.disconnect(); socket = null; setSock(); renderAcctLabel(); openAccount(); };
    renderAccountList(); setSock();
  }
}
$('btnAcct').onclick = openAccount;

// ============ socket + hàng đợi lệnh ============
function setSock() {
  const st = !socket ? 'off' : socket.connected ? 'on' : 'bad';
  $('sockDot').className = 'dot ' + st;
  const t = $('sheetBody').querySelector('#sockTxt'); if (t) t.innerHTML = st === 'on' ? '<span class="ok">đã kết nối</span>' : st === 'bad' ? '<span class="err">mất kết nối</span>' : 'chưa kết nối';
}
function connectSocket() {
  if (!state.user || typeof io === 'undefined') return;
  socket?.disconnect();
  socket = io(API, { transports: ['websocket'], auth: { sessionKey: state.user.sessionKey } });
  ['connect', 'disconnect', 'connect_error'].forEach(ev => socket.on(ev, setSock));
  socket.on('cmdRsp', d => {
    const rl = d.retcode === 429 || d.retcode === 408;
    addLog({ t: (rl ? '⏳ ' : '') + (d.message ?? JSON.stringify(d)), cls: rl || (d.retcode !== 200 && !d.queue_num) ? 'err' : '' });
    if (rl) queue.pauseUntil = Date.now() + 60000;
  });
  setSock();
}
const MINI = new URLSearchParams(location.search).has('mini');
const queue = { items: [], last: 0, timer: null, pauseUntil: 0 };
function enqueue(text, game) {
  text = (text || '').trim(); if (!text) return;
  if (!state.user) { toast('Chưa đăng nhập'); return openAccount(); }
  const ch = state.chars[game];
  if (!ch) { toast(`Chọn nhân vật ${GAMES[game].short} trước`); return openAccount(); }
  queue.items.push({ text, ch, game });
  pump();
  const wait = Math.max(0, queue.last + SEND_GAP - Date.now(), queue.pauseUntil - Date.now());
  toast(queue.items.length > 1 || wait > 0 ? `Đã xếp hàng (${queue.items.length}) – gửi sau ~${Math.ceil(wait / 1000) + (queue.items.length - 1) * SEND_GAP / 1000}s` : 'Đã gửi');
}
// Nút bay: gộp các lần bấm còn trong hàng đợi thành một lệnh /tp tương đối
function enqueueMove(d, game) {
  const last = queue.items.at(-1);
  if (last?.move && last.game === game) {
    last.move = last.move.map((v, i) => v + d[i]);
    last.text = tpText(last.move);
    return toast(`Gộp: ${last.text}`);
  }
  enqueue(tpText(d), game);
  const it = queue.items.at(-1); if (it && it.text === tpText(d)) it.move = d;
}
const tpText = m => '/tp ' + m.map(v => '~' + (v || '')).join(' ');
function pump() {
  if (queue.timer || !queue.items.length) return;
  const wait = Math.max(0, queue.last + SEND_GAP - Date.now(), queue.pauseUntil - Date.now());
  queue.timer = setTimeout(() => {
    queue.timer = null;
    if (!socket?.connected) { toast('Socket chưa kết nối, thử lại sau 3s'); queue.last = Date.now() - SEND_GAP + 3000; return pump(); }
    const it = queue.items.shift();
    socket.emit('cmdReq', { input: it.text, id_player: String(it.ch.player.data.uid), id_server: it.ch.server.id, session: state.user.sessionKey, language: state.user.locale || 'en' });
    queue.last = Date.now();
    addLog({ t: it.text, me: true, sub: `${GAMES[it.game].short} · ${it.ch.player.data.nickname}` });
    pump();
  }, wait);
}
function addLog(m) {
  m.ts = Date.now(); state.log.push(m); state.log = state.log.slice(-200); save(LS.log, state.log);
  const box = $('sheetBody').querySelector('#logBox');
  if (box && !$('sheet').hidden) { box.insertAdjacentHTML('beforeend', logHtml(m)); box.lastElementChild.scrollIntoView({ block: 'nearest' }); }
  else if (!m.me) { state.unread++; $('logBadge').textContent = state.unread; $('logBadge').hidden = false; toast('🤖 ' + m.t, 3500); }
}
const suggest = t => [...new Set([...String(t).matchAll(/\buse\s+(\/[a-z][\w-]*(?:\s+[a-z][\w-]*)?)/gi)].map(m => m[1]))];
const logHtml = m => `<div class="msg ${m.me ? 'me' : ''} ${m.cls || ''}"><time>${new Date(m.ts).toLocaleTimeString('vi-VN')}</time>${m.sub ? `<span class="dim">${esc(m.sub)}</span>\n` : ''}${esc(m.t)}${
  m.me ? '' : suggest(m.t).map(c => `<div style="margin-top:6px"><button class="sm" data-quick="${esc(c)}">Gửi ${esc(c)}</button></div>`).join('')}</div>`;
$('btnLog').onclick = () => {
  state.unread = 0; $('logBadge').hidden = true;
  const body = openSheet(`<h3>Yuuki Bot</h3><div class="log" id="logBox">${state.log.map(logHtml).join('') || '<div class="dim">Chưa có lệnh nào.</div>'}</div>
    <div class="row" style="margin-top:10px"><input id="logIn" placeholder="Gõ lệnh…" autocapitalize="off" spellcheck="false" style="flex:1" enterkeyhint="send"><button id="logSend">Gửi</button></div>
    <div class="row" style="margin-top:6px"><button class="ghost sm" id="logClear">Xoá lịch sử</button><span class="dim">Gửi tới nhân vật ${GAMES[state.game].short} đang chọn</span></div>`);
  const lb = body.querySelector('#logBox'); lb.lastElementChild?.scrollIntoView({ block: 'nearest' });
  const send = () => { enqueue(body.querySelector('#logIn').value, state.game); body.querySelector('#logIn').value = ''; };
  body.querySelector('#logSend').onclick = send;
  body.querySelector('#logIn').onkeydown = e => { if (e.key === 'Enter') send(); };
  body.querySelector('#logClear').onclick = () => { state.log = []; save(LS.log, []); lb.innerHTML = ''; };
};

// ============ khởi động ============
(function boot() {
  const h = (location.hash.match(/[#&]k=(.*)$/) || [])[1];
  if (h) {
    history.replaceState(null, '', location.href.split('#')[0]);
    try { const o = parseKey(h); if (o) { state.user = o; save(LS.user, o); setTimeout(() => toast('Đã nhận session từ bookmarklet'), 300); } }
    catch (e) { toast('Session lỗi: ' + e.message, 4000); }
  }
  // chuyển dữ liệu từ trang test cũ
  const old = load('yhp_char', null);
  if (old && !Object.keys(state.chars).length && old.server?.type_game) { state.chars[old.server.type_game] = old; save(LS.chars, state.chars); }
  if (MINI) { document.body.classList.add('mini'); state.game = 1; state.cat = 'fly'; }
  else if (new URLSearchParams(location.search).get('cat') === 'fly') { state.game = 1; state.cat = 'fly'; }
  renderGames(); refresh();
  if (state.user) { connectSocket(); loadAccounts().then(() => { if (h) openAccount(); }); }
})();
