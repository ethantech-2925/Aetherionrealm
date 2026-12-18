# GAME_ARCHITECTURE — Kiến trúc bản game 3D isometric

## 1. Quyết định kiến trúc
- Tạo ứng dụng web tĩnh độc lập trong `web/`, không sửa backend hiện có.
- Render bằng **Three.js 0.160.0** (ES module từ CDN jsDelivr, phiên bản ghim cố định).
- Không cần bước build; chạy trực tiếp qua static server hoặc CDN GitHub (jsDelivr/GitHub Pages).
- Mô hình, vật liệu, ánh sáng, âm thanh đều procedural — không có asset nhị phân dễ hỏng.

## 2. Cấu trúc thư mục dự kiến
```
web/
├── index.html                  # Khung ứng dụng, UI overlay, import map
├── styles.css                  # Giao diện tiên hiệp, HUD, menu, responsive
├── README.md                   # Cách chạy, điều khiển, kiến trúc
└── src/
    ├── main.js                 # Bootstrap, nối Game + UI + input
    ├── data.js                 # Hằng số: cảnh giới, sóng quái, bảng màu, cấu hình
    ├── utils.js                # Toán học, random có seed, helper
    ├── world.js                # Địa hình, đền, cây, đá, hồ, đèn, hạt sáng
    ├── player.js               # Mô hình kiếm tu, di chuyển, va chạm, tấn công
    ├── enemies.js              # Yêu thú low-poly, AI, boss, spawn
    ├── effects.js              # Hạt hiệu ứng, vệt kiếm, vòng đột phá
    ├── audio.js                # WebAudio tổng hợp SFX + nhạc nền nhẹ
    ├── game.js                 # Vòng lặp, state machine, combat, tiến trình, save
    └── ui.js                   # DOM HUD, minimap, toast, overlay
```

## 3. State machine
`MENU → PLAYING ⇄ PAUSED → VICTORY | DEFEAT → (restart) MENU/PLAYING`

- `MENU`: màn hình tiêu đề, hướng dẫn, nút bắt đầu/tiếp tục.
- `PLAYING`: vòng lặp cập nhật input, player, enemy, combat, pickups, effects, camera.
- `PAUSED`: dừng mô phỏng, hiện bảng tạm dừng.
- `VICTORY` / `DEFEAT`: dừng mô phỏng, hiện thống kê.

## 4. Luồng dữ liệu
1. Input (bàn phím + chuột) → `Game` cập nhật ý định di chuyển và hướng tấn công.
2. `Player` cập nhật vị trí, giải quyết va chạm với collider trong `World`.
3. `Game` cập nhật AI quái, kiểm tra vùng đánh, gây sát thương, nhận thưởng.
4. Sự kiện gameplay → `UI` (thanh máu/pháp/lực, cảnh giới, sóng, mục tiêu, toast) và `Effects`.
5. Dữ liệu tiến trình → `localStorage` có `version`, chỉ lưu khi qua sóng/tạm dừng; có nút tiếp tục.

## 5. Hệ thống gameplay
- **Điều khiển:** WASD/phím mũi tên di chuyển tương đối theo camera; Shift chạy nhanh; Chuột trái hoặc Space đánh thường; E phóng Kiếm Khí; R đột phá khi đủ điều kiện; Esc/P tạm dừng; cuộn chuột thu phóng; Q xoay camera.
- **Camera:** OrthographicCamera isometric, theo player có nội suy, giới hạn trong thế giới.
- **Chiến đấu:** đánh thường hình quạt, kỹ năng đường đạn, bất động ngắn, hồi chiêu, i-frame ngắn khi bị đánh, số sát thương nổi.
- **Kẻ địch:** Yêu Lang, Hắc Ảnh, boss Hắc Sơn Yêu Vương; AI đuổi và tấn công cận chiến; máu và sát thương tăng theo sóng.
- **Tiến trình:** XP → cấp độ → cảnh giới (5 bậc) → tăng máu/công/pháp; Ngọc Linh Thạch là tiền tệ; thảo dược hồi máu.
- **Kết thúc:** thắng khi hạ boss sóng 5; thua khi HP về 0.
- **Lưu:** best score, resume state, âm thanh bật/tắt.

## 6. Hiệu năng
- Dùng chung geometry/material; giới hạn DPR ≤ 2; bóng đổ PCFSoft 1024; tắt shadow với vật thể nhỏ.
- Không cấp phát đối tượng nặng mỗi frame; dùng object pool cho hiệu ứng hạt.
- Chỉ render khi tab hiển thị; fog để giảm chi phí vẽ xa và tăng không khí.

## 7. Kiểm thử
- Unit test logic thuần (sát thương, XP/cảnh giới, va chạm, chọn sóng) bằng Node nếu có thể.
- Kiểm tra cú pháp toàn bộ module JS (node --check).
- Browser smoke test: trang tải không lỗi console, bấm bắt đầu, di chuyển, đánh, nhặt vật phẩm, qua sóng, pause/restart.
- Không tuyên bố đã test trình duyệt nếu chưa thực sự chạy.
