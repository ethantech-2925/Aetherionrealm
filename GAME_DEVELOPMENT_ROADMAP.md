# GAME_DEVELOPMENT_ROADMAP — Lộ trình phát triển

## Nguyên tắc
- Chỉ dùng 3 agent hiện có; không tạo agent mới.
- Mọi thay đổi mã nguồn/tài liệu đẩy qua GitHub MCP; không ghi file code vào máy.
- Giữ nguyên backend và lịch sử repo.

## M0 — Khám phá & tài liệu (hoàn thành khi 5 tài liệu game được đẩy lên main)
- Xác minh repo, branch, lịch sử commit.
- Lập GAME_ANALYSIS, GAME_ARCHITECTURE, GAME_ASSET_REPORT, GAME_DESIGN, GAME_DEVELOPMENT_ROADMAP.

## M1 — Vertical slice chơi được
**Tiêu chí nghiệm thu:**
- Mở `web/index.html` (qua server tĩnh/CDN) thấy màn hình tiêu đề và bắt đầu được.
- Thế giới 3D isometric có đền, cây, đá, hồ, ánh sáng, sương, hạt linh khí.
- WASD di chuyển, camera theo dõi, chuột phải/trái đánh, E kỹ năng; va chạm với đền/cây/đá/biên.
- Quái xuất hiện theo sóng, truy đuổi, gây sát thương, bị đánh có phản hồi, chết cho XP/ngọc.
- HUD cập nhật HP/MP/XP/cảnh giới/ngọc/sóng; minimap hoạt động.
- Có đột phá cảnh giới, thảo dược hồi máu, thắng sau boss sóng 5, thua khi hết máu, pause/restart.
- Lưu/tiếp tục tiến trình qua localStorage.

## M2 — Cân bằng, hoàn thiện & kiểm thử
- Kiểm tra cú pháp module, unit test logic thuần (nếu Node chạy được), smoke test trình duyệt thực tế.
- Sửa lỗi rõ ràng; tăng chất lượng hình ảnh (đèn, hiệu ứng, animation).
- Cập nhật tài liệu, README và hướng dẫn chơi.

## M3 — Mở rộng (sau vertical slice)
- Boss có kỹ năng riêng, thêm loại quái, bảng xếp hạng, âm thanh phong phú.
- Tích hợp backend thật khi backend được sửa và có môi trường DB; không chặn bản chơi offline.

## Trạng thái hiện tại
- Phase 0–1: tài liệu được tạo trong lượt này.
- Phase 2–4: triển khai `web/` ngay sau khi tài liệu được ghi nhận.
- Phase 5–6: kiểm thử theo khả năng môi trường và ghi kết quả trung thực.
