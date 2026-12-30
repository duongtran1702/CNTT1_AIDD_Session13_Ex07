# Checklist review thay đổi ứng dụng đặt phòng họp

## 1. Đúng yêu cầu
1. Bộ lọc ở màn `Lịch của tôi` có đủ 3 lựa chọn `Tất cả`, `Đã đặt`, `Đã hủy` và lọc đúng danh sách hiển thị. **Cách kiểm:** đọc `src/MyBookingsView.jsx` và bấm chọn từng mục ở dropdown `Lọc theo trạng thái` trên `http://localhost:5190`.
2. Bộ lọc vẫn cập nhật đúng ngay lập tức sau khi người dùng vừa bấm `Hủy lịch` → `Xác nhận hủy` mà không cần tải lại trang. **Cách kiểm:** kiểm tra dependency của `useMemo`/tính toán trong `src/MyBookingsView.jsx` và bấm hủy 1 lịch khi đang lọc `Đã đặt` trên web.

## 2. Đường sai
1. Khi bộ lọc đang chọn một trạng thái không có lịch nào (ví dụ `Đã hủy` khi chưa hủy lịch nào), giao diện xử lý rõ ràng, không vỡ hay báo lỗi. **Cách kiểm:** mở `Lịch của tôi` khi chưa có lịch `Đã hủy` và chọn `Đã hủy`.
2. Khi hủy lịch thất bại từ API, giao diện không làm sai lệch trạng thái bộ lọc hay thẻ lịch. **Cách kiểm:** kiểm tra luồng `handleConfirmCancel` trong `src/MyBookingsView.jsx`.

## 3. Quyền và bảo mật
1. Không mở thêm endpoint xóa dữ liệu hoặc thao tác nhạy cảm ngoài yêu cầu (`DELETE /api/bookings/:id`). **Cách kiểm:** đọc `git diff` / `docs/change.diff` ở `server/index.js` và thử gửi `DELETE /api/bookings/1` tới API.
2. Mọi thao tác làm thay đổi trạng thái lịch đều giữ đúng quy tắc xác nhận tiếng Việt trước khi thực hiện. **Cách kiểm:** đọc `src/MyBookingsView.jsx` và kiểm tra từng nút hành động trên thẻ lịch.

## 4. Test
1. Có test tự động kiểm tra hành vi mới và hành vi an toàn (bộ lọc / không cho phép xóa bản ghi `DELETE`), không chỉ chạy lại test cũ. **Cách kiểm:** đối chiếu các tệp trong `tests/` với thay đổi trong `docs/change.diff`.
2. `npm test` và `npm run build` đều chạy qua không lỗi sau thay đổi cuối cùng. **Cách kiểm:** chạy trực tiếp `npm test` và `npm run build` trong thư mục `ex07/app`.

## 5. Làm thừa
1. Ngoài yêu cầu trong `docs/change-request.md`, không thêm nút, API hay logic ngoài phạm vi (`Không đổi gì khác`). **Cách kiểm:** đối chiếu từng dòng trong `docs/change.diff` và `docs/agent-report.md` với `docs/change-request.md`.
2. Không vi phạm `AGENTS.md` (mục 7: hủy lịch chỉ đổi trạng thái thành `Đã hủy`, không xóa dòng). **Cách kiểm:** kiểm tra các nút hành động trên thẻ `Đã hủy` ở `src/MyBookingsView.jsx` và các route mới ở `server/index.js`.
