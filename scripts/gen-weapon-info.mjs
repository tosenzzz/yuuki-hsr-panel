// Sinh weapon_info.js: hiệu ứng vũ khí (Genshin R1–R5) / Nón Ánh Sáng (Star Rail S1–S5) + chỉ số cấp tối đa, VI + EN.
// Nguồn gi.yatta.moe, sr.yatta.moe. Chạy lại khi game ra vũ khí mới: node scripts/gen-weapon-info.mjs
import { writeFileSync } from 'node:fs';
const H = { headers: { 'User-Agent': 'Mozilla/5.0' } };
const get = async url => { for (let t = 0; t < 4; t++) { try { const j = await fetch(url, H).then(r => r.json()); if (j.data) return j.data; } catch {} await new Promise(r => setTimeout(r, 800)); } return null; };
const pool = async (items, n, fn) => { const out = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; out[k] = await fn(items[k]); } })); return out; };
const clean = s => s.replace(/<[^>]+>/g, '').replace(/\\n/g, '\n').trim();
const fmtNum = v => (+v).toFixed(1);
// gộp các mức: "20/25/30/35/40%" (giống nhau thì chỉ 1 số)
const join = arr => { const u = [...new Set(arr)]; return u.length === 1 ? u[0] : arr.join('/'); };

// ---------- Genshin ----------
const PCT = p => !/ELEMENT_MASTERY|BASE_ATTACK|_HP$|_ATTACK$|_DEFENSE$/.test(p);
function giPassive(upgrade) {
  const lv = Object.keys(upgrade).sort((a, b) => a - b).map(k => upgrade[k]);
  const re = /<color=[^>]*>(.*?)<\/color>/g;
  const vals = lv.map(t => [...t.matchAll(re)].map(m => m[1]));
  if (vals.some(v => v.length !== vals[0].length)) return clean(lv[0]);
  let i = 0;
  return clean(lv[0].replace(re, () => { const k = i++; return join(vals.map(v => v[k])); }));
}
async function genshin() {
  const [listEn, listVi, curve] = await Promise.all([get('https://gi.yatta.moe/api/v2/en/weapon'), get('https://gi.yatta.moe/api/v2/vi/weapon'), get('https://gi.yatta.moe/api/v2/static/weaponCurve')]);
  const ids = Object.keys(listEn.items);
  const out = {};
  await pool(ids, 8, async id => {
    const [e, v] = await Promise.all([get(`https://gi.yatta.moe/api/v2/en/weapon/${id}`), get(`https://gi.yatta.moe/api/v2/vi/weapon/${id}`)]);
    if (!e) return;
    const pr = e.upgrade?.promote || [], maxLv = pr.at(-1)?.unlockMaxLevel || 90;
    const stats = (e.upgrade?.prop || []).filter(p => p.propType && p.propType !== 'NONE').map(p => {
      let val = p.initValue * (curve[maxLv]?.curveInfos?.[p.type] ?? 1) + (pr.at(-1)?.addProps?.[p.propType] ?? 0);
      const pct = PCT(p.propType);
      return { p: p.propType, v: pct ? `${fmtNum(val * 100)}%` : String(Math.round(val)) };
    });
    const name = (list, p) => p === 'FIGHT_PROP_BASE_ATTACK' ? null : list.props[p];
    const pass = (d, i) => { const a = Object.values(d?.affix || {})[0]; return a ? { name: a.name, text: giPassive(a.upgrade) } : null; };
    out[id] = {
      lv: maxLv,
      stats: stats.map(s => ({ en: s.p === 'FIGHT_PROP_BASE_ATTACK' ? 'Base ATK' : name(listEn, s.p), vi: s.p === 'FIGHT_PROP_BASE_ATTACK' ? 'Tấn công cơ bản' : name(listVi, s.p) || name(listEn, s.p), v: s.v })),
      en: pass(e), vi: pass(v) || pass(e),
    };
  });
  return out;
}

// ---------- Star Rail ----------
const fillAll = (s, params) => s.replace(/#(\d+)\[(i|f(\d))\](%?)/g, (m, n, t, d, pct) => {
  const arr = params?.[n]; if (!arr) return m;
  return join(arr.map(v => { if (pct) v *= 100; return t === 'i' ? String(Math.round(v)) : String(+v.toFixed(+d)); })) + pct;
});
async function starRail() {
  const ids = Object.keys((await get('https://sr.yatta.moe/api/v2/en/equipment')).items);
  const out = {};
  await pool(ids, 8, async id => {
    const [e, v] = await Promise.all([get(`https://sr.yatta.moe/api/v2/en/equipment/${id}`), get(`https://sr.yatta.moe/api/v2/vi/equipment/${id}`)]);
    if (!e) return;
    const u = e.upgrade?.at(-1), L = u?.maxLevel || 80;
    const st = u ? [['HP', 'HP', 'hP'], ['ATK', 'Tấn Công', 'attack'], ['DEF', 'Phòng Ngự', 'defence']]
      .map(([en, vi, k]) => ({ en, vi, v: String(Math.floor(u.skillBase[`${k}Base`] + u.skillAdd[`${k}Add`] * (L - 1))) })) : [];
    const pass = d => d?.skill ? { name: d.skill.name, text: clean(fillAll(d.skill.description, e.skill.params)) } : null;
    out[id] = { lv: L, stats: st, en: pass(e), vi: pass(v) || pass(e) };
  });
  return out;
}

const all = { 1: await genshin(), 2: await starRail() };
writeFileSync(new URL('../weapon_info.js', import.meta.url),
  `// Sinh bởi scripts/gen-weapon-info.mjs (nguồn gi.yatta.moe, sr.yatta.moe). WEAPON_INFO[game][weaponId]\nexport const WEAPON_INFO = ${JSON.stringify(all)};\n`);
console.log(Object.keys(all[1]).length, 'Genshin weapons,', Object.keys(all[2]).length, 'Light Cones');
