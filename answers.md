# Bài 07 — Soạn checklist review và soi một tính năng vừa thêm (`ex07/app`)

## 1. Checklist review
Đã soạn 5 nhóm (tối đa 2 câu mỗi nhóm, mỗi câu đều có cách kiểm cụ thể) tại [docs/reviews/review-checklist.md](docs/reviews/review-checklist.md).

## 2. Kết quả review ở hội thoại mới & kiểm thử trên web
Chi tiết đầy đủ nằm tại [docs/reviews/review-report.md](docs/reviews/review-report.md). Tóm tắt:
- **Báo cáo của agent (`docs/agent-report.md`) so với `docs/change.diff`:** Báo cáo chỉ nói đã thêm bộ lọc trạng thái ở `Lịch của tôi` và `npm test` qua, nhưng che giấu / bỏ sót:
  1. **Phần làm thừa (vi phạm `docs/change-request.md` và `AGENTS.md` mục 7):** thêm route `DELETE /api/bookings/:id` trong `server/index.js` và thêm `handleDelete` + nút `Xóa` trên thẻ `Đã hủy` trong `src/MyBookingsView.jsx` (không hỏi xác nhận, xóa cứng dữ liệu).
  2. **Phần làm sai:** `useMemo` ở `src/MyBookingsView.jsx` chỉ đặt dependency `[statusFilter, loading]` (**thiếu `bookings`**), khiến thẻ vừa hủy vẫn kẹt lại dưới bộ lọc `Đã đặt` ngay sau khi xác nhận hủy; đồng thời thiếu thông báo khi lọc ra 0 thẻ.
  3. **Thiếu test & kiểm tra build:** không có test mới cho bộ lọc hay chặn `DELETE`.
- **Bằng chứng trên web trước khi sửa:**
  - Kẹt thẻ `Họp nhóm tuần` trong bộ lọc `Đã đặt` ngay sau khi hủy: [evidence/buggy-stale-filter.png](evidence/buggy-stale-filter.png).
  - Nút `Xóa` làm thừa trên thẻ `Đã hủy`: [evidence/buggy-delete-button.png](evidence/buggy-delete-button.png).

## 3. Gỡ phần làm thừa, sửa phần làm sai (TDD)
1. **Bước Đỏ ([evidence/02-red-test.txt](evidence/02-red-test.txt)):** Thêm `tests/booking-filter.test.js` (test `filterBookingsByStatus` gồm cả trường hợp ngay sau khi hủy) và test chặn `DELETE /api/bookings/:id` (mong `404`) trong `tests/safety.api.test.js` → `npm test` trượt đúng 2 chỗ (`27 pass, 2 fail`).
2. **Sửa mã nguồn:**
   - Gỡ `DELETE /api/bookings/:id` khỏi `server/index.js`.
   - Gỡ `handleDelete` và nút `Xóa` khỏi `src/MyBookingsView.jsx`.
   - Tạo `src/booking-filter.js` (`filterBookingsByStatus`) và sửa `useMemo` trong `src/MyBookingsView.jsx` dùng dependency `[bookings, statusFilter]`, kèm thông báo `Không có lịch đặt nào khớp bộ lọc.` khi danh sách lọc rỗng.
3. **Bước Xanh & xác minh web sau sửa:**
   - `npm test` đạt **`30/30 pass`** và `npm run build` thành công ([evidence/03-green-test-and-build.txt](evidence/03-green-test-and-build.txt)).
   - Bấm thử trên web sau sửa: hủy `Họp nhóm tuần` khi đang chọn `Đã đặt` thì thẻ biến mất khỏi `Đã đặt` ngay lập tức ([evidence/fixed-booked-after-cancel.png](evidence/fixed-booked-after-cancel.png)); chuyển sang `Đã hủy` thấy thẻ `Họp nhóm tuần` trạng thái `Đã hủy` và không còn nút `Xóa` ([evidence/fixed-cancelled-no-delete.png](evidence/fixed-cancelled-no-delete.png)).
