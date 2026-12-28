// Sinh missions.js: nhiệm vụ chính (mainID) của Star Rail có tên, VI + EN, cho ô chọn của lệnh /mission.
// Nguồn: Dimbreath/turnbasedgamedata (MainMission + TextMap). Chạy lại khi game cập nhật: node scripts/gen-missions.mjs
import { writeFileSync } from 'node:fs';
const BASE = 'https://gitlab.com/Dimbreath/turnbasedgamedata/-/raw/main';
// Hash vượt 2^53 → đọc thành chuỗi trước khi JSON.parse, không thì lệch khoá TextMap
const get = p => fetch(`${BASE}/${p}`).then(r => { if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.text(); })
  .then(t => JSON.parse(t.replace(/"Hash":\s*(-?\d+)/g, '"Hash":"$1"')));
const [mm, vi, en] = await Promise.all([get('ExcelOutput/MainMission.json'), get('TextMap/TextMapVI.json'), get('TextMap/TextMapEN.json')]);
const clean = s => (s || '').replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, '').trim();
const ORDER = ['Main', 'Companion', 'Gap', 'Branch', 'Daily'];
const out = mm
  .filter(m => !m.IsInRaid && m.Name)
  .map(m => { const h = String(m.Name.Hash); return [m.MainMissionID, ORDER.indexOf(m.Type), clean(vi[h]), clean(en[h])]; })
  .filter(([, t, v, e]) => t >= 0 && (v || e))
  .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
writeFileSync(new URL('../missions.js', import.meta.url),
  `// Sinh bởi scripts/gen-missions.mjs — [mainID, nhóm, tên VI, tên EN]; nhóm theo MISSION_GROUPS\n` +
  `export const MISSION_GROUPS = ${JSON.stringify(['Cốt truyện', 'Đồng hành', 'Gián đoạn', 'Nhánh', 'Hằng ngày'])};\n` +
  `export const MISSIONS = [\n${out.map(r => JSON.stringify(r)).join(',\n')}\n];\n`);
console.log(out.length, 'missions');
