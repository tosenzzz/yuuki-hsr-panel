// Tab "Bay & Prop" (Genshin): điều khiển bay bằng /tp tương đối + bảng player property (/setProp)
// Danh sách prop lấy từ `/setProp list` của server Genshin trên Yuuki (1/1/2027).

// [id, name, min, max, mặc định, nhóm, mô tả VI]
const I = 2147483647, N = -2147483648;
export const PROPS = [
  [10006, 'is_flyable', 0, 1, 0, 'move', 'Mở tàu lượn (1 = có)'],
  [10048, 'player_can_dive', 0, 1, 0, 'move', 'Lặn được (Fontaine)'],
  [10010, 'max_stamina', 0, 24000, 10000, 'move', 'Thể lực tối đa (0 = không tốn thể lực, 10000 = 100, tối đa 240)'],
  [10011, 'cur_persist_stamina', N, I, 10000, 'move', 'Thể lực hiện tại'],
  [10012, 'cur_temporary_stamina', N, I, 0, 'move', 'Thể lực tạm thời'],
  [10049, 'dive_max_stamina', 0, 24000, 12000, 'move', 'Thể lực lặn tối đa'],
  [10050, 'dive_cur_stamina', 0, I, 0, 'move', 'Thể lực lặn hiện tại'],
  [10009, 'is_transferable', 0, 1, 1, 'move', 'Cho phép dịch chuyển'],

  [10007, 'is_weather_locked', 0, 1, 1, 'world', 'Khoá thời tiết'],
  [10008, 'is_game_time_locked', 0, 1, 0, 'world', 'Khoá giờ trong game'],
  [10018, 'is_mp_mode_available', 0, 1, 0, 'world', 'Mở Co-op'],
  [10017, 'player_mp_setting_type', 0, 2, 2, 'world', 'Co-op: 0 cấm, 1 cần duyệt, 2 tự vào'],
  [10024, 'is_only_mp_with_ps_player', 0, 1, 0, 'world', 'Chỉ Co-op cùng nền tảng'],
  [10039, 'player_world_level_limit', 0, 9, 0, 'world', 'Giới hạn World Level'],
  [10040, 'player_world_level_adjust_cd', N, I, 0, 'world', 'CD chỉnh World Level'],
  [10035, 'cur_climate_meter', N, 10000, 0, 'world', 'Thanh khí hậu (Sumeru/Natlan…)'],
  [10036, 'cur_climate_type', N, I, 0, 'world', 'Loại khí hậu'],
  [10037, 'cur_climate_area_id', N, I, 0, 'world', 'Vùng khí hậu'],
  [10038, 'cur_climate_area_climate_type', N, I, 0, 'world', 'Khí hậu của vùng'],
  [10054, 'cur_phlogiston', N, I, 0, 'world', 'Phlogiston (Natlan)'],

  [10015, 'player_hcoin', N, I, 0, 'coin', 'Primogem'],
  [10016, 'player_scoin', 0, I, 0, 'coin', 'Mora'],
  [10025, 'player_mcoin', N, I, 0, 'coin', 'Genesis Crystal'],
  [10020, 'player_resin', 0, 2000, 200, 'coin', 'Nhựa (Resin)'],
  [10042, 'player_home_coin', 0, I, 0, 'coin', 'Realm Currency (ấm trà)'],
  [10029, 'player_forge_point', 0, 400000, 0, 'coin', 'Điểm rèn'],
  [10027, 'player_legendary_key', 0, I, 0, 'coin', 'Legendary Key'],
  [10045, 'player_gcg_coin', N, I, 0, 'coin', 'Xu Thất Thánh Triệu Hồi'],
  [10053, 'player_role_combat_coin', N, I, 0, 'coin', 'Xu Imaginarium Theater'],
  [10022, 'player_wait_sub_hcoin', N, I, 0, 'coin', 'Primogem chờ trừ'],
  [10023, 'player_wait_sub_scoin', N, I, 0, 'coin', 'Mora chờ trừ'],
  [10026, 'player_wait_sub_mcoin', N, I, 0, 'coin', 'Genesis chờ trừ'],
  [10043, 'player_wait_sub_home_coin', N, I, 0, 'coin', 'Realm Currency chờ trừ'],
  [10046, 'player_wait_sub_gcg_coin', N, I, 0, 'coin', 'Xu TCG chờ trừ'],

  [10002, 'max_spring_volume', 0, 8500000, 0, 'spring', 'Dung tích hồi máu Tượng Thần'],
  [10003, 'cur_spring_volume', N, I, 0, 'spring', 'Lượng hồi máu còn lại'],
  [10004, 'is_spring_auto_use', 0, 1, 1, 'spring', 'Tự hồi máu khi tới gần Tượng'],
  [10005, 'spring_auto_use_percent', 0, 100, 50, 'spring', 'Tự hồi khi HP dưới (%)'],

  [10051, 'is_can_put_five_star_reliquary', N, I, 0, 'other', 'Cho bỏ thánh di vật 5★ vào nâng cấp'],
  [10052, 'is_auto_lock_five_star_reliquary', 0, 1, 1, 'other', 'Tự khoá thánh di vật 5★'],
  [10044, 'is_auto_unlock_specific_equip', N, I, 0, 'other', 'Tự mở khoá trang bị'],
  [10055, 'reliquary_temporary_exp', 0, I, 0, 'other', 'EXP thánh di vật tạm'],
  [10001, 'last_change_avatar_time', 0, I, 0, 'other', 'Lần đổi nhân vật cuối'],
  [10028, 'is_has_first_share', N, I, 0, 'other', 'Đã chia sẻ lần đầu'],
  [10041, 'player_legendary_daily_task_num', N, I, 0, 'other', 'Số nhiệm vụ truyền thuyết/ngày'],
  [10047, 'player_online_time', N, I, 0, 'other', 'Thời gian online'],
  ...[10057, 10058, 10060, 10063, 10064, 10073, 10074, 10075, 10080, 10081, 10100].map(id =>
    [id, id === 10058 ? 'uk55_unk58' : `unknown_${id}`, N, I, { 10074: 1, 10080: 20000, 10081: 20000, 10100: 2 }[id] ?? 0, 'unk', 'Chưa rõ']),
];
const GROUPS = { move: 'Bay & di chuyển', world: 'Thế giới', coin: 'Tiền tệ', spring: 'Tượng Thần hồi máu', other: 'Khác', unk: 'Chưa rõ (cẩn thận)' };
// player_level / player_exp / player_world_level dùng lệnh riêng
const SPECIAL = [['Cấp Mạo Hiểm', '/level', 60], ['World Level', '/worldlevel', 9]];

