# Đóng góp cho SST QA

Giữ một điểm vào duy nhất ở `plugins/common/sst-qa/skills/qa/SKILL.md`. Đặt quy trình trong workflows, kỹ thuật kiểm thử trong references và biểu mẫu trong templates. Liên kết từng tài liệu từ bước cần dùng.

Đồng bộ phiên bản hai manifest. Hook pre-commit có thể tăng phiên bản vá so với origin/develop khi bật bằng `git config core.hooksPath .githooks`. Khi thay đổi danh mục, cập nhật cả hai marketplace.

Chạy `node tests/validate.mjs`. Nếu có Claude CLI, chạy `claude plugin validate .` và `claude plugin validate plugins/common/sst-qa`. Cài từ checkout, thử [các tình huống](tests/smoke.md) và ghi rõ client chưa kiểm tra trong PR vào develop.
