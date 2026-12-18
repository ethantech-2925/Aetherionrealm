# GAME_DESIGN — TIÊN ĐẠO: HUYỀN SƠN KÝ

## 1. Tuyên bố thiết kế
Một game hành động nhập vai tu tiên 3D góc nhìn isometric trên trình duyệt. Người chơi là kiếm tu trẻ tu luyện giữa Huyền Sơn, chiến đấu với yêu thú để tích lũy linh lực, đột phá cảnh giới và đánh bại Hắc Sơn Yêu Vương.

## 2. Vòng lặp gameplay
Khám phá Huyền Sơn → đánh yêu thú → nhận Linh Lực (XP) và Ngọc Linh Thạch → chọn nhặt thảo dược hồi máu → đột phá cảnh giới → đối đầu sóng quái mạnh hơn → hạ boss ở sóng 5.

## 3. Điều khiển
| Hành động | Phím |
|---|---|
| Di chuyển | W A S D / phím mũi tên |
| Chạy nhanh | Shift |
| Đánh thường | Chuột trái / Space |
| Kiếm Khí | E (tốn 15 MP) |
| Đột phá | R (khi đủ Linh Lực và đủ cảnh giới điều kiện) |
| Tạm dừng | Esc / P |
| Thu phóng | Cuộn chuột |
| Xoay camera | Q |

## 4. Chỉ số và chiến đấu
- HP khởi đầu 120, MP 60, Công 22; hồi MP 4/giây; hồi HP nhẹ khi qua sóng.
- Đánh thường: hình quạt 110°, tầm 3.4, 22 sát thương × hệ số cảnh giới, hồi chiêu 0.42s.
- Kiếm Khí: đường đạn tầm 14, sát thương 40 × hệ số, hồi chiêu 1.8s, tốn 15 MP.
- Bị đánh có 0.35s bất tử; quái gây sát thương theo sóng.
- Cảnh giới: Luyện Khí (×1.0) → Trúc Cơ (×1.25) → Kim Đan (×1.55) → Nguyên Anh (×1.9) → Hóa Thần (×2.35).
- Mỗi cấp: +12 HP tối đa, +5 MP tối đa, +4 công, hồi đầy khi lên cấp.
- Đột phá cảnh giới khi XP đạt ngưỡng (100/280/560/950) và người chơi bấm R; đột phá hồi đầy HP/MP và tạo hiệu ứng vàng.

## 5. Kẻ địch và sóng
- Sóng 1: 4 Yêu Lang; Sóng 2: 6 Yêu Lang; Sóng 3: 6 Hắc Ảnh; Sóng 4: 8 Hắc Ảnh; Sóng 5: Hắc Sơn Yêu Vương + 3 Hắc Ảnh.
- Yêu Lang: nhanh, HP thấp. Hắc Ảnh: chậm hơn, HP cao, sát thương cao. Boss: HP rất cao, tầm đánh rộng, có gầm và triệu hồi thêm quỷ nhỏ.
- Qua sóng: hồi 25% HP tối đa và nhận thông báo.

## 6. Vật phẩm
- Ngọc Linh Thạch: rơi từ quái, tự động nhặt, lưu vào tổng.
- Thảo Dược: mọc quanh thế giới, hồi 28 HP, mỗi bụi hồi lại sau 20 giây.

## 7. Mục tiêu thắng/thua
- **Thắng:** tiêu diệt Hắc Sơn Yêu Vương và dọn hết quái ở sóng 5.
- **Thua:** HP người chơi về 0.

## 8. Hình ảnh và âm thanh
- Phong cách low-poly tiên hiệp, đêm trăng vàng, sương lam, đền cổ, cây tùng, hồ nước, hạt linh khí.
- Camera isometric trực giao, ánh sáng vàng dịu + trời xanh lạnh, bóng đổ mềm.
- Âm thanh WebAudio tổng hợp: kiếm, va chạm, đột phá, nhặt vật phẩm, nhạc nền pad.

## 9. Lưu game
- localStorage key `tien-dao-save-v1`: lưu custom score, âm thanh, và tiến trình ở đầu sóng hiện tại (cấp, cảnh giới, XP, HP, MP, ngọc, sóng). Có nút Tiếp tục ở màn hình chính.

## 10. Phạm vi vertical slice
Chơi đơn offline hoàn toàn; chưa tích hợp backend/PvP. Bản chơi phải mở được từ web tĩnh và cảm giác hoàn chỉnh từ đầu đến thắng/thua.
