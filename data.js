// Bảng tra cứu & phân loại dữ liệu Handbook (api.yuuki.me/book)
// game: 1 = Genshin Impact, 2 = Honkai: Star Rail

export const GAMES = {
  1: { key: 'gi', name: 'Genshin Impact', short: 'Genshin', slug: 'genshin-impact' },
  2: { key: 'sr', name: 'Honkai: Star Rail', short: 'Star Rail', slug: 'star-rail' },
};

// type của Handbook
export const T = { AVATAR: 1, ITEM: 2, MONSTER: 3, WEAPON: 4, RELIC_MAIN: 7, RELIC_SUB: 8, RELIC: 9 };

export const ELEMENT = {
  1: { 0: 'Không', 1: 'Hỏa', 2: 'Thủy', 3: 'Thảo', 4: 'Lôi', 5: 'Băng', 7: 'Phong', 8: 'Nham' },
  2: { 1000111: 'Vật Lý', 1000112: 'Hỏa', 1000113: 'Băng', 1000114: 'Lôi', 1000115: 'Phong', 1000116: 'Lượng Tử', 1000117: 'Số Ảo' },
};
export const ELEMENT_COLOR = {
  'Hỏa': '#ff7a45', 'Thủy': '#3ea6ff', 'Thảo': '#7bc84a', 'Lôi': '#b57bff', 'Băng': '#8fe3ff', 'Phong': '#5fe0c0',
  'Nham': '#f2c14e', 'Vật Lý': '#c9c9c9', 'Lượng Tử': '#7c6cff', 'Số Ảo': '#f3d35b', 'Không': '#888',
};

// Genshin: loại vũ khí. Star Rail: Vận Mệnh (Path) – dùng chung trường weaponType
export const WEAPON_TYPE = {
  1: { 1: 'Kiếm Đơn', 10: 'Pháp Khí', 11: 'Trọng Kiếm', 12: 'Cung', 13: 'Vũ Khí Cán Dài' },
  2: { 1: 'Hủy Diệt', 2: 'Săn Bắn', 3: 'Tri Thức', 4: 'Hòa Hợp', 5: 'Hư Vô', 6: 'Bảo Hộ', 7: 'Trù Phú', 8: 'Ký Ức', 9: 'Hoan Lạc' },
};

export const RELIC_SLOT = {
  1: { 1: 'Hoa', 2: 'Lông', 3: 'Đồng Hồ', 4: 'Ly', 5: 'Nón' },
  2: { 0: 'Đầu', 1: 'Tay', 2: 'Thân', 3: 'Giày', 4: 'Cầu Không Gian', 5: 'Dây Liên Kết' },
};

export const MONSTER_TYPE = { 1: 'Thường', 2: 'Boss', 3: 'Động vật', 4: 'Quái nhỏ', 5: 'Cá', 6: 'Đồng hành' };

// Tên category theo game
export const CATS = {
  1: [
    { id: 'team', label: 'Đội hình' },
    { id: 'item', label: 'Vật phẩm', type: T.ITEM },
    { id: 'avatar', label: 'Nhân vật', type: T.AVATAR },
    { id: 'weapon', label: 'Vũ khí', type: T.WEAPON },
    { id: 'relic', label: 'Thánh di vật', type: T.RELIC },
    { id: 'monster', label: 'Quái vật', type: T.MONSTER },
    { id: 'fly', label: 'Bay & Prop' },
    { id: 'cmd', label: 'Lệnh khác' },
  ],
  2: [
    { id: 'team', label: 'Đội hình' },
    { id: 'item', label: 'Vật phẩm', type: T.ITEM },
    { id: 'avatar', label: 'Nhân vật', type: T.AVATAR },
    { id: 'weapon', label: 'Light Cone', type: T.WEAPON },
    { id: 'relic', label: 'Di vật', type: T.RELIC },
    { id: 'monster', label: 'Quái vật', type: T.MONSTER },
    { id: 'cmd', label: 'Lệnh khác' },
  ],
};

const r = (id, a, b) => id >= a && id <= b;

// Nhóm vật phẩm: hàm match chạy theo thứ tự, nhóm đầu tiên khớp thắng.
// hide = không hiện (trùng với tab Nhân vật).
const K = id => Math.floor(id / 1000);
// Stella Fortuna (Chòm Sao) nhận theo icon: tên đổi theo ngôn ngữ, ID thì rải 1100+/5100+/6000+
export const isStella = x => /UI_ItemIcon_110[23]\.png$/.test(x.icon || '');
const has = (...ids) => { const set = new Set(ids); return x => set.has(x.id); };
// thịt, cá, tôm, cua, sữa, lúa, rau củ, gia vị… (không dùng đột phá)
// + đồ chế biến 110xxx (xúc xích, phô mai, bơ, mứt, mật ong…) → vào nhóm Món ăn
const INGR_IDS = has(100061, 100064, 100086, 100087, 100094, 100095, 100097, 100084, 100093, 100073, 100078, 100062, 100017, 100092, 100100,
  100079, 100080, 100076, 100018, 100013, 100014, 100075, 100077, 100089, 100088, 100091, 100098, 100099, 100096, 101211, 101243, 101278);
