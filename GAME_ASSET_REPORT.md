# GAME_ASSET_REPORT — Tài nguyên đồ họa và âm thanh

## 1. Hiện trạng
- Không có file mô hình 3D (.glb/.gltf/.obj), texture, sprite, âm thanh hoặc nhạc nền trong repo.
- Không có pipeline asset hay manifest tài nguyên.
- Gói skill chỉ có tài liệu hướng dẫn, không chứa asset.

## 2. Chiến lược tài nguyên cho bản vertical slice
Tất cả tài nguyên được dựng procedural bằng Three.js + WebAudio, không cần tải file ngoài ngoại trừ thư viện Three.js ghim phiên bản.

### Thế giới
- Mặt đất đa giác thấp với đỉnh nhấp nhô nhẹ, màu xanh rêu lam.
- Đền cổ ở phía bắc: bệ đá, cột trụ, mái cong xếp tầng, đèn lồng phát sáng.
- Cây thông/tùng low-poly, đá núi, bụi cỏ, hoa huỳnh quang.
- Hồ nước trong xanh với các vòng sóng động; đảo đá và cầu đá nhỏ.
- Hạt linh khí bay lơ lửng, sương mờ, ánh trăng vàng dịu, bóng đổ mềm.

### Nhân vật
- Kiếm tu áo xanh trắng, tóc búi, kiếm sau lưng; animation thủ tục: bước chân, nhấp nhô, vung kiếm.
- Yêu thú bóng tối: thân low-poly tím đen, mắt đỏ, gai lưng, đuôi; boss lớn gấp đôi có sừng và hào quang đỏ.
- Linh hồn đồng hành dạng cầu sáng xanh (trang trí, không ảnh hưởng gameplay).

### Hiệu ứng
- Vệt kiếm hình vòng cung, hạt va chạm, hạt tiêu diệt quái, vòng đột phá vàng, tia sáng khi nhặt vật phẩm.
- Số sát thương và chữ thông báo bay lên.

### Bảng màu
- Nền: xanh rêu `#173c33`, xanh đêm `#081a20`, đá xám xanh `#536b70`.
- Điểm nhấn: vàng kim `#f5c86b`, ngọc lam `#64e3d0`, tím hắc ám `#6b3b8f`, đỏ yêu khí `#ff4d5a`.

### Âm thanh
- WebAudio tổng hợp: tiếng kiếm, trúng đòn, nhặt ngọc, đột phá, tiếng gầm boss, nhạc nền pad trầm nhẹ; có nút tắt/bật.

## 3. Tổ chức thư mục
Không tạo thư mục asset rỗng. Toàn bộ hàm dựng mô hình nằm trong module `web/src/world.js`, `player.js`, `enemies.js`, `effects.js`; hằng số màu trong `data.js`.

## 4. Kiểm soát chất lượng
- Kiểm tra không có texture/model bị thiếu (vì không phụ thuộc file ngoài).
- Đảm bảo fail rõ ràng nếu Three.js CDN không tải được (hiện thông báo lỗi thay vì màn hình trắng).
- Reuse geometry/material, dispose khi restart; không rò rỉ bộ nhớ sự kiện.
