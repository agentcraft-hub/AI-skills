# SST QA

[English](README.md) · [Hướng dẫn đóng góp](CONTRIBUTING.vi.md)

Marketplace SST AI Skills có một plugin **sst-qa** và một skill **qa**. Bạn mô tả mục tiêu bằng tiếng Việt. Agent chọn quy trình phù hợp rồi đọc tài liệu cần thiết cho từng bước.

## Cài từ nhánh đang thử

Mở thư mục gốc của repo. Với Claude Code, nhập lần lượt trong phiên chat.

```text
/plugin marketplace add ./
/plugin install sst-qa@sst-ai-skills
/reload-plugins
```

Với Codex CLI có hỗ trợ plugin, chạy các lệnh sau rồi mở phiên mới.

```sh
codex plugin marketplace add .
codex plugin add sst-qa@sst-ai-skills
codex plugin list
```

Sau khi merge, có thể thay đường dẫn cục bộ bằng `sst-ai-lab/sst-ai-skills` để cài từ GitHub.

## Ví dụ sử dụng

| Yêu cầu | Kết quả mong đợi |
| --- | --- |
| Dùng SST QA review BD đăng ký sản phẩm | Các điểm mâu thuẫn, nguồn và câu hỏi cần xác nhận |
| Viết manual test cho số lượng từ 1 đến 99 | Có cả 0, 1, 99 và 100, mỗi case có mã riêng |
| Chuyển TC-001 sang API test và chạy ở local | Dùng framework sẵn có, ghi lệnh và bằng chứng hoặc lý do bị chặn |
| Chạy full QA cho chức năng đăng ký sản phẩm | Bộ case chung, kết quả manual và automation, lỗi và khuyến nghị release |

Plugin không cài sẵn framework. Để chạy test cần ứng dụng, môi trường và quyền truy cập phù hợp. Khi chạy toàn bộ quy trình, có thể tiếp tục từ hồ sơ trong `.qa/<feature>/`. Không đưa dữ liệu nhạy cảm vào Git.

## Chuyển sang marketplace 3

Bản này gỡ 13 plugin cũ. SST QA không cung cấp lại lệnh tạo mã, review code và tài liệu framework trước đây. Trong repo sử dụng Claude Code, gỡ các mục cũ có đuôi `@sst-ai-skills` trong enabledPlugins, sau đó bật `sst-qa@sst-ai-skills` nếu cần. Kiểm tra các script dùng đường dẫn plugin cũ. Thay đổi này không sửa repo khác. Giữ bản checkout trước khi chuyển đổi nếu vẫn cần chức năng cũ.
