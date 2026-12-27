// Kỹ năng / cung mệnh / tinh hồn nhân vật, lấy từ Project Amber (Yatta): CORS *, có tiếng Việt.
//   GI : https://gi.yatta.moe/api/v2/<lang>/avatar/<id>   (Traveler: <id>-<element>)
//   HSR: https://sr.yatta.moe/api/v2/<lang>/avatar/<id>
const SRC = {
  1: { api: 'https://gi.yatta.moe/api/v2', img: n => `https://gi.yatta.moe/assets/UI/${n}.png` },
  2: { api: 'https://sr.yatta.moe/api/v2', img: n => `https://sr.yatta.moe/hsr/assets/UI/skill/${n}.png` },
};
const TRAVELER_EL = [['anemo', 'Phong'], ['geo', 'Nham'], ['electro', 'Lôi'], ['dendro', 'Thảo'], ['hydro', 'Thủy'], ['pyro', 'Hỏa'], ['cryo', 'Băng']];
const cache = new Map();

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const escA = s => esc(s).replace(/'/g, '&#39;');

async function fetchAvatar(g, id, lang) {
  const key = `${g}:${id}:${lang}`;
  if (!cache.has(key)) cache.set(key, fetch(`${SRC[g].api}/${lang}/avatar/${id}`).then(r => r.ok ? r.json() : Promise.reject(new Error(`HTTP ${r.status}`)))
    .then(j => j.data).catch(e => { cache.delete(key); throw e; }));
  return cache.get(key);
}

// Rich text của game → HTML an toàn: giữ màu, gạch chân, xuống dòng; bỏ thẻ lạ.
function rich(s) {
  s = String(s ?? '').replace(/\\n/g, '\n')
    .replace(/\{LAYOUT_MOBILE#([^}]*)\}/g, '$1').replace(/\{LAYOUT_[A-Z]+#[^}]*\}/g, '')
    .replace(/\{M#([^}]*)\}\{F#[^}]*\}/g, '$1').replace(/\{F#[^}]*\}/g, '')
    .replace(/\{LINK#[^}]*\}|\{\/LINK\}|\{RUBY[^}]*\}/g, '').replace(/\{NICKNAME\}/g, 'Nhà Khai Phá');
  let out = '', open = 0;
  for (const part of s.split(/(<[^>]+>)/)) {
    const m = part.match(/^<(\/?)([a-z]+)(?:=(#?[0-9a-fA-F]{6,8}))?[^>]*>$/i);
    if (!m) { out += esc(part); continue; }
    const [, close, tag, col] = m;
    if (tag === 'color') { if (close) { if (open) { out += '</span>'; open--; } } else { out += `<span style="color:${col.slice(0, 7)}">`; open++; } }
    else if (tag === 'u' || tag === 'i' || tag === 'b') out += `<${close}${tag}>`;
  }
  return (out + '</span>'.repeat(open)).replace(/\n/g, '<br>');
}

// HSR: #1[i]% / #2[f1] → giá trị theo cấp
const srParams = (s, vals) => String(s ?? '').replace(/#(\d+)\[(i|f(\d))\](%?)/g, (_, n, f, d, pct) => {
  let v = vals?.[n - 1]; if (v == null) return '?';
  if (pct) v *= 100;
  return (f === 'i' ? Math.round(v) : +v.toFixed(+d)).toLocaleString('vi-VN') + pct;
});
// GI: {param1:F1P} / {param2:F1} / {param3:I} / {param4:P}
const giParams = (s, vals) => String(s).replace(/\{param(\d+):([^}]+)\}/g, (_, n, f) => {
  let v = vals?.[n - 1]; if (v == null) return '?';
  const pct = f.endsWith('P'), dec = +(f.match(/F(\d)/)?.[1] ?? 0);
  if (pct) v *= 100;
  return (f === 'I' ? Math.round(v) : +v.toFixed(dec)).toLocaleString('vi-VN') + (pct ? '%' : '');
});

const lvSelect = (max, def) => `<select class="lv">${Array.from({ length: max }, (_, i) => `<option value="${i + 1}"${i + 1 === def ? ' selected' : ''}>Lv${i + 1}</option>`).join('')}</select>`;
// tô màu loại kỹ năng: Chiến Kỹ / Tuyệt Kỹ / Thiên Phú (cả tên EN)
const SK_CLS = [[/^(chiến kỹ|skill)$/i, 'sk-e'], [/^(tuyệt kỹ|ultimate)$/i, 'sk-q'], [/^(thiên phú|talent)$/i, 'sk-t']];
const skTag = tag => String(tag).split(' · ').map(p => { const c = SK_CLS.find(([re]) => re.test(p.trim()))?.[1]; return c ? `<span class="${c}">${esc(p)}</span>` : esc(p); }).join(' · ');
const skillCard = (img, name, tag, body, lvHtml = '') => `<details class="skill"><summary>${img ? `<img src="${img}" loading="lazy" alt="">` : ''}<span><b>${esc(name)}</b>${tag ? `<span class="dim"> · ${skTag(tag)}</span>` : ''}</span>${lvHtml}</summary><div class="skbody">${body}</div></details>`;

// ---------- Genshin ----------
const GI_TYPE = { 0: 'Kỹ năng', 1: 'Kỹ năng Nộ', 2: 'Thiên phú' };
function giHtml(d) {
  const talents = Object.values(d.talent || {});
  const active = talents.filter(t => t.type !== 2), passive = talents.filter(t => t.type === 2);
  const skill = t => {
    const lv = Object.keys(t.promote || {}).length;
    const table = lvl => { const p = t.promote?.[lvl]; if (!p) return '';
      const rows = (p.description || []).filter(Boolean).map(l => { const [k, v] = l.split('|'); return `<tr><td>${esc(k)}</td><td>${esc(giParams(v ?? '', p.params))}</td></tr>`; });
      return rows.length ? `<table class="sktab">${rows.join('')}</table>` : ''; };
    const def = Math.min(10, lv);
    return skillCard(SRC[1].img(t.icon), t.name, GI_TYPE[t.type], `<div class="sktext">${rich(t.description)}</div><div class="sklv" data-k="gi">${table(def)}</div>`, lv > 1 ? lvSelect(lv, def) : '')
      .replace('<details', `<details data-tables='${escA(JSON.stringify(Object.fromEntries(Array.from({ length: lv }, (_, i) => [i + 1, table(i + 1)]))))}'`);
  };
  const cons = Object.values(d.constellation || {});
  return `${active.length ? `<h4>Kỹ năng</h4>${active.map(skill).join('')}` : ''}
    ${passive.length ? `<h4>Thiên phú bị động</h4>${passive.map(t => skillCard(SRC[1].img(t.icon), t.name, '', `<div class="sktext">${rich(t.description)}</div>`)).join('')}` : ''}
    ${cons.length ? `<h4>Cung mệnh${d.fetter?.constellation ? ` <span class="dim">· ${esc(d.fetter.constellation)}</span>` : ''}</h4>${cons.map((c, i) => skillCard(SRC[1].img(c.icon), `C${i + 1} · ${c.name}`, '', `<div class="sktext">${rich(c.description)}</div>`)).join('')}` : ''}`;
}

// ---------- Star Rail ----------
function srHtml(d) {
  const main = Object.values(d.traces?.mainSkills || {});
  const skill = pt => Object.values(pt.skillList || {}).map(s => {
    const vals = lvl => Object.keys(s.params || {}).sort((a, b) => a - b).map(k => s.params[k][lvl - 1] ?? s.params[k].at(-1));
    const max = s.maxLevel || 1, def = Math.min(pt.maxLevel || max, max);
    const texts = Object.fromEntries(Array.from({ length: max }, (_, i) => [i + 1, rich(srParams(s.description, vals(i + 1)))]));
    const extra = [s.skillPoints?.base ? `Năng lượng +${s.skillPoints.base}` : '', s.weaknessBreak?.one ? `Phá khiên ${s.weaknessBreak.one}` : ''].filter(Boolean).join(' · ');
    return skillCard(SRC[2].img(s.icon), s.name, [s.type, s.tag].filter(Boolean).join(' · '),
      `${s.descriptionSimple ? `<div class="dim">${rich(s.descriptionSimple)}</div>` : ''}<div class="sklv">${texts[def]}</div>${extra ? `<div class="dim">${esc(extra)}</div>` : ''}`,
      max > 1 ? lvSelect(max, def) : '').replace('<details', `<details data-tables='${escA(JSON.stringify(texts))}'`);
  }).join('');
  const sub = Object.values(d.traces?.subSkills || {});
  const special = sub.filter(s => s.pointType === 'Special');
  // vết tích chỉ số nhỏ: cộng dồn theo loại
  const sum = {};
  for (const s of sub) for (const st of s.statusList || []) { const k = st.name.replace(/<[^>]+>|#\d+\[[^\]]+\]%?/g, '').trim(); sum[k] ??= { v: 0, pct: /%/.test(st.name), icon: st.icon }; sum[k].v += st.value; }
  const sumHtml = Object.entries(sum).map(([k, o]) => `<span>${esc(k)} <b>+${o.pct ? +(o.v * 100).toFixed(1) + '%' : +o.v.toFixed(1)}</b></span>`).join('');
  const params = s => Object.keys(s.params || {}).sort((a, b) => a - b).map(k => [].concat(s.params[k]).at(-1));
  const eid = Object.values(d.eidolons || {}).sort((a, b) => a.rank - b.rank);
  return `${main.length ? `<h4>Kỹ năng</h4>${main.map(skill).join('')}` : ''}
    ${special.length ? `<h4>Vết tích</h4>${special.map(s => skillCard(SRC[2].img(s.icon), s.name, s.avatarPromotionLimit ? `Đột phá ${s.avatarPromotionLimit}` : '', `<div class="sktext">${rich(srParams(s.description, params(s)))}</div>`)).join('')}
      ${sumHtml ? `<div class="wstats"><span class="dim">Tổng chỉ số vết tích</span>${sumHtml}</div>` : ''}` : ''}
    ${eid.length ? `<h4>Tinh hồn (Eidolon)</h4>${eid.map(e => skillCard(SRC[2].img(e.icon), `E${e.rank} · ${e.name}`, '', `<div class="sktext">${rich(srParams(e.description, e.params))}</div>`)).join('')}` : ''}`;
}

function wire(el) {
  el.querySelectorAll('details[data-tables]').forEach(det => {
    const sel = det.querySelector('select.lv'); if (!sel) return;
    const tables = JSON.parse(det.dataset.tables);
    sel.onclick = e => e.stopPropagation();            // không đóng/mở details khi chọn cấp
    sel.onchange = () => { det.querySelector('.sklv').innerHTML = tables[sel.value] || ''; };
  });
}

export async function avatarInfo(el, g, id, lang) {
  const L = lang === 'VI' ? 'vi' : 'en';
  const render = async (aid, head = '') => {
    el.innerHTML = `${head}<div class="dim">Đang tải kỹ năng…</div>`;
    try {
      const d = await fetchAvatar(g, aid, L);
      const html = g === 1 ? giHtml(d) : srHtml(d);
      el.innerHTML = head + (html.trim() || '<div class="dim">Chưa có dữ liệu kỹ năng.</div>') + `<div class="dim src">Nguồn: Project Amber (yatta.moe)</div>`;
      wire(el); bindTraveler();
    } catch (e) { el.innerHTML = `${head}<div class="dim">Không tải được kỹ năng (${esc(e.message)}).</div>`; bindTraveler(); }
  };
  // Traveler GI: kỹ năng theo nguyên tố
  const traveler = g === 1 && (id === 10000005 || id === 10000007);
  let cur = 'anemo';
  const head = () => traveler ? `<div class="chips">${TRAVELER_EL.map(([k, n]) => `<button class="chip${k === cur ? ' on' : ''}" data-el="${k}">${n}</button>`).join('')}</div>` : '';
  function bindTraveler() { if (traveler) el.querySelectorAll('[data-el]').forEach(b => b.onclick = () => { cur = b.dataset.el; render(`${id}-${cur}`, head()); }); }
  await render(traveler ? `${id}-${cur}` : id, head());
}
