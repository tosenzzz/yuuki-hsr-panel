# Yuuki Panel – Genshin Impact & Star Rail

Trang tĩnh tra cứu Handbook của YuukiPS (lọc theo category) và gửi lệnh thẳng tới Yuuki Bot.

- Dữ liệu: `https://api.yuuki.me/book/item?game=<1|2>&type=<n>&lang=EN|VI`
- Bộ lệnh: `https://ps.yuuki.me/json/<slug>/command/<server.api_game>.json`
- Nhân vật: `POST https://api.yuuki.me/account {token: sessionKey}` → `data.player[]` (`server.type_game` 1 = Genshin, 2 = Star Rail)
- Bot: Socket.IO `https://api.yuuki.me`, `emit('cmdReq', {input, id_player, id_server, session, language})` → `cmdRsp`

Session lấy bằng bookmarklet (đọc cookie `yuukips_user` trên ps-new.yuuki.me), chỉ lưu trong localStorage của máy.

Chạy local: `python3 -m http.server 8765` rồi mở http://localhost:8765/
