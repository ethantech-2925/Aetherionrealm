# GAME_ANALYSIS — Phase 0 Project Discovery

## 1. Repository identity (đã xác minh qua MCP)
- Repository: `ethantech-2925/codesibdiitutien`
- URL: https://github.com/ethantech-2925/codesibdiitutien
- Branch mục tiêu: `main`
- Commit đầu kỳ: `eceef49ce9b72c0a4b3d4bb1082e12a9584fb7af`
- Branch phụ tồn tại: `ethantech-2925-patch-1` (không sử dụng để ghi)
- MCP server: `skibdiditutirn` (GitHub MCP Server)

## 2. Những gì đã có trong repo

### Backend / tài liệu
- Fastify + TypeScript + Prisma + PostgreSQL/Redis theo README và docs.
- `prisma/schema.prisma`: 18 model/enum, bao gồm User, Character, Realm, CharacterStats, InventoryItem, Equipment, Skill, CharacterSkill, ArenaMatch, ArenaParticipant, MatchReward.
- `src/api/auth.ts`, `characters.ts`, `inventory.ts`: route khung; phần lớn xử lý nghiệp vụ còn là placeholder/TODO.
- `src/index.ts`: khởi tạo Fastify nhưng còn lỗi cú pháp (dòng đầu là chuỗi `src/index.ts`), dùng plugin không có trong dependency, API reply không đúng kiểu Fastify.
- `docs/`: kiến trúc, API, database, bảo mật, roadmap backend.
- `skills/`: gói kỹ năng phát triển game tu tiên (game director, tu luyện, gameplay QA, Three.js isometric, React, Phaser, backend, multiplayer).
- Tài liệu test kế hoạch đồ họa và code; không phải test tự động chạy được.

### Frontend / game
- Chưa có game client, chưa có mã Three.js/Phaser, chưa có scene, nhân vật, UI game hay asset 3D.
- Chưa có cấu hình build frontend hay deployment GitHub Pages.
- `tests` là một file 6 byte, không phải thư mục test.
- `package.json` chỉ chứa dependency backend; script `build` đang tự gọi chính nó; thiếu `fastify-logger`, `fastify-rate-limit`.

## 3. Tầm nhìn game khôi phục từ dự án
- **Thể loại:** nhập vai tu tiên (cultivation RPG), bối cảnh tiên hiệp Việt/Đông Á.
- **Vòng lặp cốt lõi:** khám phá → chiến đấu/ Kiếm tài nguyên → tu luyện tăng cảnh giới → mở nội dung mới.
- **Cảnh giới:** Luyện Khí → Trúc Cơ → Kim Đan → Nguyên Anh → Hóa Thần (lấy cảm hứng từ schema Realm và skill tu luyện).
- **Hệ thống backend gợi ý:** nhân vật, chỉ số HP/MP/Sức mạnh/Nhanh nhẹn, kho đồ, trang bị, kỹ năng, đấu trường PvP.
- **Định hướng đồ họa:** repo có skill `threejs-isometric-engineering`; tên workspace `gamewed3d` và yêu cầu hiện tại là game 3D web. Vì vậy bản vertical slice sẽ dùng **Three.js, camera isometric trực giao, low-poly procedural**.
- **Điểm chưa xác nhận trong repo:** tên tựa game, bảng cân bằng chỉ số, art direction cụ thể, điều kiện thắng/thua, âm nhạc. Đây là các quyết định thiết kế đề xuất trong `GAME_DESIGN.md`.

## 4. Khoảng trống và rủi ro
| Mức | Vấn đề | Xử lý đề xuất |
|---|---|---|
| Cao | Không có client game | Tạo `web/` standalone, không phá backend |
| Cao | Backend không chạy được nguyên trạng | Không dựa vào backend cho bản chơi offline; ghi nhận lỗi, để giai đoạn sau |
| Trung bình | Không có asset 3D | Dựng mô hình low-poly bằng Three.js primitives, không phụ thuộc texture ngoài |
| Trung bình | Không có test runtime | Viết kiểm thử domain bằng Node và kiểm tra trình duyệt thực tế nếu môi trường cho phép |
| Thấp | `testdonotread.txt` là file thử nghiệm cũ | Giữ nguyên, không xóa, không đưa vào build |

## 5. Kết luận
Repo là **nền tảng backend tu tiên chưa hoàn thiện**, chưa có trò chơi. Bản vertical slice 3D isometric sẽ được phát triển độc lập trong `web/`, giữ nguyên toàn bộ file cũ và lịch sử git.