const INGR = x => r(x.id, 110000, 110999) || INGR_IDS(x);
export const ITEM_GROUPS = {
  1: [
    { id: 'hide', test: x => (r(x.id, 1000, 4999) && !isStella(x)) || (r(x.id, 6000, 6999) && isStella(x)) },  // 6xxx = Chòm sao trùng
    // Primogem, Mora, Genesis Crystal, Intertwined/Acquaint Fate, Masterless Starglitter/Stardust,
    // Original/Fragile/Transient Resin, Crown of Insight, Adventure/Companionship EXP
    { id: 'precious', label: 'Quý giá', test: has(201, 202, 203, 223, 224, 221, 222, 106, 107009, 107012, 104319, 104300, 102, 105) },
    // sách EXP, đá đột phá, sách thiên phú, nguyên liệu boss thế giới/boss tuần
    { id: 'char', label: 'Nâng cấp nhân vật', test: x => r(x.id, 104001, 104009) || [1041, 1042, 1043].includes(Math.floor(x.id / 100)) || K(x.id) === 113 },
    // quặng tinh luyện + nguyên liệu bí cảnh vũ khí
    // + phôi rèn Bắc Lục / Trung Địa / Biên Giới 101101-101120 + quặng rèn 101001-101010
    { id: 'weapon', label: 'Nâng cấp vũ khí', test: x => r(x.id, 104010, 104019) || K(x.id) === 114 || r(x.id, 101101, 101199) || r(x.id, 101001, 101010) },
    { id: 'relicup', label: 'Nâng cấp thánh di vật', test: x => K(x.id) === 105 },
    { id: 'drop', label: 'Rơi từ quái (dùng chung)', test: x => K(x.id) === 112 },
    { id: 'cons', label: 'Chòm sao (cung mệnh)', test: isStella },
    { id: 'wood', label: 'Gỗ', test: x => r(x.id, 101300, 101399) },
    { id: 'fish', label: 'Cá', test: x => r(x.id, 131000, 131999) },
    { id: 'local', label: 'Đặc sản (đột phá nhân vật)', test: x => x.materialType === 2 && !INGR(x) },
    { id: 'explore', label: 'Thần đồng & chìa khoá', test: has(107001, 107003, 107006, 107007, 107008, 107010, 107011, 107014, 107016, 107017, 107018, 107023, 107025, 107026, 107027, 107028, 107029, 107030, 107031, 107032, 107035, 107036, 107037) },
    { id: 'currency', label: 'Tiền sự kiện & điểm', test: x => x.id < 1000 || r(x.id, 107000, 107999) },
    { id: 'furniture', label: 'Nội thất Ấm Trần Ca', test: x => x.itemType === 4 || r(x.id, 350000, 399999) },
    { id: 'quest', label: 'Nhiệm vụ', test: x => x.materialType === 3 },
    { id: 'food', label: 'Món ăn, nguyên liệu & thuốc', test: x => x.materialType === 1 || INGR(x) || [108, 111, 132].includes(K(x.id)) || r(x.id, 101700, 101799) || has(100001, 100002, 101230, 120403, 121374, 121744)(x) },
    { id: 'recipe', label: 'Công thức & bản vẽ', test: x => [109, 221, 222].includes(K(x.id)) },
    { id: 'gift', label: 'Gói quà & rương', test: x => r(x.id, 115000, 118999) },
    { id: 'gadget', label: 'Tiện ích', test: x => r(x.id, 220000, 220999) },
    { id: 'seed', label: 'Hạt giống', test: x => r(x.id, 130000, 130999) },
    { id: 'tcg', label: 'Thẻ bài TCG', test: x => r(x.id, 330000, 333999) },
    { id: 'cosmetic', label: 'Trang trí & sưu tầm', test: x => r(x.id, 140000, 141999) || r(x.id, 200000, 229999) || r(x.id, 318000, 349999) },
    { id: 'other', label: 'Khác', test: () => true },
  ],
  2: [
    { id: 'hide', test: x => r(x.id, 1000, 9999) },
    // Stellar Jade, Credit, Oneiric Shard, Trailblaze Power/EXP, Immersifier, Star Rail Pass,
    // Tracks of Destiny, Undying Embers/Starlight
    { id: 'precious', label: 'Quý giá', test: has(1, 2, 3, 11, 12, 22, 33, 34, 101, 102, 241, 251, 252) },
    // sách EXP, nguyên liệu Stagnant Shadow (đột phá), boss tuần (vết tích)
    { id: 'char', label: 'Nâng cấp nhân vật', test: x => r(x.id, 211, 213) || r(x.id, 110400, 110699) },
    // Aether (EXP nón), Superimposer
    { id: 'weapon', label: 'Nâng cấp nón ánh sáng', test: x => r(x.id, 221, 229) || x.id === 271 || x.id === 283 },
    // nguyên liệu Crimson Calyx theo Vận Mệnh: dùng cho cả vết tích lẫn nón
    { id: 'path', label: 'Nguyên liệu Vận Mệnh (dùng chung)', test: x => r(x.id, 110100, 110399) },
    { id: 'drop', label: 'Rơi từ quái (dùng chung)', test: x => r(x.id, 111000, 116999) },
    { id: 'relicup', label: 'Nâng cấp di vật', test: x => r(x.id, 231, 239) },
    { id: 'eidolon', label: 'Eidolon', test: x => r(x.id, 10000, 19999) },
    { id: 'currency', label: 'Tiền sự kiện & điểm', test: x => x.id < 1000 || r(x.id, 100000, 100999) },
    { id: 'synth', label: 'Nguyên liệu chế tạo', test: x => r(x.id, 180000, 183999) },
    { id: 'relicitem', label: 'Rương di vật', test: x => r(x.id, 70000, 89999) },
    { id: 'consumable', label: 'Tiêu hao & công thức', test: x => r(x.id, 400000, 408999) || r(x.id, 150000, 150999) },
    { id: 'quest', label: 'Nhiệm vụ & sự kiện', test: x => r(x.id, 120000, 149999) },
    { id: 'book', label: 'Sách & tài liệu', test: x => r(x.id, 190000, 192999) },
    { id: 'icon', label: 'Ảnh đại diện', test: x => r(x.id, 200000, 209999) },
    { id: 'cosmetic', label: 'Trang trí & sưu tầm', test: x => r(x.id, 210000, 299999) },
    { id: 'gift', label: 'Gói quà', test: x => r(x.id, 300000, 312999) },
    { id: 'other', label: 'Khác', test: () => true },
  ],
};

