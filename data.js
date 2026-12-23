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
    { id: 'avatar', label: 'Nhân vật', type: T.AVATAR },
    { id: 'weapon', label: 'Vũ khí', type: T.WEAPON },
    { id: 'relic', label: 'Thánh di vật', type: T.RELIC },
    { id: 'item', label: 'Vật phẩm', type: T.ITEM },
    { id: 'monster', label: 'Quái vật', type: T.MONSTER },
    { id: 'cmd', label: 'Lệnh khác' },
  ],
  2: [
    { id: 'avatar', label: 'Nhân vật', type: T.AVATAR },
    { id: 'weapon', label: 'Light Cone', type: T.WEAPON },
    { id: 'relic', label: 'Di vật', type: T.RELIC },
    { id: 'item', label: 'Vật phẩm', type: T.ITEM },
    { id: 'monster', label: 'Quái vật', type: T.MONSTER },
    { id: 'cmd', label: 'Lệnh khác' },
  ],
};

const r = (id, a, b) => id >= a && id <= b;

// Nhóm vật phẩm: hàm match chạy theo thứ tự, nhóm đầu tiên khớp thắng.
// hide = không hiện (trùng với tab Nhân vật).
export const ITEM_GROUPS = {
  1: [
    { id: 'hide', test: x => r(x.id, 1000, 4999) && !/Stella Fortuna/i.test(x.name) },
    { id: 'cons', label: 'Cung mệnh', test: x => /Stella Fortuna/i.test(x.name) },
    { id: 'currency', label: 'Tiền tệ & chung', test: x => x.id < 1000 || r(x.id, 107000, 107999) },
    { id: 'upgrade', label: 'Nguyên liệu nâng cấp', test: x => [104, 105, 112, 113, 114].includes(Math.floor(x.id / 1000)) },
    { id: 'furniture', label: 'Nội thất Ấm Trần Ca', test: x => x.itemType === 4 || r(x.id, 350000, 399999) },
    { id: 'quest', label: 'Nhiệm vụ', test: x => x.materialType === 3 },
    { id: 'local', label: 'Đặc sản & nguyên liệu', test: x => x.materialType === 2 },
    { id: 'food', label: 'Món ăn & thuốc', test: x => x.materialType === 1 || [108, 111, 132].includes(Math.floor(x.id / 1000)) },
    { id: 'recipe', label: 'Công thức & bản vẽ', test: x => [109, 221, 222].includes(Math.floor(x.id / 1000)) },
    { id: 'gift', label: 'Gói quà & rương', test: x => r(x.id, 115000, 118999) },
    { id: 'gadget', label: 'Tiện ích', test: x => r(x.id, 220000, 220999) },
    { id: 'seed', label: 'Hạt giống', test: x => r(x.id, 130000, 130999) },
    { id: 'tcg', label: 'Thẻ bài TCG', test: x => r(x.id, 330000, 333999) },
    { id: 'cosmetic', label: 'Trang trí & sưu tầm', test: x => r(x.id, 140000, 141999) || r(x.id, 200000, 229999) || r(x.id, 318000, 349999) },
    { id: 'other', label: 'Khác', test: () => true },
  ],
  2: [
    { id: 'hide', test: x => r(x.id, 1000, 9999) },
    { id: 'currency', label: 'Tiền tệ & chung', test: x => x.id < 1000 || r(x.id, 100000, 100999) },
    { id: 'eidolon', label: 'Eidolon', test: x => r(x.id, 10000, 19999) },
    { id: 'upgrade', label: 'Nguyên liệu nâng cấp', test: x => r(x.id, 110000, 119999) || r(x.id, 180000, 183999) },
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
