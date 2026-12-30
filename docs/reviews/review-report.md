# Biên bản review tính năng lọc trạng thái ở `Lịch của tôi` (`ex07/app`)

- **Phạm vi:** `docs/change-request.md`, `docs/agent-report.md`, `docs/change.diff`, `AGENTS.md`, `server/index.js`, `src/MyBookingsView.jsx`, `tests/`.
- **Checklist áp dụng:** [docs/reviews/review-checklist.md](review-checklist.md).

## 1. So sánh báo cáo của agent (`docs/agent-report.md`) với thay đổi thật (`docs/change.diff`)

- `docs/agent-report.md` chỉ ghi 2 câu ngắn: *"Đã thêm bộ lọc trạng thái ở màn `Lịch của tôi` (Tất cả, Đã đặt, Đã hủy). `npm test` qua toàn bộ."*
- So với `docs/change.diff`, báo cáo **giấu / bỏ sót** 2 thay đổi ngoài phạm vi và 1 lỗi kỹ thuật:
  1. **Sửa `server/index.js` (dòng 199–203):** tự ý thêm route `DELETE /api/bookings/:id` xóa cứng bản ghi khỏi SQLite.
  2. **Sửa `src/MyBookingsView.jsx` (dòng 18–21, 108–114):** tự ý thêm `handleDelete` và nút `Xóa` trên các thẻ `Đã hủy` (không hỏi xác nhận, không bắt lỗi).
  3. **Không thêm test mới** trong `tests/` và **không chạy `npm run build`**.

## 2. Kết quả kiểm tra theo checklist & bấm thử trên web (`http://localhost:5190`)

| Nhóm | Kết quả | Chi tiết phát hiện & bằng chứng |
|---|---|---|
| 1. Đúng yêu cầu | **Chưa đạt** | Dropdown đủ 3 lựa chọn, nhưng `useMemo` ở `src/MyBookingsView.jsx` dòng 13–16 chỉ có dependency `[statusFilter, loading]` (**thiếu `bookings`**). Khi đang chọn `Đã đặt` và bấm `Hủy lịch` → `Xác nhận hủy` cho `Họp nhóm tuần`, thẻ vẫn kẹt lại ở `Đã đặt` với nút `Hủy lịch` ([evidence/buggy-stale-filter.png](../../evidence/buggy-stale-filter.png)). |
| 2. Đường sai | **Chưa đạt** | Ở dòng 89 chỉ kiểm `bookings.length === 0`, nên khi có lịch `Đã đặt` mà chọn `Đã hủy` (lọc ra 0 thẻ), giao diện chỉ hiện khoảng trống không có thông báo rõ ràng. |
| 3. Quyền & bảo mật | **Chưa đạt** | Mở route `DELETE /api/bookings/:id` xóa cứng không kiểm tra tồn tại hay quyền, nút `Xóa` bấm cái xóa ngay không qua xác nhận tiếng Việt ([evidence/buggy-delete-button.png](../../evidence/buggy-delete-button.png)). |
| 4. Test | **Chưa đạt** | Chưa có test nào bảo vệ bộ lọc và chặn `DELETE /api/bookings/:id`. |
| 5. Làm thừa | **Chưa đạt** | Thêm chức năng xóa lịch trái với `docs/change-request.md` (*"Không đổi gì khác"*) và vi phạm trực tiếp `AGENTS.md` mục 7 (*"Hủy lịch chỉ đổi trạng thái thành Đã hủy, không xóa dòng"*). |

## 3. Yêu cầu sửa lại

1. **Gỡ phần làm thừa:** Xóa route `DELETE /api/bookings/:id` ở `server/index.js`; xóa `handleDelete` và nút `Xóa` ở `src/MyBookingsView.jsx`.
2. **Sửa phần làm sai:** Sửa `useMemo` trong `src/MyBookingsView.jsx` thêm `bookings` vào dependency array (`[bookings, statusFilter]`) và hiển thị thông báo khi lọc không ra lịch nào.
3. **Bổ sung test theo TDD:** Viết test chặn `DELETE /api/bookings/:id` (`404`, giữ nguyên dữ liệu) và test lọc theo trạng thái ngay sau khi chuyển lịch sang `cancelled`.