const STEPS = [20, 50, 100, 300, 1000];
const LS_STEP = 'yhp_fly_step';

export function renderFly(grid, { esc, enqueue, enqueueMove, game, mini }) {
  let step = +localStorage.getItem(LS_STEP) || 100;
  const dpad = `
    <div class="fly">
      <div class="chips fsteps">${STEPS.map(s => `<button class="chip" data-step="${s}">${s} m</button>`).join('')}</div>
      <div class="fpad">
        <span></span><button data-mv="1,0,0">↑<small>X+</small></button><span></span><button class="up" data-mv="0,1,0">⬆ Lên</button>
        <button data-mv="0,0,1">←<small>Z+</small></button><span class="dim fstep"></span><button data-mv="0,0,-1">→<small>Z−</small></button><span></span>
        <span></span><button data-mv="-1,0,0">↓<small>X−</small></button><span></span><button class="down" data-mv="0,-1,0">⬇ Xuống</button>
      </div>
      <div class="dim">Mỗi lần bấm gửi <code>/tp ~dx ~dy ~dz</code>. Bot xếp hàng ~7s/lệnh nên bấm liên tục sẽ được <b>gộp</b> thành 1 lệnh. Mũi tên theo hướng trên bản đồ (X+ lên, Z+ sang trái).</div>
    </div>`;
  if (mini) { grid.innerHTML = `<div style="grid-column:1/-1">${dpad}</div>`; bind(); return; }

  const byG = Object.keys(GROUPS).map(g => [g, PROPS.filter(p => p[5] === g)]);
  grid.innerHTML = `<div style="grid-column:1/-1">
    <h3 style="margin:4px 0 8px">🪂 Bay</h3>
    ${dpad}
    <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">
      <button class="ghost sm" data-cmd="/setProp is_flyable 1">Mở tàu lượn</button>
      <button class="ghost sm" data-cmd="/setProp max_stamina 0">Không tốn thể lực</button>
      <button class="ghost sm" data-cmd="/tp ~ ~1000 ~">Lên 1000 m để ngắm map</button>
    </div>
    <h3 style="margin:18px 0 4px">⚙ Player property</h3>
    <div class="dim">Gửi <code>/setProp &lt;tên&gt; &lt;số&gt;</code>. Server này chỉ nhận <b>số</b> (vd <code>1</code>/<code>0</code>), không nhận <code>on/off</code>; <code>/prop unlimitedstamina</code>, <code>unlimitedenergy</code> không còn (thay bằng <code>max_stamina 0</code>). Xem lại bằng <code>/setProp list</code>.
      <button class="ghost sm" data-cmd="/setProp list">/setProp list</button></div>
    <div class="row" style="margin-top:8px;flex-wrap:wrap;gap:6px">${SPECIAL.map(([l, c, max]) =>
      `<span class="pspec">${esc(l)} <input type="number" min="0" max="${max}" placeholder="≤${max}" data-spec="${esc(c)}"><button class="sm" data-specsend>Gửi</button></span>`).join('')}</div>
    ${byG.map(([g, list]) => `<details class="cmd-card" ${g === 'move' ? 'open' : ''}><summary>${esc(GROUPS[g])}<span class="dim">${list.length}</span></summary>
      <div class="plist">${list.map(p => {
        const bool = p[2] === 0 && p[3] === 1;
        const range = p[2] === N && p[3] === I ? '' : `${p[2]}..${p[3]}`;
        return `<div class="prow" data-name="${p[1]}">
          <div class="pinfo"><b>${esc(p[6])}</b><span class="dim"><code>${p[1]}</code> · ${p[0]}${range ? ' · ' + range : ''} · mặc định ${p[4]}</span></div>
          ${bool ? `<div class="pact"><button class="sm ghost" data-set="0">0</button><button class="sm" data-set="1">1</button></div>`
                 : `<div class="pact"><input type="number" ${p[2] !== N ? `min="${p[2]}"` : ''} ${p[3] !== I ? `max="${p[3]}"` : ''} value="${p[4]}"><button class="sm" data-set="">Đặt</button></div>`}
        </div>`; }).join('')}</div></details>`).join('')}
  </div>`;
  bind();

  function bind() {
    const paint = () => { grid.querySelectorAll('[data-step]').forEach(b => b.classList.toggle('on', +b.dataset.step === step)); const s = grid.querySelector('.fstep'); if (s) s.textContent = step + ' m'; };
    paint();
    grid.onclick = e => {
      const t = e.target.closest('button'); if (!t) return;
      if (t.dataset.step) { step = +t.dataset.step; localStorage.setItem(LS_STEP, step); return paint(); }
      if (t.dataset.mv) { const [x, y, z] = t.dataset.mv.split(',').map(Number); return enqueueMove([x * step, y * step, z * step], game); }
      if (t.dataset.cmd) return enqueue(t.dataset.cmd, game);
      if ('specsend' in t.dataset) { const inp = t.previousElementSibling; if (inp.value !== '') enqueue(`${inp.dataset.spec} ${inp.value}`, game); return; }
      if ('set' in t.dataset) {
        const row = t.closest('.prow'); const v = t.dataset.set !== '' ? t.dataset.set : row.querySelector('input').value;
        if (v === '' || isNaN(+v)) return;
        enqueue(`/setProp ${row.dataset.name} ${Math.trunc(+v)}`, game);
      }
    };
  }
}
