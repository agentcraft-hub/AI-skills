# AgentCraft QA

[English](README.md) · [Hướng dẫn đóng góp](CONTRIBUTING.vi.md)

Marketplace AgentCraft Skills có một plugin **qa** và một skill **qa**. Bạn mô tả mục tiêu bằng tiếng Việt. Agent chọn quy trình phù hợp rồi đọc tài liệu cần thiết cho từng bước.

## Hai lần duyệt trước khi kiểm thử

1. AI đọc BD/DD, đối chiếu yêu cầu và hỏi từng điểm còn mơ hồ. Mỗi câu kèm đề xuất và ảnh hưởng tới kết quả mong đợi.
2. AI trình phạm vi, quy tắc và tiêu chí nghiệm thu có mã R-ID rồi dừng để bạn chốt. Ví dụ “Chốt yêu cầu v1”.
3. AI trình toàn bộ test case với bước thực hiện, dữ liệu, kết quả mong đợi và đề xuất manual hoặc automation. Bạn có thể sửa từng case. AI dừng lần nữa để bạn duyệt.
4. Ví dụ “Duyệt TC-01 đến TC-05, chỉ chạy manual trên local”. AI chỉ làm phần đã duyệt. Thay đổi nghiệp vụ sẽ mở lại bước chốt yêu cầu và các case liên quan.

Đây là hướng dẫn cho agent trong skill. Claude Code không khóa công cụ ở cấp hệ thống. Không cần thêm khóa cấu hình local.

## Cài từ bản sao cục bộ

Mở thư mục gốc của repo. Với Claude Code, nhập lần lượt trong phiên chat.

```text
/plugin marketplace add ./
/plugin install qa@agentcraft-skills
/reload-plugins
```

Với Codex CLI có hỗ trợ plugin, chạy các lệnh sau rồi mở phiên mới.

```sh
codex plugin marketplace add .
codex plugin add qa@agentcraft-skills
codex plugin list
```

Có thể thay đường dẫn cục bộ bằng `agentcraft-hub/AI-skills` để cài từ GitHub.

## Ví dụ sử dụng

| Yêu cầu | Kết quả mong đợi |
| --- | --- |
| Dùng AgentCraft QA review BD đăng ký sản phẩm | Các điểm mâu thuẫn, nguồn và câu hỏi cần xác nhận |
| Viết manual test cho số lượng từ 1 đến 99 | Có cả 0, 1, 99 và 100, mỗi case có mã riêng |
| Chuyển TC-001 đã duyệt sang API test và chạy ở local | Dùng framework sẵn có, ghi lệnh và bằng chứng hoặc lý do bị chặn |
| Chạy full QA cho chức năng đăng ký sản phẩm | Chốt yêu cầu, duyệt test case rồi mới thực thi và báo cáo |

Plugin không cài sẵn framework. Để chạy test cần ứng dụng, môi trường và quyền truy cập phù hợp. Khi chạy toàn bộ quy trình, có thể tiếp tục từ hồ sơ trong `.qa/<feature>/`. Không đưa dữ liệu nhạy cảm vào Git.

## Chuyển sang AgentCraft Skills

Nếu đã cài bản cũ, tắt plugin QA cũ trước khi cài bản mới. Thay mục QA trong `enabledPlugins` bằng `qa@agentcraft-skills` và cập nhật nguồn trong `extraKnownMarketplaces` thành `agentcraft-hub/AI-skills` với khóa `agentcraft-skills`. Không cần đổi tên thư mục `.qa/` chứa kết quả kiểm thử.

## AI kiểm tra UI sau khi bạn duyệt

Bạn chỉ cần yêu cầu “Kiểm thử chức năng lưu sản phẩm trên bản local”. Sau hai lần duyệt, khi cần xác minh giao diện, AI tự kiểm tra công cụ, thao tác trên trang rồi trả bằng chứng về đúng test case. Ví dụ, sau khi thấy thông báo lưu thành công, AI có thể tải lại trang để kiểm tra dữ liệu còn hay không. Nếu bạn chỉ yêu cầu viết test case, AI chỉ đề xuất bước kiểm tra cần thiết.

Plugin có script Node để dò công cụ cục bộ. AI ưu tiên Playwright CLI nếu có trình duyệt tương thích, có thể dùng Playwright MCP hoặc framework sẵn có của dự án. AI không tự cài thêm phần mềm. Khi thiếu điều kiện, AI nêu cách xử lý và tiếp tục các case độc lập. Xem [quy trình trình duyệt](plugins/qa/skills/qa/workflows/browser.md).