// Dữ liệu test / rác của game
export const isJunk = x => !x.name || /\(test\)|（test）|^test|测试/i.test(x.name) || /[\u4e00-\u9fff]/.test(x.name);

// Loại param "danh sách" trong file lệnh → category tương ứng
export const LIST_PARAM = { avatar: 'avatarList', weapon: 'weaponList', item: 'itemList', relic: 'artifactList', monster: 'monsterList' };

// Luật thánh di vật Genshin như game gốc. Món tạo sai luật (chỉ số chính không hợp vị trí,
// cấp vượt mức theo sao, dòng phụ lạ) làm UI client lỗi: bấm vào rồi nút Đóng của Túi bị kẹt.
const statKey = name => { const s = name.split(' (')[0]; return /\(\+/.test(name) ? `${s}+` : `${s}%`; };
const GI_MAIN_OK = {
  1: k => k === 'HP+',
  2: k => k === 'ATK+',
  3: k => ['HP%', 'ATK%', 'DEF%', 'Energy Recharge%', 'Elemental Mastery+'].includes(k),
  4: k => ['HP%', 'ATK%', 'DEF%', 'Elemental Mastery+'].includes(k) || / DMG Bonus%$/.test(k),
  5: k => ['HP%', 'ATK%', 'DEF%', 'CRIT Rate%', 'CRIT DMG%', 'Healing Bonus%', 'Elemental Mastery+'].includes(k),
};
const GI_SUB_OK = ['HP+', 'HP%', 'ATK+', 'ATK%', 'DEF+', 'DEF%', 'Energy Recharge%', 'Elemental Mastery+', 'CRIT Rate%', 'CRIT DMG%'];
const GI_MAX_LV = { 1: 4, 2: 4, 3: 12, 4: 16, 5: 20 };
const GI_MAX_INIT = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 4 };
export const GI_RELIC = {
  statKey,
  mainOk: (slot, m) => (GI_MAIN_OK[slot] || (() => true))(statKey(m.name)),
  subOk: s => GI_SUB_OK.includes(statKey(s.name)),
  subGroup: star => (star || 5) * 100 + 1,   // bảng dòng phụ chuẩn theo sao (101…501)
  maxLv: star => GI_MAX_LV[star] ?? 20,
  // tổng lượt dòng phụ = số dòng ban đầu tối đa + số lần nâng (mỗi 4 cấp)
  maxRolls: star => (GI_MAX_INIT[star] ?? 4) + Math.floor((GI_MAX_LV[star] ?? 20) / 4),
  maxLines: star => Math.min(4, (GI_MAX_INIT[star] ?? 4) + Math.floor((GI_MAX_LV[star] ?? 20) / 4)),
};
