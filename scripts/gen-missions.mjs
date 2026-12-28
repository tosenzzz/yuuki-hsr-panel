// Sinh missions.js: nhiệm vụ chính (mainID) của Star Rail có tên, VI + EN, xếp theo chương cho popup lệnh /mission.
// Nguồn: Dimbreath/turnbasedgamedata (MainMission + MissionChapterConfig + TextMap). Chạy lại khi game cập nhật:
//   node scripts/gen-missions.mjs
import { writeFileSync } from 'node:fs';
const BASE = 'https://gitlab.com/Dimbreath/turnbasedgamedata/-/raw/main';
// Hash vượt 2^53 → đọc thành chuỗi trước khi JSON.parse, không thì lệch khoá TextMap
const get = p => fetch(`${BASE}/${p}`).then(r => { if (!r.ok) throw new Error(`${p}: HTTP ${r.status}`); return r.text(); })
  .then(t => JSON.parse(t.replace(/"Hash":\s*(-?\d+)/g, '"Hash":"$1"')));
const [mm, chs, vi, en] = await Promise.all([get('ExcelOutput/MainMission.json'), get('ExcelOutput/MissionChapterConfig.json'),
  get('TextMap/TextMapVI.json'), get('TextMap/TextMapEN.json')]);
const clean = s => (s || '').replace(/<[^>]+>/g, '').replace(/\{[^}]*\}/g, '').trim();
const T = (map, x) => clean(map[x?.Hash]);
const TYPES = ['Main', 'Companion', 'Gap', 'Branch', 'Daily'];

// tab: 0 Cốt truyện, 1 Ngoại truyện (chương thường ưu tiên ≥10000), 2 Sự kiện
const chapters = chs.filter(c => T(vi, c.ChapterName) || T(en, c.ChapterName))
  .map(c => ({ id: c.ID, tab: c.ChapterType === 'Activity' ? 2 : c.ChapterDisplayPriority >= 10000 ? 1 : 0, prio: c.ChapterDisplayPriority,
    row: [c.ID, c.ChapterType === 'Activity' ? 2 : c.ChapterDisplayPriority >= 10000 ? 1 : 0, T(vi, c.StageName), T(en, c.StageName), T(vi, c.ChapterName), T(en, c.ChapterName)] }))
  .sort((a, b) => a.tab - b.tab || a.prio - b.prio);
const chOrder = new Map(chapters.map((c, i) => [c.id, i]));
const missions = mm.filter(m => !m.IsInRaid && m.Name && TYPES.includes(m.Type))
  .map(m => ({ m, vi: T(vi, m.Name), en: T(en, m.Name), ch: chOrder.has(m.ChapterID) ? m.ChapterID : 0 }))
  .filter(x => x.vi || x.en)
  .sort((a, b) => (chOrder.get(a.ch) ?? 1e9) - (chOrder.get(b.ch) ?? 1e9) || TYPES.indexOf(a.m.Type) * !a.ch - TYPES.indexOf(b.m.Type) * !b.ch
    || (a.m.DisplayPriority ?? a.m.MainMissionID) - (b.m.DisplayPriority ?? b.m.MainMissionID) || a.m.MainMissionID - b.m.MainMissionID)
  .map(x => [x.m.MainMissionID, x.ch, TYPES.indexOf(x.m.Type), x.vi, x.en]);
const used = new Set(missions.map(m => m[1]));
writeFileSync(new URL('../missions.js', import.meta.url),
  `// Sinh bởi scripts/gen-missions.mjs\n` +
  `// CHAPTERS: [chapterID, tab, khu vực VI, khu vực EN, tên chương VI, tên chương EN] (đã xếp theo thứ tự game)\n` +
  `// MISSIONS: [mainID, chapterID (0 = không thuộc chương), loại (MISSION_TYPES), tên VI, tên EN] (đã xếp)\n` +
  `export const MISSION_TABS = ${JSON.stringify(['Cốt truyện', 'Ngoại truyện', 'Sự kiện', 'Khác'])};\n` +
  `export const MISSION_TYPES = ${JSON.stringify(['Cốt truyện', 'Đồng hành', 'Gián đoạn', 'Nhánh', 'Hằng ngày'])};\n` +
  `export const CHAPTERS = [\n${chapters.filter(c => used.has(c.id)).map(c => JSON.stringify(c.row)).join(',\n')}\n];\n` +
  `export const MISSIONS = [\n${missions.map(r => JSON.stringify(r)).join(',\n')}\n];\n`);
console.log(chapters.filter(c => used.has(c.id)).length, 'chapters,', missions.length, 'missions');
