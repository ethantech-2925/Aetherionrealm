# Cách gọi GitHub MCP

## 1. Thông tin chung
- Repository: `ethantech-2925/codesibdiitutien`
- Branch mặc định: `main`
- GitHub MCP server trong runtime hiện tại: `skibdiditutirn`
- Tên tool có dạng `mcp__skibdiditutirn__<tên_tool>`. Nếu runtime hiển thị tên server khác, dùng đúng tên tool GitHub MCP mà runtime cung cấp.
- Mọi thao tác repository trong nhiệm vụ phải được thực hiện qua GitHub MCP. Không giả lập GitHub bằng shell, HTTP, git local hoặc tự bịa kết quả.

## 2. Nguyên tắc bắt buộc
1. Đọc thư mục hoặc file thực tế trước khi tạo, sửa hoặc xóa.
2. Dùng đúng owner, repo, branch và đường dẫn, kể cả khoảng trắng và ký tự `&`.
3. Không ghi đè file đã tồn tại nếu nhiệm vụ không cho phép.
4. Không xóa, đổi tên hoặc tạo thêm file ngoài yêu cầu.
5. Với file đã tồn tại, phải lấy blob SHA hiện tại trước khi cập nhật.
6. Sau khi ghi, đọc lại trạng thái repository để xác minh nội dung và sự tồn tại của file.
7. Chỉ báo thành công sau khi đã xác minh bằng kết quả GitHub MCP.
8. Không đưa token, mật khẩu hoặc bí mật vào nội dung file hay commit.

## 3. Các tool thường dùng
| Tool | Mục đích | Tham số chính |
| --- | --- | --- |
| `get_file_contents` | Đọc file hoặc liệt kê thư mục | `owner`, `repo`, `path`, `ref` |
| `create_or_update_file` | Tạo một file mới hoặc cập nhật một file | `owner`, `repo`, `path`, `content`, `message`, `branch`; thêm `sha` khi cập nhật |
| `push_files` | Tạo hoặc cập nhật nhiều file trong một commit | `owner`, `repo`, `branch`, `files`, `message` |
| `delete_file` | Xóa một file | `owner`, `repo`, `path`, `message`, `branch` |
| `list_commits` | Kiểm tra lịch sử commit của branch | `owner`, `repo`, `sha`, `perPage` |
| `get_commit` | Xem chi tiết commit và các file thay đổi | `owner`, `repo`, `sha` |
| `list_branches` | Liệt kê branch | `owner`, `repo` |
| `search_code` | Tìm code trong GitHub | `query` |

## 4. Đọc file hoặc thư mục
Gọi `mcp__skibdiditutirn__get_file_contents` với:
- `owner`: `ethantech-2925`
- `repo`: `codesibdiitutien`
- `path`: đường dẫn tương đối, ví dụ `agent/agent-1-coder`
- `ref`: `main`

Kết quả của thư mục cho biết từng mục là `file` hay `dir`, cùng `path`, `sha`; với file còn có `size` và nội dung. Dùng kết quả này để kiểm tra file đã tồn tại hay chưa trước khi ghi.

## 5. Tạo file mới
Với một file mới, gọi `mcp__skibdiditutirn__create_or_update_file`:
- `owner`: `ethantech-2925`
- `repo`: `codesibdiitutien`
- `branch`: `main`
- `path`: đường dẫn chính xác của file mới
- `content`: nội dung văn bản, không mã hóa base64; file rỗng dùng chuỗi rỗng
- `message`: thông điệp commit rõ ràng
- Không truyền `sha` cho file mới.

Với nhiều file trong cùng một commit, gọi `mcp__skibdiditutirn__push_files`:
- `owner`: `ethantech-2925`
- `repo`: `codesibdiitutien`
- `branch`: `main`
- `message`: thông điệp commit rõ ràng
- `files`: danh sách các đối tượng gồm `path` và `content`

Chỉ đưa các file thực sự cần tạo hoặc cần thay đổi vào `files`. Không dùng `push_files` để ghi đè ngoài ý muốn.

## 6. Cập nhật file đã tồn tại
1. Gọi `get_file_contents` cho đúng file trên branch `main`.
2. Lấy blob SHA của file từ kết quả.
3. Gọi `create_or_update_file` với nội dung mới, `branch` là `main` và `sha` vừa lấy.
4. Nếu SHA không còn hợp lệ, đọc lại file để lấy SHA mới; không đoán SHA.
5. Đọc lại file sau khi cập nhật để xác minh.

## 7. Quy trình thực hiện chuẩn
1. Liệt kê thư mục đích và kiểm tra các file đã có.
2. Xác định chính xác file nào cần tạo, cần sửa hoặc cần giữ nguyên.
3. Thực hiện thay đổi bằng tool GitHub MCP phù hợp.
4. Đọc lại thư mục và từng file liên quan để xác minh.
5. Kiểm tra commit trên `main` và ghi lại commit SHA cùng URL nếu nhiệm vụ yêu cầu.
6. Chỉ kết luận thành công khi trạng thái thực tế trên GitHub đã được xác minh.

## 8. Xử lý lỗi
- Không tìm thấy đường dẫn: kiểm tra lại `path`, `ref` và thư mục cha thay vì tạo liều.
- SHA không khớp hoặc xung đột: đọc lại file, lấy SHA hiện tại rồi thực hiện lại đúng thao tác.
- Tool không khả dụng: báo rõ tool cần dùng và lỗi nhận được; không giả lập thao tác GitHub.
- Không chắc chắn thao tác đã thành công: đọc lại trạng thái repository trước khi thử lại để tránh ghi trùng.
