// Sinh relic_sets.js: tên bộ thánh di vật/di vật + hiệu ứng (VI + EN) từ gi.yatta.moe và sr.yatta.moe.
// Chạy lại khi game ra bộ mới: node scripts/gen-relic-sets.mjs
// Khoá = set id trong icon handbook: Genshin UI_RelicIcon_<id>_N, Star Rail IconRelic_<id>_N.
import { writeFileSync } from 'node:fs';
const H = { headers: { 'User-Agent': 'Mozilla/5.0' } };
const get = url => fetch(url, H).then(r => r.json()).then(j => j.data);
const clean = s => s.replace(/<[^>]+>/g, '').replace(/\\n/g, '\n').trim();

async function genshin() {
  const [vi, en] = await Promise.all(['vi', 'en'].map(l => get(`https://gi.yatta.moe/api/v2/${l}/reliquary`).then(d => d.items)));
  const out = {};
  for (const [id, e] of Object.entries(en)) {
    const v = vi[id] || {};
    const ek = Object.keys(e.affixList).sort(), vk = Object.keys(v.affixList || {}).sort();
    const pieces = ek.length === 1 ? [1] : [2, 4];
    out[id] = {
      vi: v.name || e.name, en: e.name, stars: e.levelList, sort: e.sortOrder,
      bonus: ek.map((k, i) => ({ n: pieces[i], en: clean(e.affixList[k]), vi: clean(v.affixList?.[vk[i]] ?? e.affixList[k]) })),
    };
  }
  return out;
}

// "#1[i]%" → params[1][0] (×100 nếu có %), [i] = số nguyên, [fN] = N chữ số thập phân
const fill = (s, params) => s.replace(/#(\d+)\[(i|f(\d))\](%?)/g, (_, n, t, d, pct) => {
  let v = params?.[n]?.[0]; if (v == null) return _;
  if (pct) v *= 100;
  return (t === 'i' ? String(Math.round(v)) : String(+v.toFixed(+d))) + pct;
});
async function starRail() {
  const ids = Object.keys((await get('https://sr.yatta.moe/api/v2/en/relic')).items);
  const out = {};
  for (const id of ids) {
    const [e, v] = await Promise.all(['en', 'vi'].map(l => get(`https://sr.yatta.moe/api/v2/${l}/relic/${id}`)));
    out[id] = {
      vi: v?.name || e.name, en: e.name, stars: e.levelList, sort: (e.isPlanarSuit ? 0 : 1000) + (+id % 100), planar: e.isPlanarSuit,
      bonus: Object.entries(e.skillList).map(([n, sk]) => ({
        n: +n, en: clean(fill(sk.description, sk.params)), vi: clean(fill(v?.skillList?.[n]?.description ?? sk.description, sk.params)),
      })),
    };
  }
  return out;
}

const all = { 1: await genshin(), 2: await starRail() };
writeFileSync(new URL('../relic_sets.js', import.meta.url),
  `// Sinh bởi scripts/gen-relic-sets.mjs (nguồn gi.yatta.moe, sr.yatta.moe). RELIC_SETS[game][setId]\nexport const RELIC_SETS = ${JSON.stringify(all, null, 1)};\n`);
console.log(Object.keys(all[1]).length, 'Genshin sets,', Object.keys(all[2]).length, 'Star Rail sets');
