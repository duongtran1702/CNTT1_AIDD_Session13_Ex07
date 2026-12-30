# Nhật ký giao việc — Session 13 Bài 07 (`ex07/app`)

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 (hội thoại mới `963aeac5`, chỉ đọc) | Hãy review các thay đổi trong `d:\ADSD\Ss_13\ex07\app` dựa theo checklist tại `docs/reviews/review-checklist.md`. Tuyệt đối KHÔNG sửa bất kỳ file nào. Trả về đánh giá theo từng nhóm (1–5) và các điểm `docs/agent-report.md` nói thiếu so với `docs/change.diff`. | Phân tích đủ 5 nhóm checklist: bắt đúng lỗi `useMemo` thiếu `bookings` ở `src/MyBookingsView.jsx:15`, thiếu trạng thái rỗng khi lọc ra 0 thẻ, phần làm thừa `DELETE /api/bookings/:id` (`server/index.js:199–203`) và nút `Xóa` (`src/MyBookingsView.jsx:108–114`) vi phạm `AGENTS.md` mục 7, cùng việc thiếu test mới. | Kiểm tra `git status` không có file nào bị sửa, rồi tự bấm thử trên `http://localhost:5190` tái hiện đúng cả hai lỗi và chụp ảnh (`evidence/buggy-stale-filter.png`, `evidence/buggy-delete-button.png`). |
| 2 | Viết test trượt trước cho bộ lọc trạng thái và chặn `DELETE /api/bookings/:id`; sau đó gỡ `DELETE /api/bookings/:id`, gỡ `handleDelete` và nút `Xóa`, sửa `useMemo` thêm `bookings` vào dependency và bổ sung thông báo khi lọc rỗng; chạy `npm test`, `npm run build` và bấm kiểm tra lại trên web. | Đã thêm test trượt trước (`27 pass, 2 fail`), gỡ toàn bộ phần xóa làm thừa ở `server/index.js` và `src/MyBookingsView.jsx`, tách `filterBookingsByStatus` vào `src/booking-filter.js` với dependency `[bookings, statusFilter]`. `npm test` xanh `30/30`, `npm run build` sạch. | Kiểm `git diff --stat`, đọc `evidence/02-red-test.txt` và `evidence/03-green-test-and-build.txt`, và kiểm chứng lại trên web tại `http://localhost:5190` (`evidence/fixed-booked-after-cancel.png`, `evidence/fixed-cancelled-no-delete.png`). |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- **Lệch gì:** Agent tạo `docs/change.diff` ban đầu làm thừa tính năng xóa cứng (`DELETE /api/bookings/:id` + nút `Xóa` không xác nhận) trái với `docs/change-request.md` (*"Không đổi gì khác"*) và `AGENTS.md` mục 7, đồng thời viết `useMemo` thiếu dependency `bookings` khiến bộ lọc sai ngay sau khi hủy lịch, nhưng báo cáo trong `docs/agent-report.md` chỉ tóm tắt 2 dòng khiến lỗi và phần thừa bị che khuất.
- **Phát hiện bằng cách nào:** Dùng `docs/reviews/review-checklist.md` giao review ở hội thoại mới kết hợp đọc `docs/change.diff` và tự bấm thử trên web (`http://localhost:5190`).
- **Đã xử lý và kiểm lại ra sao:** Ghi biên bản `docs/reviews/review-report.md`, gỡ toàn bộ phần làm thừa, sửa `useMemo` + thông báo rỗng theo TDD, chạy `npm test` (`30/30` pass), `npm run build`, và bấm kiểm chứng lại trực tiếp trên trình duyệt.
